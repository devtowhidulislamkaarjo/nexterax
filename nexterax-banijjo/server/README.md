# Banijjo Live Chat Server (Node.js, zero dependencies)

Relays the website chat widget to your Telegram bot. You answer from Telegram, the visitor sees your reply in the widget.

Requires **Node.js 18 or newer**. There is nothing to `npm install`.

## 1. Create the Node app in your hosting panel
cPanel: **Setup Node.js App → Create Application**
- Node version: 18 or higher (20/22 is best)
- Application mode: Production
- Application root: the folder where you upload this `server` folder (for example `banijjo-chat`)
- Application URL: a subdomain such as `api.banijjostudio.com` (create the subdomain first, SSL must be active)
- Startup file: `server.js`

Upload every file in this folder (`server.js`, `app.js`, `env.js`, `set-webhook.js`, `package.json`, `data/.htaccess`, `tmp/restart.txt`). Do not upload `.env.local`.

**Quick way:** in PowerShell inside the `server` folder run `./pack.ps1 -IncludeEnv`. It creates `banijjo-server-deploy.zip` next to the folder (with your `.env`). Upload it in cPanel File Manager to the application root and Extract. Use plain `./pack.ps1` if you prefer to enter the variables in the hosting panel instead of uploading `.env`.

**About `.htaccess`:** do NOT upload your own `.htaccess` over the one cPanel created for the app. It contains the Passenger block that starts `server.js`; replacing it makes the site show `403 Forbidden` / `404`. The deploy zip therefore contains no root `.htaccess`. Optional extra protection is in `htaccess.extra.txt` (append only, and usually not needed because the app folder sits outside `public_html`). If the Passenger block was ever lost: open **Setup Node.js App**, press **Save** (or Stop then Start) so cPanel writes it again. After changing code, touch `tmp/restart.txt` or press **Restart**.

## 2. Add the settings
In the same screen, add these **Environment variables** (or create a `.env` file from `.env.example` next to `server.js`):

| Variable | Value |
|---|---|
| `TELEGRAM_BOT_TOKEN` | NEW token from @BotFather (revoke the old one first) |
| `TELEGRAM_OWNER_CHAT_ID` | `5574689097` |
| `TELEGRAM_WEBHOOK_SECRET` | a long random string, letters/numbers/`_`/`-` only |
| `PUBLIC_URL` | `https://api.banijjostudio.com/` (your Node app URL, no trailing slash) |
| `ALLOWED_ORIGINS` | `https://banijjostudio.com,https://www.banijjostudio.com` |

Click **Run JS script / Restart** after saving.

## 3. Check it is running
Open `https://api.banijjostudio.com/health`. You should see:
```json
{"ok":true,"service":"banijjo-live-chat","telegramConfigured":true}
```

## 4. Connect Telegram (one time)
Open this address in your browser (replace the secret with yours):
```
https://api.banijjostudio.com/telegram/set-webhook?secret=YOUR_WEBHOOK_SECRET
```
It should answer `"ok": true`. Then open your bot in Telegram and send `/start`. You should get the "live chat is connected" message.

(Alternative with terminal access: `node set-webhook.js`.)

## 5. How you answer visitors
- When someone starts a chat you get: `New chat #A7F3`, name, email, page.
- Every visitor message arrives tagged `#A7F3 · Name`.
- Use Telegram **Reply** on that message and your answer shows in the visitor's widget within about 3 seconds.
- Backup method: type `#A7F3 your answer`.
- `/chats` lists the 10 most recent conversations.

## 6. Website side
The widget calls `https://api.banijjostudio.com/` by default. If you choose another address, set `NEXT_PUBLIC_CHAT_API_URL` in `client/.env.production` before running `npm run build` inside the `client` folder, then upload the new `client/out/` folder.

## Local development (localhost)
Telegram cannot call `http://localhost`, so locally the server asks Telegram for new messages itself (polling). This is already configured in `.env.local`.

1. Terminal 1: `cd server` then `npm run dev` (starts on http://localhost:3001)
2. Terminal 2: `cd client` then `npm run dev` (http://localhost:3000, the widget automatically talks to localhost:3001)
3. Open the site, start a chat, answer from Telegram with **Reply**.

`.env.local` overrides `.env` and must NOT be uploaded to hosting.

> [!WARNING]
> Polling removes the bot's webhook. If the live server is already running with the same bot, create a second bot in @BotFather for local work and put its token in `.env.local` (`TELEGRAM_BOT_TOKEN=...`). If you did test with the live bot, run the `set-webhook` step again afterwards.

## Notes
- Chats are stored in `data/chat-db.json` and deleted automatically after 7 days. Keep the `data` folder writable and include it in backups if you need history.
- Never commit `.env`. The bot token only lives on the server.
- Limits built in: 6 new chats per hour per IP, 20 messages per minute per chat, 1000 characters per message, only your website origins allowed.
