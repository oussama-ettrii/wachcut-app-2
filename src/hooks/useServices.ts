import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Service } from '@/types/database'

export function useServices(barberId: string | undefined) {
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!barberId) return
    supabase
      .from('services')
      .select('*')
      .eq('barber_id', barberId)
      .order('price', { ascending: true })
      .then(({ data }) => {
        setServices(data ?? [])
        setLoading(false)
      })
  }, [barberId])

  return { services, loading }
}
