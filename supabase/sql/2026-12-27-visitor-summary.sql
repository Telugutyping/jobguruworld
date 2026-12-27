-- Read-only daily summary for the owner (run with the service connection, never the public key).
-- Change "- 1" to "- 0" for today so far.
with p as (select (now() at time zone 'Asia/Kolkata')::date - 1 as day),
v as (select pv.* from public.page_views pv, p where pv.day = p.day)
select json_build_object(
  'day', (select day from p),
  'views', (select count(*) from v),
  'visitors', (select count(distinct visitor) from v),
  'on_phone_pct', (select round(100.0 * count(distinct visitor) filter (where device = 'phone') / nullif(count(distinct visitor), 0)) from v),
  'top_states', (select coalesce(json_agg(x), '[]') from (select coalesce(nullif(state, ''), 'Unknown') as state, count(distinct visitor) as visitors from v group by 1 order by 2 desc, 1 limit 5) x),
  'top_cities', (select coalesce(json_agg(x), '[]') from (select coalesce(nullif(city, ''), 'Unknown') as city, count(distinct visitor) as visitors from v group by 1 order by 2 desc, 1 limit 5) x),
  'top_posts', (select coalesce(json_agg(x), '[]') from (select v.post_id, coalesce(u.title_en, 'Post ' || v.post_id) as title, count(*) as views from v left join public.updates u on u.id = v.post_id where v.post_id is not null group by v.post_id, u.title_en order by 3 desc limit 5) x),
  'came_from', (select coalesce(json_agg(x), '[]') from (select coalesce(ref_host, 'direct or WhatsApp') as source, count(distinct visitor) as visitors from v group by 1 order by 2 desc limit 5) x)
) as summary;
