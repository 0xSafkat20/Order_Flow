/*
# Create products, customers tables

1. New Tables
- `products` - Product catalog for each shop
  - id: uuid primary key
  - shop_id: uuid references shops (required)
  - name: text (required)
  - category: text
  - sku: text
  - price: numeric (required)
  - cost_price: numeric
  - stock_quantity: integer
  - image_url: text
  - status: text (active, inactive)
  - created_at, updated_at: timestamps

- `customers` - Customer database for each shop
  - id: uuid primary key
  - shop_id: uuid references shops (required)
  - name: text (required)
  - phone: text (required)
  - address: text
  - city: text
  - district: text
  - notes: text
  - created_at, updated_at: timestamps

2. Security
- Enable RLS on both tables
- Shop-scoped policies: each seller can only see their own products/customers

3. Notes
- Products and customers are isolated per shop
- Phone is required for customers (for delivery)
*/

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  shop_id uuid NOT NULL REFERENCES shops(id) ON DELETE CASCADE,
  name text NOT NULL,
  category text,
  sku text,
  price numeric NOT NULL DEFAULT 0,
  cost_price numeric DEFAULT 0,
  stock_quantity integer DEFAULT 0,
  image_url text,
  status text DEFAULT 'active',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create customers table
CREATE TABLE IF NOT EXISTS customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  shop_id uuid NOT NULL REFERENCES shops(id) ON DELETE CASCADE,
  name text NOT NULL,
  phone text NOT NULL,
  address text,
  city text,
  district text,
  notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;

-- Product policies
DROP POLICY IF EXISTS "select_shop_products" ON products;
CREATE POLICY "select_shop_products" ON products FOR SELECT
  TO authenticated USING (EXISTS (SELECT 1 FROM shops WHERE shops.id = products.shop_id AND (shops.owner_id = auth.uid() OR EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.shop_id = shops.id))));

DROP POLICY IF EXISTS "insert_shop_products" ON products;
CREATE POLICY "insert_shop_products" ON products FOR INSERT
  TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM shops WHERE shops.id = products.shop_id AND (shops.owner_id = auth.uid() OR EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.shop_id = shops.id))));

DROP POLICY IF EXISTS "update_shop_products" ON products;
CREATE POLICY "update_shop_products" ON products FOR UPDATE
  TO authenticated USING (EXISTS (SELECT 1 FROM shops WHERE shops.id = products.shop_id AND (shops.owner_id = auth.uid() OR EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.shop_id = shops.id)))) WITH CHECK (EXISTS (SELECT 1 FROM shops WHERE shops.id = products.shop_id AND (shops.owner_id = auth.uid() OR EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.shop_id = shops.id))));

DROP POLICY IF EXISTS "delete_shop_products" ON products;
CREATE POLICY "delete_shop_products" ON products FOR DELETE
  TO authenticated USING (EXISTS (SELECT 1 FROM shops WHERE shops.id = products.shop_id AND (shops.owner_id = auth.uid() OR EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.shop_id = shops.id))));

-- Customer policies
DROP POLICY IF EXISTS "select_shop_customers" ON customers;
CREATE POLICY "select_shop_customers" ON customers FOR SELECT
  TO authenticated USING (EXISTS (SELECT 1 FROM shops WHERE shops.id = customers.shop_id AND (shops.owner_id = auth.uid() OR EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.shop_id = shops.id))));

DROP POLICY IF EXISTS "insert_shop_customers" ON customers;
CREATE POLICY "insert_shop_customers" ON customers FOR INSERT
  TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM shops WHERE shops.id = customers.shop_id AND (shops.owner_id = auth.uid() OR EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.shop_id = shops.id))));

DROP POLICY IF EXISTS "update_shop_customers" ON customers;
CREATE POLICY "update_shop_customers" ON customers FOR UPDATE
  TO authenticated USING (EXISTS (SELECT 1 FROM shops WHERE shops.id = customers.shop_id AND (shops.owner_id = auth.uid() OR EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.shop_id = shops.id)))) WITH CHECK (EXISTS (SELECT 1 FROM shops WHERE shops.id = customers.shop_id AND (shops.owner_id = auth.uid() OR EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.shop_id = shops.id))));

DROP POLICY IF EXISTS "delete_shop_customers" ON customers;
CREATE POLICY "delete_shop_customers" ON customers FOR DELETE
  TO authenticated USING (EXISTS (SELECT 1 FROM shops WHERE shops.id = customers.shop_id AND (shops.owner_id = auth.uid() OR EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.shop_id = shops.id))));

-- Indexes
CREATE INDEX IF NOT EXISTS idx_products_shop ON products(shop_id);
CREATE INDEX IF NOT EXISTS idx_customers_shop ON customers(shop_id);
CREATE INDEX IF NOT EXISTS idx_customers_phone ON customers(phone);