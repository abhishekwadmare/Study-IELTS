import { useEffect, useRef, useState } from 'react'
import { supabase } from './supabase'
import { useAuth } from './auth'
import { isDryRun } from './progress'

export type NoteStatus = 'idle' | 'loading' | 'saving' | 'saved' | 'error'

/** A note saved to the learner's account, autosaved ~1s after they stop typing. */
export function useNote(noteId: string) {
  const { profile } = useAuth()
  const userId = profile?.status === 'approved' && !isDryRun() ? profile.id : null
  const [text, setText] = useState('')
  const [status, setStatus] = useState<NoteStatus>('idle')
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const latest = useRef('')

  useEffect(() => {
    if (!userId) return
    let active = true
    setStatus('loading')
    supabase
      .from('notes')
      .select('body')
      .eq('user_id', userId)
      .eq('note_id', noteId)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!active) return
        if (data?.body) {
          setText(data.body)
          latest.current = data.body
        }
        setStatus(error ? 'error' : 'idle')
      })
    return () => {
      active = false
    }
  }, [userId, noteId])

  const save = async (body: string) => {
    if (!userId) return
    setStatus('saving')
    const { error } = await supabase.from('notes').upsert({ user_id: userId, note_id: noteId, body, updated_at: new Date().toISOString() })
    if (latest.current === body) setStatus(error ? 'error' : 'saved')
  }

  const update = (body: string) => {
    setText(body)
    latest.current = body
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => void save(body), 900)
  }

  // Flush on unmount so nothing typed is lost when leaving the lesson.
  useEffect(
    () => () => {
      if (timer.current) {
        clearTimeout(timer.current)
        void save(latest.current)
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [userId, noteId],
  )

  return { text, update, status, canSave: Boolean(userId) }
}
