-- Job alerts (owner's ask, Dec 27 2026). Applied only after her yes.
create table if not exists public.push_subs (
  id bigserial primary key, endpoint text not null unique, p256dh text not null, auth text not null,
  lang text not null default 'en', created_at timestamptz not null default now());
alter table public.push_subs enable row level security; -- no policies: only the server reads it
create table if not exists public.alerts_log (
  update_id bigint not null, channel text not null, info text, sent_at timestamptz not null default now(),
  primary key (update_id, channel));
alter table public.alerts_log enable row level security;
-- the website saves a visitor's alert address through this one function; it can do nothing else
create or replace function public.jg_push_save(sub jsonb, lang text default 'en') returns boolean
language plpgsql security definer set search_path = public as $$
declare e text := sub->>'endpoint'; k text := sub#>>'{keys,p256dh}'; a text := sub#>>'{keys,auth}';
begin
  if e is null or e !~ '^https://' or length(e) > 800 or k is null or length(k) > 200 or a is null or length(a) > 100 then return false; end if;
  insert into push_subs(endpoint, p256dh, auth, lang) values (e, k, a, case when lang in ('en','te','hi') then lang else 'en' end)
  on conflict (endpoint) do update set p256dh = excluded.p256dh, auth = excluded.auth, lang = excluded.lang;
  return true;
end $$;
revoke all on function public.jg_push_save(jsonb, text) from public;
grant execute on function public.jg_push_save(jsonb, text) to anon, authenticated;
insert into public.auto_poster_settings(key, value) values ('alerts_telegram','off'), ('alerts_push','off') on conflict (key) do nothing;
-- every 5 minutes: select cron.schedule('jg-alerts', '*/5 * * * *', $$select net.http_post(url := 'https://xcigmkdfbmwgymerjvxh.supabase.co/functions/v1/alerts', body := '{}'::jsonb)$$);
