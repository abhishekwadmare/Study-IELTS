import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase, supabaseConfigured } from './supabase'
import type { Module } from '../content/types'

export type Profile = {
  id: string
  email: string
  display_name: string
  status: 'pending' | 'approved' | 'rejected'
  is_admin: boolean
  /** 'both' only exists on very old accounts and is treated as Academic. */
  module_pref: 'academic' | 'general' | 'both'
  daily_goal_minutes: number
  created_at: string
  approved_at: string | null
}

type AuthState = {
  loading: boolean
  session: Session | null
  profile: Profile | null
  refreshProfile: () => Promise<void>
  updateProfile: (patch: Partial<Pick<Profile, 'display_name' | 'module_pref' | 'daily_goal_minutes'>>) => Promise<void>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthState | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(supabaseConfigured)
  const [session, setSession] = useState<Session | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)

  const loadProfile = useCallback(async (s: Session | null) => {
    if (!s) {
      setProfile(null)
      return
    }
    const { data } = await supabase.from('profiles').select('*').eq('id', s.user.id).maybeSingle()
    setProfile((data as Profile) ?? null)
  }, [])

  useEffect(() => {
    if (!supabaseConfigured) return
    let active = true
    supabase.auth.getSession().then(async ({ data }) => {
      if (!active) return
      setSession(data.session)
      await loadProfile(data.session)
      if (active) setLoading(false)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s)
      // Defer the query: Supabase recommends not awaiting inside this callback.
      setTimeout(() => loadProfile(s), 0)
    })
    return () => {
      active = false
      sub.subscription.unsubscribe()
    }
  }, [loadProfile])

  const refreshProfile = useCallback(() => loadProfile(session), [loadProfile, session])

  const updateProfile: AuthState['updateProfile'] = async (patch) => {
    if (!session) return
    const { data, error } = await supabase.from('profiles').update(patch).eq('id', session.user.id).select().single()
    if (error) throw error
    setProfile(data as Profile)
  }

  const signOut = async () => {
    await supabase.auth.signOut()
    setProfile(null)
  }

  return (
    <AuthContext.Provider value={{ loading, session, profile, refreshProfile, updateProfile, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}

/** The module this learner is preparing for. Academic unless they chose General Training. */
export function useModule(): Module {
  const { profile } = useAuth()
  // Local development preview: /dev/...?module=general
  if (import.meta.env.DEV && new URLSearchParams(window.location.search).get('module') === 'general') return 'general'
  return profile?.module_pref === 'general' ? 'general' : 'academic'
}

export const MODULE_LABEL: Record<Module, string> = { academic: 'Academic', general: 'General Training' }
