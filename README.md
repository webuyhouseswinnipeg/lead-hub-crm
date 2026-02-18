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

## Notes
- If Supabase env vars are missing, UI uses local mock data for testing.
- Phase 2 can add Meta lead integration and dedupe.
