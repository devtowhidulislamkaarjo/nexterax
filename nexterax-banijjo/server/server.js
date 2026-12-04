"use strict";
/**
 * Banijjo Studio live chat relay: website visitor <-> Telegram bot.
 * Zero dependencies. Compatible with LiteSpeed lsnode / cPanel Passenger (Unix sockets & Node 14+).
 *
 * Endpoints
 *   POST /chat/start            { name, email, lang, page }  -> { sessionId, tag }
 *   POST /chat/send             { sessionId, text }          -> { message }
 *   GET  /chat/poll?sessionId=&after=                        -> { messages }
 *   POST /telegram/webhook      (Telegram -> server, secret header verified)
 *   GET  /telegram/set-webhook?secret=...                    (one time setup)
 *   GET  /health
 */
const http = require("http");
const https = require("https");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const os = require("os");
const { loadEnv } = require("./env");

process.on("uncaughtException", (err) => {
  console.error("Uncaught exception (kept worker alive):", err && err.stack ? err.stack : err);
});
process.on("unhandledRejection", (reason) => {
  console.error("Unhandled rejection (kept worker alive):", reason);
});

// Local overrides (polling mode, localhost origins). Never applied in production or cPanel/LiteSpeed,
// even if cPanel "Application mode" is left on "Development".
const IS_HOSTED_PANEL = Boolean(
  process.env.PASSENGER_APP_ENV ||
    process.env.LSNODE_ROOT ||
    process.env.LSNODE_SOCKET ||
    (process.env.PORT && !/^\d+$/.test(String(process.env.PORT).trim()))
);
if (process.env.NODE_ENV !== "production" && !IS_HOSTED_PANEL) {
  loadEnv(path.join(__dirname, ".env.local"));
}
loadEnv();

// Preserve Unix domain socket paths passed by LiteSpeed lsnode / CloudLinux Passenger in process.env.PORT!
// Calling Number(process.env.PORT) on a socket string turns it into NaN -> 3001 -> HTTP 503 Service Unavailable.
const RAW_PORT = process.env.PORT ? String(process.env.PORT).trim() : "";
const LISTEN_TARGET = RAW_PORT ? (/^\d+$/.test(RAW_PORT) ? Number(RAW_PORT) : RAW_PORT) : 3001;

const BOT_TOKEN = (process.env.TELEGRAM_BOT_TOKEN || "").trim();
// Supports one chat ID, multiple comma-separated chat IDs (e.g. "5574689097,987654321" for owner + sales exec),
// or a Telegram Group chat ID (e.g. "-1001234567890").
const OWNER_CHAT_IDS = Array.from(
  new Set(
    String(process.env.TELEGRAM_OWNER_CHAT_ID || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
  )
);
function isAuthorizedChat(chatId) {
  return OWNER_CHAT_IDS.includes(String(chatId));
}
const WEBHOOK_SECRET = (process.env.TELEGRAM_WEBHOOK_SECRET || "").trim();
const PUBLIC_URL = (process.env.PUBLIC_URL || "").trim().replace(/\/+$/, "");
const TELEGRAM_API = (process.env.TELEGRAM_API_BASE || "https://api.telegram.org").trim().replace(/\/+$/, "");
// "webhook" (production, default) or "polling" (local development, no public URL needed)
const UPDATES_MODE = IS_HOSTED_PANEL
  ? "webhook"
  : (process.env.TELEGRAM_UPDATES || "webhook").toLowerCase();

const DEFAULT_PROD_ORIGINS = [
  "https://banijjostudio.com",
  "https://www.banijjostudio.com",
];
const ALLOWED_ORIGINS = Array.from(
  new Set(
    DEFAULT_PROD_ORIGINS.concat(
      (process.env.ALLOWED_ORIGINS || "")
        .split(",")
        .map((s) => s.trim().replace(/\/+$/, ""))
        .filter(Boolean)
    )
  )
);
let DATA_DIR = process.env.DATA_DIR || path.join(__dirname, "data");
let DB_FILE = path.join(DATA_DIR, "chat-db.json");

const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const MAX_TEXT = 1000;
const MAX_MESSAGES_PER_SESSION = 500;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/* ------------------------------ storage ------------------------------ */

let db = { sessions: {}, tgMap: {}, ownerTarget: null, ownerTargets: {} };
let dbMtimeMs = 0;

function ensureDataDir() {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  } catch (err) {
    console.warn("Primary DATA_DIR not writable, falling back to tmpdir:", err.message);
    DATA_DIR = path.join(os.tmpdir(), "banijjo-live-chat");
    DB_FILE = path.join(DATA_DIR, "chat-db.json");
    try {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    } catch {}
  }
}

function loadDb() {
  ensureDataDir();
  refreshDb(true);
}

// Reload from disk whenever another LiteSpeed/Passenger worker updated chat-db.json.
function refreshDb(force = false) {
  try {
    if (!fs.existsSync(DB_FILE)) return;
    const stat = fs.statSync(DB_FILE);
    if (!force && stat.mtimeMs <= dbMtimeMs) return;
    const parsed = JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
    db = {
      sessions: parsed.sessions || {},
      tgMap: parsed.tgMap || {},
      ownerTarget: parsed.ownerTarget || null,
      ownerTargets: parsed.ownerTargets || {},
    };
    dbMtimeMs = stat.mtimeMs;
  } catch (err) {
    console.error("Failed to load db:", err.message);
  }
}

function saveDbSoon() {
  try {
    const tmp = `${DB_FILE}.${process.pid}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(db));
    fs.renameSync(tmp, DB_FILE);
    try {
      dbMtimeMs = fs.statSync(DB_FILE).mtimeMs;
    } catch {}
  } catch (err) {
    console.error("Failed to save db:", err.message);
  }
}

function cleanupOldSessions() {
  const now = Date.now();
  for (const [id, s] of Object.entries(db.sessions)) {
    if (now - s.lastAt > SESSION_TTL_MS) {
      for (const tgId of s.tgIds || []) delete db.tgMap[tgId];
      delete db.sessions[id];
    }
  }
  saveDbSoon();
}

/* ------------------------------ helpers ------------------------------ */

const rateBuckets = new Map();

function rateLimited(key, max, windowMs) {
  const now = Date.now();
  const arr = (rateBuckets.get(key) || []).filter((t) => now - t < windowMs);
  if (arr.length >= max) {
    rateBuckets.set(key, arr);
    return true;
  }
  arr.push(now);
  rateBuckets.set(key, arr);
  return false;
}

setInterval(() => {
  const now = Date.now();
  for (const [k, arr] of rateBuckets) {
    const fresh = arr.filter((t) => now - t < 3600_000);
    if (fresh.length) rateBuckets.set(k, fresh);
    else rateBuckets.delete(k);
  }
}, 600_000).unref();

function clientIp(req) {
  const fwd = req.headers["x-forwarded-for"];
  if (typeof fwd === "string" && fwd) return fwd.split(",")[0].trim();
  return req.socket.remoteAddress || "unknown";
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function cleanText(s, max) {
  return String(s || "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
    .trim()
    .slice(0, max);
}

function safeEqual(a, b) {
  const ab = Buffer.from(String(a));
  const bb = Buffer.from(String(b));
  return ab.length === bb.length && crypto.timingSafeEqual(ab, bb);
}

function tagOf(sessionId) {
  return sessionId.slice(0, 4).toUpperCase();
}

const LOCAL_ORIGIN_RE =
  /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\]|192\.168\.\d{1,3}\.\d{1,3}|10\.\d{1,3}\.\d{1,3}\.\d{1,3})(:\d+)?$/;
// Local development helper: accept any localhost / LAN origin (and file:// pages, which send "null").
const ALLOW_LOCAL_ORIGINS = String(process.env.ALLOW_LOCAL_ORIGINS || "").toLowerCase() === "true";

function applyCors(req, res) {
  const origin = req.headers.origin;
  if (!origin) return true;
  const clean = origin.replace(/\/+$/, "");
  const localOk = ALLOW_LOCAL_ORIGINS && (clean === "null" || LOCAL_ORIGIN_RE.test(clean));
  if (!ALLOWED_ORIGINS.includes(clean) && !localOk) {
    console.warn(`Blocked origin: ${origin} (add it to ALLOWED_ORIGINS, or set ALLOW_LOCAL_ORIGINS=true for local dev)`);
    return false;
  }
  res.setHeader("Access-Control-Allow-Origin", clean === "null" ? "*" : clean);
  res.setHeader("Vary", "Origin");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Max-Age", "86400");
  return true;
}

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  });
  res.end(body);
}

function readJson(req, limit = 10_000) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (c) => {
      size += c.length;
      if (size > limit) {
        reject(new Error("Payload too large"));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on("end", () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}"));
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

/* ------------------------------ telegram ------------------------------ */

function postJson(urlString, body, timeoutMs) {
  return new Promise((resolve, reject) => {
    const target = new URL(urlString);
    const payload = JSON.stringify(body || {});
    const transport = target.protocol === "http:" ? http : https;
    const req = transport.request(
      target,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(payload),
        },
        timeout: timeoutMs,
      },
      (res) => {
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => {
          try {
            resolve(JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}"));
          } catch {
            resolve({});
          }
        });
      }
    );
    req.on("timeout", () => req.destroy(new Error("Telegram request timed out")));
    req.on("error", reject);
    req.end(payload);
  });
}

async function tg(method, body, timeoutMs = 10_000) {
  if (!BOT_TOKEN) throw new Error("TELEGRAM_BOT_TOKEN is not configured");
  const json = await postJson(`${TELEGRAM_API}/bot${BOT_TOKEN}/${method}`, body, timeoutMs);
  if (!json.ok) throw new Error(json.description || `Telegram ${method} failed`);
  return json.result;
}

function chatButtons(session) {
  return {
    inline_keyboard: [
      [
        { text: "💬 Reply", callback_data: `r:${session.id}` },
        { text: "✖️ Close chat", callback_data: `c:${session.id}` },
      ],
    ],
  };
}

async function relayToOwner(session, html) {
  if (!OWNER_CHAT_IDS.length) throw new Error("TELEGRAM_OWNER_CHAT_ID is not configured");
  const results = await Promise.allSettled(
    OWNER_CHAT_IDS.map((chatId) =>
      tg("sendMessage", {
        chat_id: chatId,
        text: html,
        parse_mode: "HTML",
        disable_web_page_preview: true,
        reply_markup: chatButtons(session),
      }).then((sent) => ({ chatId, sent }))
    )
  );
  let delivered = 0;
  let lastErr = null;
  session.tgIds = session.tgIds || [];
  for (const r of results) {
    if (r.status === "fulfilled") {
      delivered++;
      const { chatId, sent } = r.value;
      db.tgMap[`${chatId}:${sent.message_id}`] = session.id;
      db.tgMap[sent.message_id] = session.id;
      session.tgIds.push(`${chatId}:${sent.message_id}`, sent.message_id);
    } else {
      lastErr = r.reason;
      console.error("Telegram send to one recipient failed:", r.reason && r.reason.message);
    }
  }
  if (!delivered) throw lastErr || new Error("All Telegram recipients failed");
}

function addMessage(session, from, text) {
  session.seq = (session.seq || 0) + 1;
  const message = { id: session.seq, from, text, ts: Date.now() };
  session.messages.push(message);
  if (session.messages.length > MAX_MESSAGES_PER_SESSION) {
    session.messages.splice(0, session.messages.length - MAX_MESSAGES_PER_SESSION);
  }
  session.lastAt = Date.now();
  return message;
}

/* ------------------------------ chat routes ------------------------------ */

async function handleStart(req, res) {
  const ip = clientIp(req);
  if (rateLimited(`start:${ip}`, 6, 3600_000)) {
    return sendJson(res, 429, { error: "Too many chats started. Please try later." });
  }
  const body = await readJson(req);
  if (body.website) return sendJson(res, 200, { sessionId: "x", tag: "----" }); // honeypot

  const name = cleanText(body.name, 60);
  const email = cleanText(body.email, 120).toLowerCase();
  const page = cleanText(body.page, 200);
  if (name.length < 2) return sendJson(res, 400, { error: "Name is required." });
  if (!EMAIL_RE.test(email)) return sendJson(res, 400, { error: "A valid email is required." });

  const id = crypto.randomBytes(12).toString("hex");
  const session = {
    id,
    name,
    email,
    page,
    createdAt: Date.now(),
    lastAt: Date.now(),
    seq: 0,
    messages: [],
    tgIds: [],
  };

  const html =
    `🆕 <b>New chat #${tagOf(id)}</b>\n` +
    `👤 ${escapeHtml(name)}\n` +
    `✉️ ${escapeHtml(email)}\n` +
    (page ? `📄 ${escapeHtml(page)}\n` : "") +
    `\n<i>Tap 💬 Reply below, or just type your answer.</i>`;

  refreshDb();
  try {
    await relayToOwner(session, html);
  } catch (err) {
    console.error("Telegram notify failed:", err.message);
    return sendJson(res, 502, { error: "Chat is temporarily unavailable." });
  }

  db.sessions[id] = session;
  saveDbSoon();
  sendJson(res, 200, { sessionId: id, tag: tagOf(id) });
}

async function handleSend(req, res) {
  refreshDb();
  const body = await readJson(req);
  const session = db.sessions[String(body.sessionId || "")];
  if (!session) return sendJson(res, 404, { error: "Session not found." });
  if (session.closed) return sendJson(res, 410, { error: "Chat closed.", closed: true });

  if (rateLimited(`send:${session.id}`, 20, 60_000) || rateLimited(`sendip:${clientIp(req)}`, 60, 60_000)) {
    return sendJson(res, 429, { error: "You are sending messages too fast." });
  }
  const text = cleanText(body.text, MAX_TEXT);
  if (!text) return sendJson(res, 400, { error: "Message is empty." });

  try {
    await relayToOwner(
      session,
      `💬 <b>#${tagOf(session.id)}</b> · ${escapeHtml(session.name)}\n${escapeHtml(text)}`
    );
  } catch (err) {
    console.error("Telegram relay failed:", err.message);
    return sendJson(res, 502, { error: "Message could not be delivered. Please try again." });
  }

  const message = addMessage(session, "visitor", text);
  saveDbSoon();
  sendJson(res, 200, { message });
}

function handlePoll(req, res, url) {
  const ip = clientIp(req);
  if (rateLimited(`poll:${ip}`, 120, 60_000)) {
    return sendJson(res, 429, { error: "Slow down." });
  }
  refreshDb();
  const session = db.sessions[String(url.searchParams.get("sessionId") || "")];
  if (!session) return sendJson(res, 404, { error: "Session not found." });
  const after = Number(url.searchParams.get("after")) || 0;
  sendJson(res, 200, {
    closed: Boolean(session.closed),
    messages: session.messages.filter((m) => m.id > after),
  });
}

/* ------------------------------ telegram webhook ------------------------------ */

function findSessionByTag(tag) {
  const upper = String(tag || "").toUpperCase();
  const candidates = Object.values(db.sessions)
    .filter((s) => tagOf(s.id) === upper)
    .sort((a, b) => b.lastAt - a.lastAt);
  return candidates[0] || null;
}

function senderNameOf(from) {
  if (!from) return "Team";
  const full = [from.first_name, from.last_name].filter(Boolean).join(" ").trim();
  return full || from.username || "Team";
}

function getStickySession(chatId) {
  const key = String(chatId);
  const targetId = (db.ownerTargets && db.ownerTargets[key]) || db.ownerTarget;
  return targetId ? db.sessions[targetId] : null;
}

function setStickySession(chatId, sessionId) {
  db.ownerTargets = db.ownerTargets || {};
  db.ownerTargets[String(chatId)] = sessionId;
  db.ownerTarget = sessionId;
}

function findSessionForReply(message, chatId) {
  const repliedMsg = message.reply_to_message;
  const replied = repliedMsg && repliedMsg.message_id;
  const compositeKey = replied ? `${chatId}:${replied}` : "";
  if (compositeKey && db.tgMap[compositeKey] && db.sessions[db.tgMap[compositeKey]]) {
    return { session: db.sessions[db.tgMap[compositeKey]], text: message.text };
  }
  if (replied && db.tgMap[replied] && db.sessions[db.tgMap[replied]]) {
    return { session: db.sessions[db.tgMap[replied]], text: message.text };
  }
  // Fallback: extract #TAG directly from the quoted Telegram message text (e.g. "New chat #D005")
  if (repliedMsg && repliedMsg.text) {
    const rm = /#([0-9a-f]{4})\b/i.exec(repliedMsg.text);
    if (rm) {
      const byQuoteTag = findSessionByTag(rm[1]);
      if (byQuoteTag) return { session: byQuoteTag, text: message.text };
    }
  }
  const m = /^#([0-9a-f]{4})\s+([\s\S]+)/i.exec(message.text || "");
  if (m) {
    const byPrefix = findSessionByTag(m[1]);
    if (byPrefix) return { session: byPrefix, text: m[2] };
  }

  // The visitor chosen with the 💬 Reply button stays selected for this specific team member.
  const sticky = getStickySession(chatId);
  if (sticky && !sticky.closed) return { session: sticky, text: message.text };

  // Otherwise: the most recent visitor, but only if exactly one open chat is active.
  const ACTIVE_MS = 30 * 60 * 1000;
  const active = Object.values(db.sessions)
    .filter((s) => !s.closed && Date.now() - s.lastAt < ACTIVE_MS)
    .sort((a, b) => b.lastAt - a.lastAt);
  if (active.length === 1) return { session: active[0], text: message.text };
  return null;
}

async function ownerNotice(chatId, text) {
  try {
    await tg("sendMessage", { chat_id: chatId, text, parse_mode: "HTML" });
  } catch (err) {
    console.error("Owner notice failed:", err.message);
  }
}

async function notifyOtherOwners(senderChatId, html, session = null) {
  const others = OWNER_CHAT_IDS.filter((id) => id !== String(senderChatId));
  if (!others.length) return;
  await Promise.allSettled(
    others.map((otherId) =>
      tg("sendMessage", {
        chat_id: otherId,
        text: html,
        parse_mode: "HTML",
        disable_web_page_preview: true,
        ...(session && !session.closed ? { reply_markup: chatButtons(session) } : {}),
      }).then((sent) => {
        if (session) {
          db.tgMap[`${otherId}:${sent.message_id}`] = session.id;
          db.tgMap[sent.message_id] = session.id;
          session.tgIds = session.tgIds || [];
          session.tgIds.push(`${otherId}:${sent.message_id}`, sent.message_id);
        }
      })
    )
  );
}

async function closeSession(session) {
  if (session.closed) return false;
  session.closed = true;
  session.closedAt = Date.now();
  addMessage(session, "system", "closed");
  if (db.ownerTarget === session.id) db.ownerTarget = null;
  if (db.ownerTargets) {
    for (const [k, v] of Object.entries(db.ownerTargets)) {
      if (v === session.id) delete db.ownerTargets[k];
    }
  }
  saveDbSoon();
  return true;
}

async function handleCallback(cb) {
  const chatId = cb.message && cb.message.chat && cb.message.chat.id;
  if (!isAuthorizedChat(chatId)) return;

  const [action, sessionId] = String(cb.data || "").split(":");
  const session = db.sessions[sessionId];
  const answer = (text) =>
    tg("answerCallbackQuery", { callback_query_id: cb.id, text }).catch(() => {});

  if (!session) return answer("This chat has expired.");

  if (action === "r") {
    if (session.closed) return answer("This chat is already closed.");
    setStickySession(chatId, session.id);
    saveDbSoon();
    await answer(`Replying to #${tagOf(session.id)}`);
    // Prompt message: Telegram opens the reply box, and replying to it is also routed to this visitor.
    const prompt = await tg("sendMessage", {
      chat_id: chatId,
      text: `✍️ Replying to <b>#${tagOf(session.id)}</b> · ${escapeHtml(session.name)}\nType your message now.`,
      parse_mode: "HTML",
      reply_markup: {
        force_reply: true,
        input_field_placeholder: `Reply to ${session.name}`.slice(0, 64),
      },
    });
    db.tgMap[`${chatId}:${prompt.message_id}`] = session.id;
    db.tgMap[prompt.message_id] = session.id;
    session.tgIds = session.tgIds || [];
    session.tgIds.push(`${chatId}:${prompt.message_id}`, prompt.message_id);
    saveDbSoon();
    return;
  }

  if (action === "c") {
    const done = await closeSession(session);
    await answer(done ? "Chat closed" : "Already closed");
    if (done) {
      const who = escapeHtml(senderNameOf(cb.from));
      await ownerNotice(chatId, `✅ Chat <b>#${tagOf(session.id)}</b> · ${escapeHtml(session.name)} closed.`);
      await notifyOtherOwners(
        chatId,
        `🔒 Chat <b>#${tagOf(session.id)}</b> · ${escapeHtml(session.name)} closed by <b>${who}</b>.`
      );
    }
  }
}

async function processUpdate(update) {
  refreshDb();
  if (update && update.callback_query) return handleCallback(update.callback_query);

  const message = update && update.message;
  const chatId = message && message.chat && message.chat.id;
  if (!message || chatId === undefined || chatId === null) return;

  const text = (message.text || "").trim();
  const cmd = text.split("@")[0].toLowerCase();

  // Safe helper so a sales executive / group can easily discover its Chat ID before being added to .env
  if (cmd === "/myid" || cmd === "/id") {
    return ownerNotice(chatId, `🆔 Your Telegram Chat ID:\n<code>${escapeHtml(chatId)}</code>`);
  }

  if (!isAuthorizedChat(chatId)) return;

  if (!text) {
    return ownerNotice(chatId, "Only text replies are supported right now.");
  }

  if (cmd === "/start" || cmd === "/help") {
    return ownerNotice(
      chatId,
      "<b>Banijjo live chat is connected.</b>\n\n" +
        "• Under every visitor message you get <b>💬 Reply</b> and <b>✖️ Close chat</b> buttons.\n" +
        "• Tap Reply, then type your answer (it keeps going to that visitor until you pick another).\n" +
        "• With one active visitor you can simply type your answer.\n" +
        "• Or type <code>#A7F3 your answer</code> using the chat tag.\n" +
        "• /close ends the selected chat, /chats lists recent conversations, /myid shows Chat ID."
    );
  }

  if (cmd === "/close") {
    const target = getStickySession(chatId);
    if (!target || target.closed) {
      return ownerNotice(chatId, "No chat selected. Tap ✖️ Close chat under a visitor message instead.");
    }
    await closeSession(target);
    const who = escapeHtml(senderNameOf(message.from));
    await ownerNotice(chatId, `✅ Chat <b>#${tagOf(target.id)}</b> · ${escapeHtml(target.name)} closed.`);
    await notifyOtherOwners(
      chatId,
      `🔒 Chat <b>#${tagOf(target.id)}</b> · ${escapeHtml(target.name)} closed by <b>${who}</b>.`
    );
    return;
  }

  if (cmd === "/chats") {
    const recent = Object.values(db.sessions)
      .sort((a, b) => b.lastAt - a.lastAt)
      .slice(0, 10)
      .map(
        (s) =>
          `${s.closed ? "🔒" : "🟢"} #${tagOf(s.id)} · ${escapeHtml(s.name)} · ${escapeHtml(s.email)} · ${new Date(s.lastAt).toLocaleString("en-GB", { timeZone: "Asia/Dhaka" })}`
      );
    return ownerNotice(chatId, recent.length ? recent.join("\n") : "No chats yet.");
  }

  const target = findSessionForReply(message, chatId);
  if (!target) {
    return ownerNotice(
      chatId,
      "I could not tell who this is for. Tap <b>💬 Reply</b> under the visitor's message, or start with <code>#TAG</code> (see /chats)."
    );
  }
  if (target.session.closed) {
    return ownerNotice(
      chatId,
      `Chat <b>#${tagOf(target.session.id)}</b> is closed. The visitor must start a new chat.`
    );
  }
  const cleanReply = cleanText(target.text, 2000);
  addMessage(target.session, "agent", cleanReply);
  saveDbSoon();
  const who = escapeHtml(senderNameOf(message.from));
  await notifyOtherOwners(
    chatId,
    `↪️ <b>${who}</b> replied to <b>#${tagOf(target.session.id)}</b> · ${escapeHtml(target.session.name)}\n${escapeHtml(cleanReply)}`,
    target.session
  );
  saveDbSoon();
}

async function handleWebhook(req, res) {
  const header = req.headers["x-telegram-bot-api-secret-token"];
  if (!WEBHOOK_SECRET || !header || !safeEqual(header, WEBHOOK_SECRET)) {
    res.writeHead(401);
    return res.end();
  }
  let update;
  try {
    update = await readJson(req, 100_000);
  } catch {
    res.writeHead(400);
    return res.end();
  }
  res.writeHead(200);
  res.end("ok");
  processUpdate(update).catch((err) => console.error("Webhook error:", err.message));
}

async function handleSetWebhook(url, res) {
  const secret = url.searchParams.get("secret") || "";
  if (!WEBHOOK_SECRET || !safeEqual(secret, WEBHOOK_SECRET)) {
    return sendJson(res, 401, { error: "Unauthorized" });
  }
  if (!PUBLIC_URL) return sendJson(res, 500, { error: "PUBLIC_URL is not configured" });
  try {
    const result = await tg("setWebhook", {
      url: `${PUBLIC_URL}/telegram/webhook`,
      secret_token: WEBHOOK_SECRET,
      allowed_updates: ["message", "callback_query"],
      drop_pending_updates: true,
    });
    sendJson(res, 200, { ok: true, result, webhook: `${PUBLIC_URL}/telegram/webhook` });
  } catch (err) {
    sendJson(res, 500, { error: err.message });
  }
}

/* ------------------------------ server ------------------------------ */

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://localhost");
    const isTelegram = url.pathname.startsWith("/telegram/");

    if (!isTelegram && !applyCors(req, res)) {
      return sendJson(res, 403, { error: "Origin not allowed" });
    }
    if (req.method === "OPTIONS") {
      res.writeHead(204);
      return res.end();
    }

    if (url.pathname === "/" || url.pathname === "/health") {
      return sendJson(res, 200, {
        ok: true,
        service: "banijjo-live-chat",
        telegramConfigured: Boolean(BOT_TOKEN && OWNER_CHAT_IDS.length && WEBHOOK_SECRET),
        agentsConfigured: OWNER_CHAT_IDS.length,
        mode: UPDATES_MODE,
        node: process.version,
      });
    }
    if (req.method === "POST" && url.pathname === "/chat/start") return await handleStart(req, res);
    if (req.method === "POST" && url.pathname === "/chat/send") return await handleSend(req, res);
    if (req.method === "GET" && url.pathname === "/chat/poll") return handlePoll(req, res, url);
    if (req.method === "POST" && url.pathname === "/telegram/webhook") return await handleWebhook(req, res);
    if (req.method === "GET" && url.pathname === "/telegram/set-webhook") return await handleSetWebhook(url, res);

    sendJson(res, 404, { error: "Not found" });
  } catch (err) {
    const status = err.message === "Payload too large" ? 413 : err.message === "Invalid JSON" ? 400 : 500;
    if (status === 500) console.error("Unhandled error:", err);
    if (!res.headersSent) sendJson(res, status, { error: status === 500 ? "Server error" : err.message });
  }
});

loadDb();
cleanupOldSessions();
setInterval(cleanupOldSessions, 3600_000).unref();

/**
 * Local development: Telegram cannot call http://localhost, so we ask Telegram
 * for new messages ourselves (long polling). Removes any existing webhook.
 */
async function startPolling() {
  const forceLocal = String(process.env.FORCE_LOCAL_POLLING || "").toLowerCase() === "true";
  if (!forceLocal) {
    try {
      const info = await tg("getWebhookInfo", {});
      if (info && info.url) {
        console.warn(
          `Live Telegram webhook (${info.url}) is active! Skipping local polling so your PC does NOT delete the live webhook or steal live website replies ("This chat has expired"). Set FORCE_LOCAL_POLLING=true in .env.local if you really want local polling.`
        );
        return;
      }
    } catch (err) {
      console.error("getWebhookInfo check failed:", err.message);
    }
  }
  try {
    await tg("deleteWebhook", { drop_pending_updates: false });
  } catch (err) {
    console.error("deleteWebhook failed:", err.message);
  }
  console.log("Telegram mode: POLLING (local development). Webhook removed from the bot.");
  let offset = 0;
  for (;;) {
    try {
      const updates = await tg(
        "getUpdates",
        { offset, timeout: 25, allowed_updates: ["message", "callback_query"] },
        35_000
      );
      for (const update of updates) {
        offset = update.update_id + 1;
        await processUpdate(update).catch((err) => console.error("Update error:", err.message));
      }
    } catch (err) {
      console.error("Polling error:", err.message);
      await new Promise((r) => setTimeout(r, 5000));
    }
  }
}

server.on("error", (err) => {
  console.error("HTTP server error:", err.message);
});

server.listen(LISTEN_TARGET, () => {
  const where = typeof LISTEN_TARGET === "number" ? `http://localhost:${LISTEN_TARGET}` : String(LISTEN_TARGET);
  console.log(`Banijjo live chat relay listening on ${where}`);
  if (!BOT_TOKEN || !OWNER_CHAT_IDS.length) {
    console.warn("WARNING: TELEGRAM_BOT_TOKEN or TELEGRAM_OWNER_CHAT_ID is missing.");
  } else if (UPDATES_MODE === "polling") {
    startPolling();
  } else if (!WEBHOOK_SECRET) {
    console.warn("WARNING: TELEGRAM_WEBHOOK_SECRET is missing (required in webhook mode).");
  }
});
