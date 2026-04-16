import { useState } from 'react'
import type { Barber } from '@/types/database'

const STORAGE_KEY = 'wachcut_barber'

export function useDashboardAuth() {
  const [barber, setBarber] = useState<Barber | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? (JSON.parse(raw) as Barber) : null
    } catch {
      return null
    }
  })

  const login = (b: Barber) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(b))
    setBarber(b)
  }

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY)
    setBarber(null)
  }

  return { barber, login, logout }
}
