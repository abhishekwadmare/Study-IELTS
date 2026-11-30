import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const supabaseConfigured = Boolean(url && key)

// The anon/publishable key is safe in browser code: row-level security in
// supabase/migrations/0001_init.sql decides what each user can read or write.
export const supabase = createClient(url ?? 'https://placeholder.supabase.co', key ?? 'placeholder', {
  auth: { flowType: 'pkce', persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
})

export const appUrl = (path = '') => `${window.location.origin}${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

const signed = new Map<string, { url: string; expires: number }>()

/** Short-lived URL for a file in the private `media` bucket (e.g. "audio/track-02.mp3"). */
export async function mediaUrl(path: string): Promise<string> {
  const hit = signed.get(path)
  if (hit && hit.expires > Date.now() + 60_000) return hit.url
  const { data, error } = await supabase.storage.from('media').createSignedUrl(path, 60 * 60 * 4)
  if (error || !data) throw error ?? new Error('Could not load media')
  signed.set(path, { url: data.signedUrl, expires: Date.now() + 60 * 60 * 4 * 1000 })
  return data.signedUrl
}
