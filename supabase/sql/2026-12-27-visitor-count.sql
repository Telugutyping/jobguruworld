-- Daily visitor count (Dec 27). Only the owner sees these numbers: RLS is on with no policies,
-- so the public (anon) key can neither read nor write the tables. The site writes only through jg_log_view.
create table if not exists public.page_views (
  id bigint generated always as identity primary key,
  ts timestamptz not null default now(),
  day date not null default (now() at time zone 'Asia/Kolkata')::date,
  path text not null,
  post_id bigint,
  country text, state text, city text, device text, ref_host text,
  visitor text not null           -- one-day code made from IP + browser + secret; not reversible, changes daily
);
create index if not exists page_views_day_idx on public.page_views (day);
create index if not exists page_views_day_visitor_idx on public.page_views (day, visitor);
alter table public.page_views enable row level security;
revoke all on public.page_views from anon, authenticated;

create table if not exists public.page_view_salt (id int primary key default 1, salt text not null);
alter table public.page_view_salt enable row level security;
revoke all on public.page_view_salt from anon, authenticated;
insert into public.page_view_salt (id, salt) values (1, encode(extensions.gen_random_bytes(24), 'hex')) on conflict (id) do nothing;

create or replace function public.jg_log_view(p_path text, p_country text, p_state text, p_city text,
  p_device text, p_ref text, p_ip text, p_ua text) returns void
language plpgsql security definer set search_path = public as $$
declare d date := (now() at time zone 'Asia/Kolkata')::date; s text; v text; pid bigint;
begin
  if p_path is null or left(p_path, 1) <> '/' then return; end if;
  select salt into s from page_view_salt where id = 1;
  v := md5(coalesce(s, '') || d::text || coalesce(p_ip, '') || coalesce(p_ua, ''));
  -- a runaway script can't fill the table: at most 300 pages per visitor per day
  if (select count(*) from page_views where day = d and visitor = v) >= 300 then return; end if;
  pid := nullif(substring(p_path from '^/(?:te/|hi/)?job/([0-9]+)'), '')::bigint;
  if pid is null and p_path ~ '^/(te/|hi/)?guide/how-to-become-ias-officer' then pid := 203; end if;
  insert into page_views (day, path, post_id, country, state, city, device, ref_host, visitor)
  values (d, left(p_path, 200), pid, left(p_country, 4), left(p_state, 60), left(p_city, 80),
          left(p_device, 10), nullif(left(p_ref, 100), ''), v);
end $$;
revoke all on function public.jg_log_view(text,text,text,text,text,text,text,text) from public, authenticated;
grant execute on function public.jg_log_view(text,text,text,text,text,text,text,text) to anon;
