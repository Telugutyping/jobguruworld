-- Dec 27: one page opening counts once. If the same visitor sends the same page again within 3 seconds, it is skipped
-- (her test showed the home page twice, 28 ms apart). Before this change the function had no 3-second check;
-- the earlier version is in 2026-12-27-visitor-count.sql.
create or replace function public.jg_log_view(p_path text, p_country text, p_state text, p_city text,
  p_device text, p_ref text, p_ip text, p_ua text) returns void
language plpgsql security definer set search_path = public as $$
declare d date := (now() at time zone 'Asia/Kolkata')::date; s text; v text; pid bigint;
begin
  if p_path is null or left(p_path, 1) <> '/' then return; end if;
  select salt into s from page_view_salt where id = 1;
  v := md5(coalesce(s, '') || d::text || coalesce(p_ip, '') || coalesce(p_ua, ''));
  perform pg_advisory_xact_lock(hashtext(v));
  if exists (select 1 from page_views where day = d and visitor = v and path = left(p_path, 200) and ts > now() - interval '3 seconds') then return; end if;
  if (select count(*) from page_views where day = d and visitor = v) >= 300 then return; end if;
  pid := nullif(substring(p_path from '^/(?:te/|hi/)?job/([0-9]+)'), '')::bigint;
  if pid is null and p_path ~ '^/(te/|hi/)?guide/how-to-become-ias-officer' then pid := 203; end if;
  insert into page_views (day, path, post_id, country, state, city, device, ref_host, visitor)
  values (d, left(p_path, 200), pid, left(p_country, 4), left(p_state, 60), left(p_city, 80),
          left(p_device, 10), nullif(left(p_ref, 100), ''), v);
end $$;
revoke all on function public.jg_log_view(text,text,text,text,text,text,text,text) from public, authenticated;
grant execute on function public.jg_log_view(text,text,text,text,text,text,text,text) to anon;
