-- Friends feature: one-directional friendships table
-- Run manually in the Supabase SQL Editor.

create table if not exists friendships (
  user_id    uuid not null references profiles on delete cascade,
  friend_id  uuid not null references profiles on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, friend_id),
  check (user_id <> friend_id)
);

create index if not exists idx_friendships_user_id   on friendships (user_id);
create index if not exists idx_friendships_friend_id on friendships (friend_id);

alter table friendships enable row level security;

-- A user can see their own friendships only
create policy "Users can view their own friendships"
  on friendships for select
  using (user_id = auth.uid());

-- A user can add a friend (insert their own user_id side only)
create policy "Users can add friends"
  on friendships for insert
  with check (user_id = auth.uid());

-- A user can remove their own friendships
create policy "Users can remove their own friends"
  on friendships for delete
  using (user_id = auth.uid());
