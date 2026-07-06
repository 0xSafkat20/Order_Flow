/*
# Create profiles table and add shop constraint

1. New Tables
- `profiles` - User profile information linked to Supabase Auth
  - id: uuid primary key references auth.users
  - full_name: text
  - phone: text
  - role: text (super_admin, seller_admin, staff)
  - shop_id: uuid references shops
  - created_at, updated_at: timestamps

2. Security
- Enable RLS on profiles
- Owner-scoped policies

3. Notes
- Every authenticated user has a profile
- super_admin can access all shops
- seller_admin owns one shop
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text,
  phone text,
  role text NOT NULL DEFAULT 'seller_admin',
  shop_id uuid REFERENCES shops(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Add foreign key constraint to shops table
ALTER TABLE shops ADD CONSTRAINT shops_owner_fkey FOREIGN KEY (owner_id) REFERENCES profiles(id) ON DELETE SET NULL;

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Profile policies
DROP POLICY IF EXISTS "select_own_profile" ON profiles;
CREATE POLICY "select_own_profile" ON profiles FOR SELECT
  TO authenticated USING (auth.uid() = id);

DROP POLICY IF EXISTS "update_own_profile" ON profiles;
CREATE POLICY "update_own_profile" ON profiles FOR UPDATE
  TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "insert_own_profile" ON profiles;
CREATE POLICY "insert_own_profile" ON profiles FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = id);

-- Shop policies
DROP POLICY IF EXISTS "select_own_shop" ON shops;
CREATE POLICY "select_own_shop" ON shops FOR SELECT
  TO authenticated USING (owner_id = auth.uid() OR EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.shop_id = shops.id));

DROP POLICY IF EXISTS "insert_own_shop" ON shops;
CREATE POLICY "insert_own_shop" ON shops FOR INSERT
  TO authenticated WITH CHECK (owner_id = auth.uid());

DROP POLICY IF EXISTS "update_own_shop" ON shops;
CREATE POLICY "update_own_shop" ON shops FOR UPDATE
  TO authenticated USING (owner_id = auth.uid()) WITH CHECK (owner_id = auth.uid());

CREATE INDEX IF NOT EXISTS idx_shops_owner ON shops(owner_id);
CREATE INDEX IF NOT EXISTS idx_profiles_shop ON profiles(shop_id);