create table public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  status text not null default 'pending' check (status in ('pending','paid','shipped','delivered','cancelled')),
  customer_name text,
  customer_email text not null,
  shipping_address text,
  subtotal numeric(10,2) not null default 0 check (subtotal >= 0),
  shipping numeric(10,2) not null default 0 check (shipping >= 0),
  total numeric(10,2) not null default 0 check (total >= 0),
  email_sent_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index orders_user_id_idx on public.orders (user_id);

create trigger orders_set_updated_at
before update on public.orders
for each row execute function public.set_updated_at();

create table public.order_items (
  id bigint generated always as identity primary key,
  order_id uuid not null references public.orders (id) on delete cascade,
  product_id bigint references public.products (id) on delete set null,
  product_name text not null,
  unit_price numeric(10,2) not null check (unit_price >= 0),
  quantity integer not null check (quantity > 0),
  line_total numeric(10,2) generated always as (unit_price * quantity) stored
);

create index order_items_order_id_idx on public.order_items (order_id);
create index order_items_product_id_idx on public.order_items (product_id);

alter table public.orders enable row level security;
alter table public.order_items enable row level security;

create policy "Usuarios ven sus pedidos" on public.orders for select
to authenticated using (user_id = (select auth.uid()));

create policy "Usuarios crean sus pedidos" on public.orders for insert
to authenticated with check (user_id = (select auth.uid()) and status = 'pending' and email_sent_at is null);

create policy "Usuarios ven items de sus pedidos" on public.order_items for select
to authenticated using (exists (select 1 from public.orders o where o.id = order_id and o.user_id = (select auth.uid())));

create policy "Usuarios agregan items a sus pedidos" on public.order_items for insert
to authenticated with check (exists (select 1 from public.orders o where o.id = order_id and o.user_id = (select auth.uid()) and o.status = 'pending'));
