-- CodeSwift Client Enquiries Migration
-- Run in Supabase SQL Editor or via `supabase db push`

create extension if not exists "pgcrypto";

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  business_name text not null,
  email text not null,
  phone text not null,
  whatsapp text,
  country text,
  industry text not null,
  website text,
  service_category text not null,
  budget text not null,
  project_timeline text not null,
  project_description text not null,
  current_challenge text,
  desired_features text,
  status text not null default 'New' check (
    status in (
      'New',
      'Contacted',
      'Meeting Scheduled',
      'Proposal Sent',
      'In Progress',
      'Completed',
      'Rejected'
    )
  ),
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);
create index if not exists enquiries_status_idx on public.enquiries (status);
create index if not exists enquiries_service_category_idx on public.enquiries (service_category);

-- Automatically maintain updated_at on updates
create or replace function public.set_enquiries_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_enquiries_updated_at on public.enquiries;
create trigger trg_enquiries_updated_at
before update on public.enquiries
for each row
execute function public.set_enquiries_updated_at();

-- Enable Row-Level Security (RLS)
alter table public.enquiries enable row level security;

-- Lock down all default public/anon access.
-- Public visitors NEVER receive SELECT, UPDATE, or DELETE permissions on enquiries.
revoke all on table public.enquiries from anon;
revoke all on table public.enquiries from public;

-- Allow only explicitly authenticated admin users (or server-side service_role key
-- inside authenticated Next.js API routes) to inspect and manage enquiries.
drop policy if exists "Authenticated admins can view enquiries" on public.enquiries;
create policy "Authenticated admins can view enquiries"
  on public.enquiries
  for select
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Authenticated admins can update enquiries" on public.enquiries;
create policy "Authenticated admins can update enquiries"
  on public.enquiries
  for update
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Authenticated admins can delete enquiries" on public.enquiries;
create policy "Authenticated admins can delete enquiries"
  on public.enquiries
  for delete
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
