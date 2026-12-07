/// <reference types="vite/client" />
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables')
}

export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        lock: async <R>(_name: string, _acquireTimeout: number, fn: () => Promise<R>): Promise<R> => fn()
      }
    })
  : null as unknown as ReturnType<typeof createClient>

export type Transaction = {
  id: string
  local_id: string | null
  merchant_id: string | null
  reference_no: string
  amount: number
  status: 'pending' | 'completed' | 'failed' | 'cancelled'
  sms_content: string | null
  qr_payload: string | null
  created_at: string
  completed_at: string | null
  synced_at: string | null
  tag: string | null
}

export type Merchant = {
  id: string
  user_id: string | null
  merchant_id: string
  bank_code: string
  terminal_id: string
  merchant_name: string
  merchant_city: string
  mcc: string
  country_code: string
  currency_code: string
  details_locked: boolean
  created_at: string
  updated_at: string
  payment_status: string | null
  last_payment_date: string | null
  payment_due_time: string | null
  consecutive_missed_days: number | null
}

export type HelpdeskTicket = {
  id: string
  merchant_id: string
  transaction_id: string | null
  ticket_type: string
  reason: string
  status: string
  created_at: string
  updated_at: string
}
