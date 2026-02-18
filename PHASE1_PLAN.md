# Lead Hub CRM – Phase 1 Plan

## Goal
One place to manage all leads from:
- Website form submissions (automated)
- Manual entries (phone/flyers/referrals)

## Scope (Phase 1)
1. Auth (single-team login)
2. Leads CRUD (create/read/update)
3. Pipeline stages:
   - New
   - Contacted
   - Offer Sent
   - Follow-up
   - Under Contract
   - Closed
   - Dead
4. Lead detail view:
   - Contact info
   - Property address
   - Source
   - Hot/Warm/Cold
   - Notes
   - Next follow-up date
5. Follow-up list (today/overdue)
6. Basic dashboard counts

## Data model (initial)
- `leads`
  - id (uuid)
  - full_name
  - phone
  - email
  - property_address
  - city
  - source (website|facebook|instagram|flyer|call|referral|other)
  - temperature (hot|warm|cold)
  - stage (enum above)
  - motivation
  - timeline
  - asking_price
  - last_contact_at
  - next_follow_up_at
  - notes
  - created_at
  - updated_at

- `lead_activities`
  - id
  - lead_id
  - type (call|text|email|meeting|note)
  - summary
  - happened_at
  - created_at

## Immediate next steps
1. Connect Supabase project
2. Create tables + enums
3. Build UI pages:
   - /leads
   - /leads/[id]
   - /pipeline
   - /follow-ups
4. Build website lead intake endpoint (/api/intake/web)
