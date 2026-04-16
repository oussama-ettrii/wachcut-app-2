import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const AVATARS_MALE = [
  '/barber-khalid.jpg',
  '/barber-youssef.jpg',
  '/barber-amine.jpg',
  '/barber-saad.jpg',
]

export const AVATARS_FEMALE = [
  '/barber-nadia.jpg',
  '/barber-salma.jpg',
]

export function avatarFor(idxOrUrl: number | string | null | undefined, gender?: 'male' | 'female'): string {
  if (typeof idxOrUrl === 'string' && idxOrUrl.length > 0) return idxOrUrl
  const idx = typeof idxOrUrl === 'number' ? idxOrUrl : 0
  if (gender === 'female') return AVATARS_FEMALE[idx % AVATARS_FEMALE.length]
  return AVATARS_MALE[idx % AVATARS_MALE.length]
}

export function formatPhone(raw: string) {
  const digits = raw.replace(/\D/g, '')
  if (digits.startsWith('0') && digits.length === 10) {
    return '212' + digits.slice(1)
  }
  return digits
}

export function buildWaLink(phone: string, message: string) {
  return `https://wa.me/${formatPhone(phone)}?text=${encodeURIComponent(message)}`
}

const DAYS_FR = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam']
const MONTHS_FR = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin',
  'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']

export function formatDateFR(dateStr: string) {
  const d = new Date(dateStr + 'T12:00:00')
  return `${DAYS_FR[d.getDay()]} ${d.getDate()} ${MONTHS_FR[d.getMonth()]}`
}

export function upcomingDates(count = 6): string[] {
  return Array.from({ length: count }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() + i + 1)
    return d.toISOString().split('T')[0]
  })
}
