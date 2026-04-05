-- Lead Hub CRM Phase 1 schema

create extension if not exists pgcrypto;

create type public.lead_source as enum (
  'website',
  'facebook',
  'instagram',
  'flyer',
  'call',
  'referral',
  'other'
);

create type public.lead_temperature as enum (
  'hot',
  'warm',
  'cold'
);

create type public.lead_stage as enum (
  'new',
  'contacted',
  'offer_sent',
  'follow_up',
  'under_contract',
  'closed',
  'dead'
);

create type public.activity_type as enum (
  'call',
  'text',
  'email',
  'meeting',
  'note'
);

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text,
  email text,
  property_address text,
  city text default 'Winnipeg',
  source public.lead_source not null default 'other',
  temperature public.lead_temperature not null default 'warm',
  stage public.lead_stage not null default 'new',
  motivation text,
  timeline text,
  asking_price numeric,
  last_contact_at timestamptz,
  next_follow_up_at timestamptz,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists leads_stage_idx on public.leads(stage);
create index if not exists leads_next_follow_up_idx on public.leads(next_follow_up_at);
create index if not exists leads_source_idx on public.leads(source);

create table if not exists public.lead_activities (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  type public.activity_type not null default 'note',
  summary text not null,
  happened_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create index if not exists lead_activities_lead_id_idx on public.lead_activities(lead_id);
create index if not exists lead_activities_happened_at_idx on public.lead_activities(happened_at desc);

-- RLS policies
alter table public.leads enable row level security;
alter table public.lead_activities enable row level security;

create policy "Authenticated users can read leads"
  on public.leads for select
  to authenticated
  using (true);

create policy "Authenticated users can insert leads"
  on public.leads for insert
  to authenticated
  with check (true);

create policy "Authenticated users can update leads"
  on public.leads for update
  to authenticated
  using (true);

create policy "Authenticated users can delete leads"
  on public.leads for delete
  to authenticated
  using (true);

create policy "Authenticated users can read activities"
  on public.lead_activities for select
  to authenticated
  using (true);

create policy "Authenticated users can insert activities"
  on public.lead_activities for insert
  to authenticated
  with check (true);

-- updated_at trigger
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists leads_set_updated_at on public.leads;
create trigger leads_set_updated_at
before update on public.leads
for each row execute function public.set_updated_at();
