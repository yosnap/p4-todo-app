-- 1. Create Table 'todos'
create table public.todos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users not null default auth.uid(),
  title text not null check (char_length(title) > 0),
  is_complete boolean not null default false,
  inserted_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now()
);

-- 2. Enable Row Level Security (RLS)
alter table public.todos enable row level security;

-- 3. Create Security Policies (RLS)

-- POLICY: Read (SELECT)
-- Only allow users to see their own tasks
create policy "Users can view their own todos"
on public.todos for select
using (auth.uid() = user_id);

-- POLICY: Create (INSERT)
-- Only allow users to create tasks for themselves
create policy "Users can insert their own todos"
on public.todos for insert
with check (auth.uid() = user_id);

-- POLICY: Update (UPDATE)
-- Only allow users to update their own tasks
create policy "Users can update their own todos"
on public.todos for update
using (auth.uid() = user_id);

-- POLICY: Delete (DELETE)
-- Only allow users to delete their own tasks
create policy "Users can delete their own todos"
on public.todos for delete
using (auth.uid() = user_id);

-- 4. Create Indexes for Performance
create index todos_user_id_idx on public.todos (user_id);
create index todos_inserted_at_idx on public.todos (inserted_at desc);

-- 5. (Optional) Bucket for Storage if needed (Not for MVP)
-- insert into storage.buckets (id, name) values ('avatars', 'avatars');
