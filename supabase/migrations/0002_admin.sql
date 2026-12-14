create table public.admins (user_id uuid primary key references auth.users(id) on delete cascade);
alter table public.admins enable row level security;
revoke all on public.admins from anon, authenticated;
create function public.is_admin() returns boolean language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.admins where user_id = (select auth.uid())) $$;
grant execute on function public.is_admin() to anon, authenticated;
grant insert, update, delete on public.projects to authenticated;
create policy "admin all" on public.projects for all to authenticated using (public.is_admin()) with check (public.is_admin());
