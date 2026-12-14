create table public.site_settings (
  id int primary key check (id = 1),
  email text check (email is null or char_length(email) <= 200),
  github_username text not null default 'hamza-idiris' check (github_username ~ '^[A-Za-z0-9-]{1,39}$'),
  linkedin_url text check (linkedin_url is null or linkedin_url ~ '^https?://')
);
alter table public.site_settings enable row level security;
grant select on public.site_settings to anon, authenticated;
grant insert, update on public.site_settings to authenticated;
create policy "read settings" on public.site_settings for select using (true);
create policy "admin settings" on public.site_settings for all to authenticated using (public.is_admin()) with check (public.is_admin());
insert into public.site_settings (id, email, github_username) values (1, 'xamuzamaxamed@gmail.com', 'hamza-idiris') on conflict (id) do nothing;
