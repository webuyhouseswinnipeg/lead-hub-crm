# Lead Hub CRM (Phase 1)

Custom CRM MVP for:
- Website leads (automated intake endpoint)
- Manual leads (calls / flyers / referrals)

## Stack
- Next.js (App Router)
- TypeScript
- Tailwind
- Supabase (Postgres + Auth)

## Quick start
```bash
npm install
cp .env.example .env.local
# fill in env vars
npm run dev
```

Open: http://localhost:3000

## Required env vars
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

## Database setup
1. Create a Supabase project
2. Open SQL editor
3. Run `supabase/schema.sql`

## Core routes
- `/` dashboard
- `/leads` lead table
- `/leads/[id]` lead detail
- `/pipeline` stage view
- `/follow-ups` due/overdue follow-up list

## Website intake endpoint
`POST /api/intake/web`

Example payload:
```json
{
  "full_name": "Jane Seller",
  "phone": "204-555-0101",
  "email": "jane@example.com",
  "property_address": "123 Main St, Winnipeg",
  "motivation": "Inherited property",
  "timeline": "30 days",
  "notes": "Wants as-is offer"
}
```

## InvestorCarrot Webhook

`POST /api/intake/carrot`

Accepts leads from InvestorCarrot form submissions (JSON or form-urlencoded).

### Setup
1. In InvestorCarrot, go to **Settings > Integrations > Webhooks**
2. Add webhook URL: `https://your-domain.com/api/intake/carrot?token=YOUR_SECRET`
3. Set `CARROT_WEBHOOK_SECRET` in your `.env.local` to match

### Mapped fields
- `first_name` + `last_name` (or `name`) → `full_name`
- `phone` → `phone`
- `email` → `email`
- `address` (or `property_address`) → `property_address`
- `city` → `city`
- `motivation` / `reason_for_selling` → `motivation`
- `timeframe` / `timeline` → `timeline`
- `asking_price` / `price` → `asking_price`
- `message`, `condition`, `occupancy`, `bedrooms`, `bathrooms` → `notes`

## Notes
- If Supabase env vars are missing, UI uses local mock data for testing.
- Phase 2 can add Meta lead integration and dedupe.
