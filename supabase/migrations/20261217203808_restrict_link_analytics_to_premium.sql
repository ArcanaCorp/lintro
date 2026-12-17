-- Allow only Premium owners to read their link events.
drop policy if exists "Users can view their own link events" on public.link_events;

create policy "Premium users can view their own link events"
on public.link_events
for select
to authenticated
using (
    exists (
        select 1
        from public.links l
        join public.profiles p on p.id = l.user_id
        where l.id = link_events.link_id
          and l.user_id = (select auth.uid())
          and lower(coalesce(p.plan, 'free')) in ('premium', 'pro', 'paid')
    )
);

create index if not exists link_events_link_id_created_at_idx
on public.link_events (link_id, created_at desc);
