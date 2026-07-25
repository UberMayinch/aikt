create table if not exists signups (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now()
);

alter table signups enable row level security;

create policy "anon can insert signups"
  on signups for insert
  to anon
  with check (true);

grant usage on schema public to anon;
grant insert on table public.signups to anon;
