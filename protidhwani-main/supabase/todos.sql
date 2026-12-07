create table if not exists public.todos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null,
  created_at timestamptz not null default now()
);

alter table public.todos enable row level security;

grant select on public.todos to authenticated;

create policy "Users can read their own todos"
  on public.todos
  for select
  to authenticated
  using (user_id = (select auth.uid()));
