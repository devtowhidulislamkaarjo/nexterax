"use strict";
/** One-time helper: node set-webhook.js  (registers the Telegram webhook). */
const https = require("https");
const http = require("http");
const { loadEnv } = require("./env");
loadEnv();

const token = process.env.TELEGRAM_BOT_TOKEN;
const secret = process.env.TELEGRAM_WEBHOOK_SECRET;
const publicUrl = (process.env.PUBLIC_URL || "").replace(/\/+$/, "");
const apiBase = (process.env.TELEGRAM_API_BASE || "https://api.telegram.org").replace(/\/+$/, "");

if (!token || !secret || !publicUrl) {
  console.error("Set TELEGRAM_BOT_TOKEN, TELEGRAM_WEBHOOK_SECRET and PUBLIC_URL in .env first.");
  process.exit(1);
}

const payload = JSON.stringify({
  url: `${publicUrl}/telegram/webhook`,
  secret_token: secret,
  allowed_updates: ["message", "callback_query"],
  drop_pending_updates: true,
});

const target = new URL(`${apiBase}/bot${token}/setWebhook`);
const transport = target.protocol === "http:" ? http : https;

const req = transport.request(
  target,
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Content-Length": Buffer.byteLength(payload),
    },
    timeout: 15000,
  },
  (res) => {
    const chunks = [];
    res.on("data", (c) => chunks.push(c));
    res.on("end", () => {
      try {
        console.log(JSON.parse(Buffer.concat(chunks).toString("utf8")));
      } catch {
        console.log(Buffer.concat(chunks).toString("utf8"));
      }
    });
  }
);
req.on("timeout", () => req.destroy(new Error("Request timed out")));
req.on("error", (err) => {
  console.error("Webhook setup failed:", err.message);
  process.exit(1);
});
req.end(payload);
