import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string

// Untyped client — we cast at the call site via our own interfaces.
// To generate full types run: npx supabase gen types typescript --project-id ltfxbhacdwdkkbtarvdb
export const supabase = createClient(url, key)
