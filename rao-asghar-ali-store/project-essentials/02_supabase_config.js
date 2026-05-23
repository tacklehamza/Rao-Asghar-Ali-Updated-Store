/**
 * FILE 2: src/config/supabase.js — Supabase Client Configuration
 * ===============================================================
 * Initializes the Supabase client using environment variables.
 * This single instance is imported by all services throughout the app.
 *
 * Environment Variables Required (.env file):
 *   VITE_SUPABASE_URL      = https://crpiovpfcqvdgheyhhze.supabase.co
 *   VITE_SUPABASE_ANON_KEY = eyJhbGci... (JWT anon key)
 *
 * Supabase provides:
 *   - PostgreSQL database (products, orders, order_items tables)
 *   - Storage bucket (product-images)
 *   - Authentication (configured, optional)
 *   - Auto-generated REST API
 */

import { createClient } from '@supabase/supabase-js';

const supabaseUrl     = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
