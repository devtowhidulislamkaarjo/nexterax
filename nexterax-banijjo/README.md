# Banijjo Studio

```
banijjo-studio/
├── client/   Next.js static website (output: "export")
└── server/   Node.js live chat relay (Telegram bot), zero dependencies
```

## client (website)
```
cd client
npm install        # first time only
npm run dev        # local development
npm run typecheck
npm run build      # creates client/out/ , upload its contents to public_html
```
Optional: `client/.env.production` with `NEXT_PUBLIC_CHAT_API_URL=https://api.banijjostudio.com/`

## server (live chat)
Upload the `server/` folder as a Node.js app in the hosting panel. Full steps are in [server/README.md](server/README.md). Secrets live only in `server/.env` (never committed).
