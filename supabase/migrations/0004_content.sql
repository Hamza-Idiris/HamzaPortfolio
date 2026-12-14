create table public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  excerpt text not null default '',
  content text not null default '',
  status text not null default 'draft' check (status in ('draft','published','scheduled','archived')),
  published_at timestamptz,
  created_at timestamptz not null default now()
);
create index posts_status_idx on public.posts (status, published_at desc);
create table public.skills (
  id uuid primary key default gen_random_uuid(),
  name text not null, category text not null, description text not null default '', sort_order int not null default 0
);
create table public.experiences (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('education','internship','project','collaboration','activity')),
  organization text not null, title text not null, description text not null default '',
  start_date date, end_date date, sort_order int not null default 0
);
create table public.certificates (
  id uuid primary key default gen_random_uuid(),
  name text not null, issuer text not null, issued_on date, credential_id text, verify_url text,
  published boolean not null default false, created_at timestamptz not null default now()
);
alter table public.posts enable row level security;
alter table public.skills enable row level security;
alter table public.experiences enable row level security;
alter table public.certificates enable row level security;
grant select on public.posts, public.skills, public.experiences, public.certificates to anon, authenticated;
grant insert, update, delete on public.posts, public.skills, public.experiences, public.certificates to authenticated;
create policy "read live posts" on public.posts for select using (status in ('published','scheduled') and published_at <= now());
create policy "read skills" on public.skills for select using (true);
create policy "read experiences" on public.experiences for select using (true);
create policy "read certificates" on public.certificates for select using (published);
create policy "admin posts" on public.posts for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin skills" on public.skills for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin experiences" on public.experiences for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin certificates" on public.certificates for all to authenticated using (public.is_admin()) with check (public.is_admin());
