import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { TimeSlot } from '@/types/database'
import { upcomingDates } from '@/lib/utils'

export function useSlots(barberId: string | undefined) {
  const [slots, setSlots] = useState<TimeSlot[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!barberId) return
    const dates = upcomingDates(7)
    supabase
      .from('time_slots')
      .select('*')
      .eq('barber_id', barberId)
      .gte('slot_date', dates[0])
      .lte('slot_date', dates[dates.length - 1])
      .order('slot_date', { ascending: true })
      .order('slot_time', { ascending: true })
      .then(({ data }) => {
        setSlots(data ?? [])
        setLoading(false)
      })
  }, [barberId])

  const slotsForDate = (date: string) =>
    slots.filter((s) => s.slot_date === date)

  return { slots, slotsForDate, loading }
}
