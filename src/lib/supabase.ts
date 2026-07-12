import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const supabaseFallback = {
  auth: {
    onAuthStateChange: (_callback: (event: string) => void) => ({
      data: { subscription: { unsubscribe: () => {} } },
    }),
    getSession: async () => ({ data: { session: null } }),
  },
} as const;

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : (supabaseFallback as any);

export type Profile = {
  id: string;
  full_name: string | null;
  phone: string | null;
  role: 'super_admin' | 'seller_admin' | 'staff';
  shop_id: string | null;
  created_at: string;
  updated_at: string;
};

export type Shop = {
  id: string;
  owner_id: string | null;
  shop_name: string;
  logo_url: string | null;
  facebook_page: string | null;
  instagram_page: string | null;
  phone: string | null;
  address: string | null;
  subscription_status: string;
  created_at: string;
  updated_at: string;
};

export type Product = {
  id: string;
  shop_id: string;
  name: string;
  category: string | null;
  sku: string | null;
  price: number;
  cost_price: number | null;
  stock_quantity: number;
  image_url: string | null;
  status: string;
  created_at: string;
  updated_at: string;
};

export type Customer = {
  id: string;
  shop_id: string;
  name: string;
  phone: string;
  address: string | null;
  city: string | null;
  district: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
};

export type OrderItem = {
  id: string;
  order_id: string;
  product_id: string | null;
  product_name_snapshot: string;
  quantity: number;
  unit_price: number;
  subtotal: number;
  created_at: string;
};

export type Order = {
  id: string;
  shop_id: string;
  customer_id: string | null;
  order_number: string;
  subtotal: number;
  delivery_charge: number;
  discount: number;
  total_amount: number;
  payment_status: string;
  order_status: string;
  courier_name: string | null;
  tracking_code: string | null;
  customer_note: string | null;
  internal_note: string | null;
  created_at: string;
  updated_at: string;
  customer?: Customer;
  order_items?: OrderItem[];
};
