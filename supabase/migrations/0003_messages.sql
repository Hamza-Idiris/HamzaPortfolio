create table public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 100),
  email text not null check (char_length(email) <= 200 and email like '%_@_%'),
  subject text not null check (char_length(subject) between 1 and 150),
  message text not null check (char_length(message) between 10 and 4000),
  created_at timestamptz not null default now()
);
alter table public.messages enable row level security;
revoke all on public.messages from anon, authenticated;
grant insert (name,email,subject,message) on public.messages to anon, authenticated;
grant select, delete on public.messages to authenticated;
create policy "anyone can send" on public.messages for insert with check (true);
create policy "admin reads" on public.messages for select to authenticated using (public.is_admin());
create policy "admin deletes" on public.messages for delete to authenticated using (public.is_admin());

-- Rate limit: 3 per email per hour, 20 per hour in total
create function public.limit_messages() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(hashtext('contact_limit'));
  if (select count(*) from public.messages where lower(email) = lower(new.email) and created_at > now() - interval '1 hour') >= 3
     or (select count(*) from public.messages where created_at > now() - interval '1 hour') >= 20 then
    raise exception 'rate_limited';
  end if;
  return new;
end $$;
create trigger limit_messages before insert on public.messages for each row execute function public.limit_messages();
