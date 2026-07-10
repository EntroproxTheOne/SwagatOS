# SwagatOS

WhatsApp-first hotel operations platform for independent Indian hotels.

Manage bookings, inventory, payments, receipts, knowledge base FAQs, and WhatsApp guest enquiries from one dashboard.

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- Built-in Node API via `/api/v1` route handlers
- Prisma + Neon Postgres
- Temporary deploy target: Cloudflare Workers (`@opennextjs/cloudflare`)

## Setup

```bash
pnpm install
cp .env.example .env
# set DATABASE_URL to your Neon connection string
pnpm db:setup
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Cloudflare (temporary)

1. Log in once:
   ```bash
   npx wrangler login
   ```
2. Set secrets for the Worker:
   ```bash
   npx wrangler secret put DATABASE_URL
   npx wrangler secret put BETTER_AUTH_SECRET
   ```
3. Deploy:
   ```bash
   pnpm deploy
   ```

Local app stays available with `pnpm dev` (already verified end-to-end).

## Demo flow

1. Open **WhatsApp Flow**
2. Ask about check-in time or room availability (e.g. `Do you have rooms for 2 adults from 24/07 to 26/07?`)
3. Reply `YES` to create a booking and payment link
4. Use **Mark as Paid** / **Generate Checkout Link**
5. Confirm dashboard, bookings, payments, and inventory updated

## Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Local development |
| `pnpm db:setup` | Generate Prisma client, push schema, seed |
| `pnpm db:seed` | Re-seed demo hotel data |
| `pnpm deploy` | Build and deploy to Cloudflare Workers |

## Suite roadmap (Coming soon menus)

- Swagat Setu — Channel Manager
- Swagat Direct — Direct booking engine
- Swagat Reception — Front desk / PMS
- Swagat Drishti — Insights
- Swagat Bhoj — Restaurant POS
- Swagat Sites — Hotel website builder
