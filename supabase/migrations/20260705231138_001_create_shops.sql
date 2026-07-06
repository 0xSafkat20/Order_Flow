/*
# Create shops table

1. New Tables
- `shops` - Shop/business information for each seller
  - id: uuid primary key
  - shop_name: text (required)
  - logo_url: text
  - facebook_page: text
  - instagram_page: text
  - phone: text
  - address: text
  - subscription_status: text (trial, active, expired)
  - owner_id: uuid (added later after profiles)
  - created_at, updated_at: timestamps

2. Security
- Enable RLS on shops
*/

-- Create shops table first (without owner_id constraint)
CREATE TABLE IF NOT EXISTS shops (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  shop_name text NOT NULL,
  logo_url text,
  facebook_page text,
  instagram_page text,
  phone text,
  address text,
  subscription_status text DEFAULT 'trial',
  owner_id uuid,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE shops ENABLE ROW LEVEL SECURITY;