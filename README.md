# Spark ✦

A cinematic inspirational quotes website built with Next.js. Features animated full-screen quote displays, a curated quote library, AI-generated premium quotes, and placeholder integrations for Stripe and Telegram — ready to wire up when you're ready to go live.

## Features

- **Cinematic UI** — full-screen gradients, particle effects, and smooth Framer Motion transitions
- **Curated quotes** — 50 hand-picked inspirational quotes, free for everyone
- **AI generation** — premium modal to generate quotes by theme/mood (mock mode until `OPENAI_API_KEY` is set)
- **Favorites** — save quotes to localStorage (no account required)
- **Stripe placeholder** — checkout API route and pricing page, ready for real keys
- **Telegram placeholder** — share button and send API route, ready for bot token
- **Vercel-ready** — deploy with one click

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3005](http://localhost:3005).

The dev server defaults to port **3005** (not 3000) so it won't conflict with other apps. To use a different port:

```bash
npm run dev -- --port 3010
```

## Environment Variables

Copy `.env.example` to `.env.local` and fill in as needed:

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_APP_URL` | Yes (prod) | Your app URL, e.g. `https://spark.vercel.app` |
| `OPENAI_API_KEY` | No | Enables real AI quote generation |
| `STRIPE_SECRET_KEY` | No | Enables Stripe Checkout |
| `STRIPE_WEBHOOK_SECRET` | No | Stripe webhook signature verification |
| `STRIPE_PRICE_ID` | No | Stripe price ID for premium subscription |
| `TELEGRAM_BOT_TOKEN` | No | Telegram bot token from @BotFather |
| `TELEGRAM_CHAT_ID` | No | Target chat/channel ID for quote delivery |

All integrations gracefully fall back to placeholder mode when keys are missing.

## Deploy to Vercel

1. Push this repo to GitHub
2. Import the project at [vercel.com/new](https://vercel.com/new)
3. Add environment variables from `.env.example` in the Vercel dashboard
4. Deploy

Or use the Vercel CLI:

```bash
npx vercel
```

## When you're ready to go live

| Integration | What to add |
|-------------|-------------|
| **OpenAI** | Set `OPENAI_API_KEY` — real AI kicks in automatically on `/api/quotes/generate` |
| **Stripe** | Set `STRIPE_SECRET_KEY`, `STRIPE_PRICE_ID`, and `STRIPE_WEBHOOK_SECRET`; uncomment the real checkout code in `src/lib/stripe/client.ts`; point your Stripe webhook to `/api/stripe/webhook` |
| **Telegram** | Set `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` from [@BotFather](https://t.me/BotFather) — the share button will send real messages |

All three fall back to placeholder mode when keys are missing, so the app works out of the box.

## Enabling Real Integrations (detailed)

### OpenAI

1. Get an API key from [platform.openai.com](https://platform.openai.com)
2. Add `OPENAI_API_KEY=sk-...` to `.env.local` (or Vercel env vars)
3. Restart the dev server — the AI Generate modal will call GPT-4o-mini instead of returning mock quotes

### Stripe

1. Create a product and recurring price in the [Stripe Dashboard](https://dashboard.stripe.com)
2. Set `STRIPE_SECRET_KEY`, `STRIPE_PRICE_ID`, and `STRIPE_WEBHOOK_SECRET` in your env
3. Uncomment the real checkout code in `src/lib/stripe/client.ts`
4. Point your Stripe webhook to `https://your-domain.com/api/stripe/webhook`
5. Test checkout from the `/pricing` page

### Telegram

1. Create a bot via [@BotFather](https://t.me/BotFather) and copy the bot token
2. Get your chat ID (message your bot, then visit `https://api.telegram.org/bot<TOKEN>/getUpdates`)
3. Set `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` in your env
4. Click the Telegram button on any quote to send it

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── quotes/       # Random + AI generation
│   │   ├── stripe/       # Checkout + webhook stubs
│   │   └── telegram/     # Send message stub
│   ├── pricing/          # Premium pricing page
│   └── page.tsx          # Main quote viewer
├── components/           # UI components
├── hooks/                # useFavorites (localStorage)
├── lib/
│   ├── auth/             # Auth stub (future accounts)
│   ├── quotes/           # Curated data + AI generator
│   ├── stripe/           # Stripe client stub
│   └── telegram/         # Telegram client stub
└── types/
```

## Tech Stack

- [Next.js 16](https://nextjs.org) (App Router)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion)
