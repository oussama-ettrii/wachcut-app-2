import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Barber } from '@/types/database'

export function useBarbers() {
  const [barbers, setBarbers] = useState<Barber[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    supabase
      .from('barbers')
      .select('*')
      .eq('is_active', true)
      .order('rating', { ascending: false })
      .then(({ data, error }) => {
        if (error) setError(error.message)
        else setBarbers(data ?? [])
        setLoading(false)
      })
  }, [])

  return { barbers, loading, error }
}

export function useBarber(id: string) {
  const [barber, setBarber] = useState<Barber | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return
    supabase
      .from('barbers')
      .select('*')
      .eq('id', id)
      .single()
      .then(({ data }) => {
        setBarber(data)
        setLoading(false)
      })
  }, [id])

  return { barber, loading }
}
