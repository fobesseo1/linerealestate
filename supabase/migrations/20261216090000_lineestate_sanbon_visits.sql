-- Visitor statistics for /visitor (sanbon only). Applied 2026-12-16 through the Supabase connector. Additive: no existing table is changed.
-- Undo: take the site code back first, then remove the function and the table by hand.
-- The server writes and reads with its secret key; browsers have no access at all.
-- No IP address, cookie or full referrer is stored. `visitor` is a hash that changes every day.
create table public.lineestate_sanbon_visits (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  kind text not null check (kind in ('view','bot')),
  path text not null check (path like '/%' and length(path) <= 200),
  source text check (source ~ '^[a-z0-9.-]{2,40}$'),   -- robot name, or where a visit came from (first page of a tab only)
  visitor text check (length(visitor) <= 64),
  campaign text check (length(campaign) <= 80),
  device text check (device in ('phone','pc')),
  test boolean not null default false,                 -- rows written by a developer computer
  check (kind <> 'bot' or source is not null)
);
create index lineestate_sanbon_visits_created on public.lineestate_sanbon_visits (test, created_at desc);
alter table public.lineestate_sanbon_visits enable row level security;
revoke all on public.lineestate_sanbon_visits from public, anon, authenticated;
grant select, insert on public.lineestate_sanbon_visits to service_role;

-- One call returns everything /visitor shows. Periods end yesterday (Korean date); today is returned separately.
create function public.lineestate_sanbon_visit_stats(p_days int, p_test boolean default false) returns jsonb
language plpgsql stable security invoker set search_path = '' as $$
declare
  today date := (now() at time zone 'Asia/Seoul')::date;
  days int := case when p_days in (1,7,30) then p_days else 7 end;
  start_day date := today - days;
  prev_start date := today - days * 2;
  chart_start date := today - 30;
  read_from date := least(prev_start, chart_start);
  res jsonb;
begin
  with r as materialized (
    select v.kind, v.path, v.source, v.visitor, v.campaign, v.device, v.created_at at time zone 'Asia/Seoul' as t, (v.created_at at time zone 'Asia/Seoul')::date as d
    from public.lineestate_sanbon_visits v
    where v.test = p_test and v.created_at >= (read_from::timestamp at time zone 'Asia/Seoul')
  ), entry as materialized (
    select * from r where kind = 'view' and source is not null and d >= prev_start and d < today
  ), cur as materialized (
    select * from entry where d >= start_day
  )
  select jsonb_build_object(
    'today', today, 'start', start_day, 'end', today - 1, 'prev_start', prev_start, 'chart_start', chart_start,
    'since', (select (min(v.created_at) at time zone 'Asia/Seoul')::date from public.lineestate_sanbon_visits v where v.test = p_test),
    'people', coalesce((select jsonb_agg(jsonb_build_array(x.d, x.n)) from (select d, count(distinct visitor)::int n from r where kind = 'view' group by d) x), '[]'::jsonb),
    'bots', coalesce((select jsonb_agg(jsonb_build_array(x.d, x.source, x.n)) from (select d, source, count(*)::int n from r where kind = 'bot' group by d, source) x), '[]'::jsonb),
    'bot_paths', coalesce((select jsonb_agg(jsonb_build_array(x.source, x.path, x.n)) from (select source, path, count(*)::int n from r where kind = 'bot' and d >= start_day and d < today group by source, path) x), '[]'::jsonb),
    'pages', coalesce((select jsonb_agg(jsonb_build_array(x.path, x.n) order by x.n desc) from (select path, count(*)::int n from r where kind = 'view' and d >= start_day and d < today group by path order by count(*) desc, path limit 10) x), '[]'::jsonb),
    'inquiries', coalesce((select jsonb_agg(jsonb_build_array(x.d, x.n)) from (
      select (i.created_at at time zone 'Asia/Seoul')::date d, count(*)::int n from public.linerealestate_inquiries i
      where i.site_id = 'linerealestate' and i.created_at >= (prev_start::timestamp at time zone 'Asia/Seoul') group by 1) x), '[]'::jsonb),
    'totals', coalesce((select jsonb_agg(jsonb_build_array(x.source, x.n, x.prev)) from (
      select source, (count(*) filter (where d >= start_day))::int n, (count(*) filter (where d < start_day))::int prev from entry group by source) x), '[]'::jsonb),
    'devices', coalesce((select jsonb_agg(jsonb_build_array(x.source, x.device, x.n)) from (select source, device, count(*)::int n from cur where device is not null group by 1, 2) x), '[]'::jsonb),
    'hours', coalesce((select jsonb_agg(jsonb_build_array(x.source, x.h, x.n)) from (select source, extract(hour from t)::int h, count(*)::int n from cur group by 1, 2) x), '[]'::jsonb),
    'campaigns', coalesce((select jsonb_agg(jsonb_build_array(x.source, x.campaign, x.n)) from (select source, campaign, count(*)::int n from cur where campaign is not null group by 1, 2 order by 3 desc limit 100) x), '[]'::jsonb),
    'tops', coalesce((select jsonb_agg(jsonb_build_array(x.source, x.path, x.n, x.last)) from (
      select source, path, count(*)::int n, to_char(max(t), 'FMMM.FMDD HH24:MI') as last, row_number() over (partition by source order by count(*) desc, max(t) desc) rk from cur group by 1, 2) x where x.rk <= 8), '[]'::jsonb),
    'names', coalesce((select jsonb_object_agg(p.number, p.content->>'title') from public.lineestate_published p where coalesce(p.content->>'title', '') <> ''), '{}'::jsonb)
  ) into res;
  return res;
end $$;
revoke all on function public.lineestate_sanbon_visit_stats(int, boolean) from public, anon, authenticated;
grant execute on function public.lineestate_sanbon_visit_stats(int, boolean) to service_role;
