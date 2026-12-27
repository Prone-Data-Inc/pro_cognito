import { createHmac } from 'node:crypto'
import { createClient } from '@supabase/supabase-js'

export function env(name) {
  const value = process.env[name]
  if (!value) throw new Error(`Missing environment variable ${name}`)
  return value
}

export const db = () =>
  createClient(env('SUPABASE_URL'), env('SUPABASE_SERVICE_ROLE_KEY'), { auth: { persistSession: false } })

export const hash = (value) => createHmac('sha256', env('OTP_SECRET')).update(value).digest('hex')

/** Wraps a POST-only JSON handler so unexpected errors never leak details to the visitor. */
export const post = (handler) => async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  try {
    await handler(req, res)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Something went wrong on our side. Please try again.' })
  }
}
