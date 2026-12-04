"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowDown, MessageCircle, MessageSquare, Phone, Send, X } from "lucide-react";
import { buildWhatsAppUrl, WHATSAPP_NUMBER } from "@/data/banijjo-data";

const API_BASE = (
  process.env.NEXT_PUBLIC_CHAT_API_URL ||
  (process.env.NODE_ENV === "development"
    ? "http://localhost:3001"
    : "https://api.banijjostudio.com/")
).replace(/\/+$/, "");

const STORAGE_KEY = "banijjo_live_chat_v1";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type ChatMessage = {
  id: number;
  from: "visitor" | "agent" | "system";
  text: string;
  ts: number;
};

type StoredSession = { sessionId: string; name: string; email: string };

const T = {
  bn: {
    title: "বাণিজ্য স্টুডিও",
    sub: "লাইভ চ্যাট · কয়েক মিনিটে উত্তর",
    open: "লাইভ চ্যাট",
    close: "চ্যাট বন্ধ করুন",
    formIntro: "চ্যাট শুরু করতে আপনার নাম ও ইমেইল দিন।",
    name: "আপনার নাম",
    email: "ইমেইল ঠিকানা",
    start: "চ্যাট শুরু করুন",
    starting: "শুরু হচ্ছে...",
    privacy: "আপনার নাম ও ইমেইল শুধু এই কথোপকথনের জন্য ব্যবহার হবে।",
    placeholder: "আপনার মেসেজ লিখুন...",
    send: "পাঠান",
    welcome: (n: string) =>
      `হ্যালো ${n}! বাণিজ্য স্টুডিওতে স্বাগতম। আপনার প্রশ্নটি লিখুন, আমরা দ্রুত উত্তর দেব।`,
    waiting: "উত্তর আসতে একটু দেরি হচ্ছে। চাইলে সরাসরি কথা বলুন:",
    whatsapp: "WhatsApp",
    call: "কল করুন",
    direct: "সরাসরি কথা বলতে চান?",
    errName: "অনুগ্রহ করে আপনার নাম লিখুন।",
    errEmail: "সঠিক ইমেইল ঠিকানা দিন।",
    errStart: "এখন চ্যাট শুরু করা যাচ্ছে না। একটু পরে চেষ্টা করুন।",
    errSend: "মেসেজ পাঠানো যায়নি। আবার চেষ্টা করুন।",
    newChat: "নতুন চ্যাট",
    closedNotice: "এই চ্যাটটি আমাদের টিম বন্ধ করেছে। নতুন প্রশ্ন থাকলে আবার চ্যাট শুরু করুন।",
    jump: "নতুন মেসেজ",
  },
  en: {
    title: "Banijjo Studio",
    sub: "Live chat · replies in minutes",
    open: "Live chat",
    close: "Close chat",
    formIntro: "Enter your name and email to start the chat.",
    name: "Your name",
    email: "Email address",
    start: "Start chat",
    starting: "Starting...",
    privacy: "Your name and email are used only for this conversation.",
    placeholder: "Type your message...",
    send: "Send",
    welcome: (n: string) =>
      `Hi ${n}! Welcome to Banijjo Studio. Ask your question and we will reply shortly.`,
    waiting: "Replies are taking a little longer. You can also talk to us directly:",
    whatsapp: "WhatsApp",
    call: "Call now",
    direct: "Prefer to talk directly?",
    errName: "Please enter your name.",
    errEmail: "Please enter a valid email address.",
    errStart: "Chat is unavailable right now. Please try again shortly.",
    errSend: "Message could not be sent. Please try again.",
    newChat: "New chat",
    closedNotice: "This chat was closed by our team. Start a new chat if you have another question.",
    jump: "New messages",
  },
} as const;

const SCROLLBAR =
  "[scrollbar-width:thin] [scrollbar-color:#DAD1C7_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#DAD1C7] hover:[&::-webkit-scrollbar-thumb]:bg-[#B9AEA2]";

function formatTime(ts: number) {
  return new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function LiveChatWidget() {
  const pathname = usePathname() || "/";
  const lang: "bn" | "en" = pathname === "/en" || pathname.startsWith("/en/") ? "en" : "bn";
  const t = T[lang];

  const [open, setOpen] = useState(false);
  const [session, setSession] = useState<StoredSession | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [unread, setUnread] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState("");
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [closed, setClosed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const [showJump, setShowJump] = useState(false);

  const lastIdRef = useRef(0);
  const openRef = useRef(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const atBottomRef = useRef(true);

  openRef.current = open;

  const hidden = /^\/(en\/)?live-store\/[^/]+/.test(pathname);

  const scrollToBottom = useCallback((smooth = true) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: smooth ? "smooth" : "auto" });
    atBottomRef.current = true;
    setShowJump(false);
  }, []);

  const onScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const near = el.scrollHeight - el.scrollTop - el.clientHeight < 60;
    atBottomRef.current = near;
    setShowJump(!near);
  }, []);

  const mergeMessages = useCallback((incoming: ChatMessage[]) => {
    if (!incoming.length) return;
    setMessages((prev) => {
      const known = new Set(prev.map((m) => m.id));
      const fresh = incoming.filter((m) => !known.has(m.id));
      if (!fresh.length) return prev;
      const agentFresh = fresh.filter((m) => m.from === "agent").length;
      if (agentFresh > 0 && !openRef.current) setUnread((u) => u + agentFresh);
      return [...prev, ...fresh].sort((a, b) => a.id - b.id);
    });
    lastIdRef.current = Math.max(lastIdRef.current, ...incoming.map((m) => m.id));
  }, []);

  const clearSession = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
    setSession(null);
    setMessages([]);
    lastIdRef.current = 0;
    setUnread(0);
    setClosed(false);
    setError(null);
  }, []);

  const poll = useCallback(
    async (s: StoredSession) => {
      try {
        const res = await fetch(
          `${API_BASE}/chat/poll?sessionId=${encodeURIComponent(s.sessionId)}&after=${lastIdRef.current}`,
          { cache: "no-store" }
        );
        if (res.status === 404) {
          clearSession();
          return;
        }
        if (!res.ok) return;
        const data = (await res.json()) as { messages: ChatMessage[]; closed?: boolean };
        mergeMessages(data.messages || []);
        if (data.closed) setClosed(true);
      } catch {
        /* network hiccup, try again on next tick */
      }
    },
    [clearSession, mergeMessages]
  );

  // Restore a previous session
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as StoredSession;
        if (parsed.sessionId && parsed.name) {
          setSession(parsed);
          setName(parsed.name);
          setEmail(parsed.email || "");
          void poll(parsed);
        }
      }
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Polling: fast while open, slow while closed, paused when tab hidden or chat ended
  useEffect(() => {
    if (!session || closed) return;
    const delay = open ? 3000 : 20000;
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") void poll(session);
    }, delay);
    return () => window.clearInterval(id);
  }, [session, open, poll, closed]);

  // Clock for the "taking longer" notice
  useEffect(() => {
    if (!open) return;
    const id = window.setInterval(() => setNow(Date.now()), 15000);
    return () => window.clearInterval(id);
  }, [open]);

  useEffect(() => {
    if (open) setUnread(0);
  }, [open]);

  // Jump to the latest message when the chat opens
  useEffect(() => {
    if (open && session) {
      const id = window.requestAnimationFrame(() => scrollToBottom(false));
      return () => window.cancelAnimationFrame(id);
    }
  }, [open, session, scrollToBottom]);

  // Follow new messages only if the visitor is already at the bottom (or just sent one)
  useEffect(() => {
    if (!open || !messages.length) return;
    const last = messages[messages.length - 1];
    if (atBottomRef.current || last.from === "visitor") {
      scrollToBottom(true);
    } else {
      setShowJump(true);
    }
  }, [messages, open, scrollToBottom]);

  // Close with Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const startChat = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    if (cleanName.length < 2) return setError(t.errName);
    if (!EMAIL_RE.test(cleanEmail)) return setError(t.errEmail);

    setBusy(true);
    try {
      const res = await fetch(`${API_BASE}/chat/start`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          lang,
          page: window.location.pathname,
          website: trap,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.sessionId) {
        setError(res.status === 400 && data.error ? data.error : t.errStart);
        return;
      }
      const next: StoredSession = { sessionId: data.sessionId, name: cleanName, email: cleanEmail };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {}
      lastIdRef.current = 0;
      atBottomRef.current = true;
      setMessages([]);
      setClosed(false);
      setSession(next);
    } catch {
      setError(t.errStart);
    } finally {
      setBusy(false);
    }
  };

  const sendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!session || busy) return;
    const text = input.trim();
    if (!text) return;
    setError(null);
    setBusy(true);
    try {
      const res = await fetch(`${API_BASE}/chat/send`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId: session.sessionId, text }),
      });
      if (res.status === 404) {
        clearSession();
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (res.status === 410) {
        setClosed(true);
        return;
      }
      if (!res.ok || !data.message) {
        setError(t.errSend);
        return;
      }
      setInput("");
      if (inputRef.current) inputRef.current.style.height = "auto";
      mergeMessages([data.message as ChatMessage]);
      setNow(Date.now());
    } catch {
      setError(t.errSend);
    } finally {
      setBusy(false);
    }
  };

  if (hidden) return null;

  const lastVisitor = [...messages].reverse().find((m) => m.from === "visitor");
  const lastAgent = [...messages].reverse().find((m) => m.from === "agent");
  const showWaiting =
    !closed &&
    !!lastVisitor &&
    now - lastVisitor.ts > 120000 &&
    (!lastAgent || lastAgent.ts < lastVisitor.ts);

  const waUrl = buildWhatsAppUrl(
    "Hello Banijjo Studio, I was on your website and would like to talk."
  );
  const telUrl = `tel:+${WHATSAPP_NUMBER}`;

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label={t.title}
          className="fixed right-3 sm:right-5 bottom-[5.25rem] z-[45] flex w-[calc(100vw-1.5rem)] sm:w-[384px] h-[min(580px,calc(100dvh_-_10.5rem))] min-h-[320px] flex-col overflow-hidden rounded-[18px] border border-[#DAD1C7] bg-white shadow-[0_24px_60px_-12px_rgba(36,28,33,0.35)]"
        >
          {/* Header */}
          <div className="flex shrink-0 items-center gap-3 bg-[#650039] px-4 py-3.5 text-white">
            <div className="relative shrink-0">
              <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-white">
                <img
                  src="/banijjo-favicon.png"
                  alt=""
                  className="h-7 w-7 object-contain"
                  aria-hidden="true"
                />
              </span>
              <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#650039] bg-[#3DDC84]" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-semibold leading-tight">{t.title}</div>
              <div className="mt-0.5 truncate text-[11px] text-white/80">{t.sub}</div>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.whatsapp}
                title={t.whatsapp}
                className="rounded-[8px] p-2 text-white/90 transition-colors hover:bg-white/15"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
              </a>
              <a
                href={telUrl}
                aria-label={t.call}
                title={t.call}
                className="rounded-[8px] p-2 text-white/90 transition-colors hover:bg-white/15"
              >
                <Phone className="h-4 w-4" strokeWidth={1.75} />
              </a>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t.close}
                className="rounded-[8px] p-2 text-white/90 transition-colors hover:bg-white/15"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>
          </div>

          {!session ? (
            <form
              onSubmit={startChat}
              className={`flex min-h-0 flex-1 flex-col gap-3.5 overflow-y-auto overscroll-contain bg-[#FBF6EC] p-5 ${SCROLLBAR}`}
            >
              <p className="text-sm leading-relaxed text-[#241C21]">{t.formIntro}</p>
              <label className="block text-xs font-medium text-[#241C21]">
                {t.name}
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={60}
                  autoComplete="name"
                  required
                  className="mt-1.5 w-full rounded-[10px] border border-[#DAD1C7] bg-white px-3.5 py-2.5 text-sm text-[#241C21] outline-none transition-colors focus:border-[#650039]"
                />
              </label>
              <label className="block text-xs font-medium text-[#241C21]">
                {t.email}
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  maxLength={120}
                  autoComplete="email"
                  required
                  className="mt-1.5 w-full rounded-[10px] border border-[#DAD1C7] bg-white px-3.5 py-2.5 text-sm text-[#241C21] outline-none transition-colors focus:border-[#650039]"
                />
              </label>
              {/* Honeypot: real visitors never see or fill this */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={trap}
                onChange={(e) => setTrap(e.target.value)}
                className="absolute -left-[9999px] h-0 w-0 opacity-0"
              />
              {error && <p className="text-xs font-medium text-[#A22A3A]">{error}</p>}
              <button
                type="submit"
                disabled={busy}
                className="rounded-[10px] bg-[#650039] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#4D002B] disabled:opacity-60"
              >
                {busy ? t.starting : t.start}
              </button>
              <p className="text-[11px] leading-relaxed text-[#665C62]">{t.privacy}</p>

              <div className="mt-auto border-t border-[#DAD1C7] pt-4">
                <p className="mb-2 text-xs font-medium text-[#241C21]">{t.direct}</p>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-[#DAD1C7] bg-white px-3 py-2.5 text-xs font-semibold text-[#241C21] transition-colors hover:border-[#650039] hover:text-[#650039]"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                    {t.whatsapp}
                  </a>
                  <a
                    href={telUrl}
                    className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-[#DAD1C7] bg-white px-3 py-2.5 text-xs font-semibold text-[#241C21] transition-colors hover:border-[#650039] hover:text-[#650039]"
                  >
                    <Phone className="h-4 w-4" strokeWidth={1.75} />
                    {t.call}
                  </a>
                </div>
              </div>
            </form>
          ) : (
            <>
              {/* Scrollable message list */}
              <div className="relative min-h-0 flex-1 bg-[#FBF6EC]">
                <div
                  ref={scrollRef}
                  onScroll={onScroll}
                  aria-live="polite"
                  className={`h-full space-y-3 overflow-y-auto overscroll-contain scroll-smooth px-4 py-4 ${SCROLLBAR}`}
                >
                  <div className="max-w-[85%] break-words rounded-[14px] rounded-bl-[4px] border border-[#DAD1C7] bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#241C21]">
                    {t.welcome(session.name)}
                  </div>

                  {messages.map((m) =>
                    m.from === "system" ? (
                      <div
                        key={m.id}
                        className="rounded-[12px] border border-dashed border-[#DAD1C7] bg-white/70 p-3 text-center text-xs leading-relaxed text-[#665C62]"
                      >
                        {t.closedNotice}
                      </div>
                    ) : (
                      <div
                        key={m.id}
                        className={m.from === "visitor" ? "flex justify-end" : "flex justify-start"}
                      >
                        <div
                          className={
                            m.from === "visitor"
                              ? "max-w-[85%] rounded-[14px] rounded-br-[4px] bg-[#650039] px-3.5 py-2.5 text-sm text-white"
                              : "max-w-[85%] rounded-[14px] rounded-bl-[4px] border border-[#DAD1C7] bg-white px-3.5 py-2.5 text-sm text-[#241C21]"
                          }
                        >
                          <div className="whitespace-pre-wrap break-words [overflow-wrap:anywhere] leading-relaxed">
                            {m.text}
                          </div>
                          <div
                            className={
                              m.from === "visitor"
                                ? "mt-1 text-right text-[10px] text-white/70"
                                : "mt-1 text-[10px] text-[#665C62]"
                            }
                          >
                            {formatTime(m.ts)}
                          </div>
                        </div>
                      </div>
                    )
                  )}

                  {closed && !messages.some((m) => m.from === "system") && (
                    <div className="rounded-[12px] border border-dashed border-[#DAD1C7] bg-white/70 p-3 text-center text-xs leading-relaxed text-[#665C62]">
                      {t.closedNotice}
                    </div>
                  )}

                  {showWaiting && (
                    <div className="rounded-[12px] border border-dashed border-[#DAD1C7] bg-white/70 p-3 text-xs leading-relaxed text-[#665C62]">
                      {t.waiting}
                      <div className="mt-2 flex flex-wrap gap-2">
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-[8px] bg-[#650039] px-3 py-1.5 font-semibold text-white"
                        >
                          <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.75} />
                          {t.whatsapp}
                        </a>
                        <a
                          href={telUrl}
                          className="inline-flex items-center gap-1.5 rounded-[8px] border border-[#DAD1C7] bg-white px-3 py-1.5 font-semibold text-[#241C21]"
                        >
                          <Phone className="h-3.5 w-3.5" strokeWidth={1.75} />
                          {t.call}
                        </a>
                      </div>
                    </div>
                  )}
                </div>

                {showJump && (
                  <button
                    type="button"
                    onClick={() => scrollToBottom(true)}
                    className="absolute bottom-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-[#241C21] px-3.5 py-1.5 text-xs font-medium text-white shadow-lg transition-colors hover:bg-[#650039]"
                  >
                    <ArrowDown className="h-3.5 w-3.5" strokeWidth={2} />
                    {t.jump}
                  </button>
                )}
              </div>

              {/* Composer */}
              {closed ? (
                <div className="shrink-0 border-t border-[#DAD1C7] bg-white p-3">
                  <button
                    type="button"
                    onClick={clearSession}
                    className="w-full rounded-[10px] bg-[#650039] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#4D002B]"
                  >
                    {t.newChat}
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={sendMessage}
                  className="shrink-0 border-t border-[#DAD1C7] bg-white p-3"
                >
                  {error && <p className="mb-2 text-xs font-medium text-[#A22A3A]">{error}</p>}
                  <div className="flex items-end gap-2">
                    <textarea
                      ref={inputRef}
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onInput={(e) => {
                        const el = e.currentTarget;
                        el.style.height = "auto";
                        el.style.height = `${Math.min(el.scrollHeight, 96)}px`;
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          void sendMessage();
                        }
                      }}
                      rows={1}
                      maxLength={1000}
                      placeholder={t.placeholder}
                      className={`max-h-24 min-h-[42px] flex-1 resize-none rounded-[12px] border border-[#DAD1C7] bg-[#FBF6EC] px-3.5 py-2.5 text-sm text-[#241C21] outline-none transition-colors focus:border-[#650039] focus:bg-white ${SCROLLBAR}`}
                    />
                    <button
                      type="submit"
                      disabled={busy || !input.trim()}
                      aria-label={t.send}
                      className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[12px] bg-[#650039] text-white transition-colors hover:bg-[#4D002B] disabled:opacity-40"
                    >
                      <Send className="h-4 w-4" strokeWidth={1.75} />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={clearSession}
                    className="mt-2 text-[11px] text-[#665C62] underline decoration-[#DAD1C7] underline-offset-2 hover:text-[#650039]"
                  >
                    {t.newChat}
                  </button>
                </form>
              )}
            </>
          )}
        </div>
      )}

      {/* Launcher */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? t.close : t.open}
        aria-expanded={open}
        className="surface-dark fixed bottom-5 right-3 sm:right-5 z-[45] inline-flex h-[52px] items-center gap-2.5 rounded-full bg-[#650039] px-4 text-sm font-semibold text-white shadow-[0_10px_30px_-6px_rgba(101,0,57,0.55)] transition-colors duration-150 hover:bg-[#4D002B] sm:px-5"
      >
        <span className="relative flex">
          {open ? (
            <X className="h-5 w-5" strokeWidth={1.75} />
          ) : (
            <MessageSquare className="h-5 w-5 text-[#FFB59C]" strokeWidth={1.75} />
          )}
          {!open && (
            <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-[#650039] bg-[#3DDC84]" />
          )}
        </span>
        <span className="hidden sm:inline">{open ? t.close : t.open}</span>
        {!open && unread > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FF6633] px-1 text-[11px] font-bold text-[#241C21]">
            {unread}
          </span>
        )}
      </button>
    </>
  );
}
