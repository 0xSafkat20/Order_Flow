/*
# Create orders and order_items tables

1. New Tables
- `orders` - Order management for each shop
  - id: uuid primary key
  - shop_id: uuid references shops (required)
  - customer_id: uuid references customers
  - order_number: text unique (auto-generated, e.g., OFBD-10001)
  - subtotal: numeric
  - delivery_charge: numeric
  - discount: numeric
  - total_amount: numeric
  - payment_status: text (cod, unpaid, advance_paid, fully_paid, due, refunded)
  - order_status: text (new, confirmed, packed, sent_to_courier, delivered, cancelled, returned)
  - courier_name: text
  - tracking_code: text
  - customer_note: text
  - internal_note: text
  - created_at, updated_at: timestamps

- `order_items` - Line items for each order
  - id: uuid primary key
  - order_id: uuid references orders (cascade delete)
  - product_id: uuid references products
  - product_name_snapshot: text (preserves product name at order time)
  - quantity: integer
  - unit_price: numeric
  - subtotal: numeric
  - created_at: timestamp

2. Security
- Enable RLS on both tables
- Shop-scoped policies

3. Notes
- Order number is auto-generated
- Product name snapshot ensures old invoices show correct names
- Payment and order statuses track fulfillment
*/

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  shop_id uuid NOT NULL REFERENCES shops(id) ON DELETE CASCADE,
  customer_id uuid REFERENCES customers(id) ON DELETE SET NULL,
  order_number text UNIQUE NOT NULL DEFAULT 'OFBD-' || floor(random() * 90000 + 10000)::text,
  subtotal numeric DEFAULT 0,
  delivery_charge numeric DEFAULT 0,
  discount numeric DEFAULT 0,
  total_amount numeric DEFAULT 0,
  payment_status text DEFAULT 'cod',
  order_status text DEFAULT 'new',
  courier_name text,
  tracking_code text,
  customer_note text,
  internal_note text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create order_items table
CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id uuid REFERENCES products(id) ON DELETE SET NULL,
  product_name_snapshot text NOT NULL,
  quantity integer NOT NULL DEFAULT 1,
  unit_price numeric NOT NULL DEFAULT 0,
  subtotal numeric NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- Order policies
DROP POLICY IF EXISTS "select_shop_orders" ON orders;
CREATE POLICY "select_shop_orders" ON orders FOR SELECT
  TO authenticated USING (EXISTS (SELECT 1 FROM shops WHERE shops.id = orders.shop_id AND (shops.owner_id = auth.uid() OR EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.shop_id = shops.id))));

DROP POLICY IF EXISTS "insert_shop_orders" ON orders;
CREATE POLICY "insert_shop_orders" ON orders FOR INSERT
  TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM shops WHERE shops.id = orders.shop_id AND (shops.owner_id = auth.uid() OR EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.shop_id = shops.id))));

DROP POLICY IF EXISTS "update_shop_orders" ON orders;
CREATE POLICY "update_shop_orders" ON orders FOR UPDATE
  TO authenticated USING (EXISTS (SELECT 1 FROM shops WHERE shops.id = orders.shop_id AND (shops.owner_id = auth.uid() OR EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.shop_id = shops.id)))) WITH CHECK (EXISTS (SELECT 1 FROM shops WHERE shops.id = orders.shop_id AND (shops.owner_id = auth.uid() OR EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.shop_id = shops.id))));

DROP POLICY IF EXISTS "delete_shop_orders" ON orders;
CREATE POLICY "delete_shop_orders" ON orders FOR DELETE
  TO authenticated USING (EXISTS (SELECT 1 FROM shops WHERE shops.id = orders.shop_id AND (shops.owner_id = auth.uid() OR EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.shop_id = shops.id))));

-- Order items policies (access through orders)
DROP POLICY IF EXISTS "select_shop_order_items" ON order_items;
CREATE POLICY "select_shop_order_items" ON order_items FOR SELECT
  TO authenticated USING (EXISTS (SELECT 1 FROM orders WHERE orders.id = order_items.order_id AND EXISTS (SELECT 1 FROM shops WHERE shops.id = orders.shop_id AND (shops.owner_id = auth.uid() OR EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.shop_id = shops.id)))));

DROP POLICY IF EXISTS "insert_shop_order_items" ON order_items;
CREATE POLICY "insert_shop_order_items" ON order_items FOR INSERT
  TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM orders WHERE orders.id = order_items.order_id AND EXISTS (SELECT 1 FROM shops WHERE shops.id = orders.shop_id AND (shops.owner_id = auth.uid() OR EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.shop_id = shops.id)))));

DROP POLICY IF EXISTS "update_shop_order_items" ON order_items;
CREATE POLICY "update_shop_order_items" ON order_items FOR UPDATE
  TO authenticated USING (EXISTS (SELECT 1 FROM orders WHERE orders.id = order_items.order_id AND EXISTS (SELECT 1 FROM shops WHERE shops.id = orders.shop_id AND (shops.owner_id = auth.uid() OR EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.shop_id = shops.id))))) WITH CHECK (EXISTS (SELECT 1 FROM orders WHERE orders.id = order_items.order_id AND EXISTS (SELECT 1 FROM shops WHERE shops.id = orders.shop_id AND (shops.owner_id = auth.uid() OR EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.shop_id = shops.id)))));

DROP POLICY IF EXISTS "delete_shop_order_items" ON order_items;
CREATE POLICY "delete_shop_order_items" ON order_items FOR DELETE
  TO authenticated USING (EXISTS (SELECT 1 FROM orders WHERE orders.id = order_items.order_id AND EXISTS (SELECT 1 FROM shops WHERE shops.id = orders.shop_id AND (shops.owner_id = auth.uid() OR EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.shop_id = shops.id)))));

-- Indexes
CREATE INDEX IF NOT EXISTS idx_orders_shop ON orders(shop_id);
CREATE INDEX IF NOT EXISTS idx_orders_customer ON orders(customer_id);
CREATE INDEX IF NOT EXISTS idx_orders_number ON orders(order_number);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(order_status);
CREATE INDEX IF NOT EXISTS idx_orders_payment_status ON orders(payment_status);
CREATE INDEX IF NOT EXISTS idx_orders_created ON orders(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);