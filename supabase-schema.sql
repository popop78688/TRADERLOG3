create table if not exists public.trades (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 trade_date date not null default current_date,
 market text not null default 'KR',
 symbol text not null,
 side text not null check (side in ('LONG','SHORT')),
 entry_price numeric not null default 0,
 exit_price numeric not null default 0,
 quantity numeric not null default 0,
 pnl numeric not null default 0,
 memo text,
 created_at timestamptz not null default now()
);
alter table public.trades enable row level security;
create policy "own select" on public.trades for select using (auth.uid()=user_id);
create policy "own insert" on public.trades for insert with check (auth.uid()=user_id);
create policy "own update" on public.trades for update using (auth.uid()=user_id) with check (auth.uid()=user_id);
create policy "own delete" on public.trades for delete using (auth.uid()=user_id);