export type Json = string | number | boolean | null | { [key: string]: Json } | Json[]

export interface Database {
  public: {
    Tables: {
      barbers: {
        Row: Barber
        Insert: Omit<Barber, 'id' | 'created_at'>
        Update: Partial<Omit<Barber, 'id'>>
      }
      services: {
        Row: Service
        Insert: Omit<Service, 'id'>
        Update: Partial<Omit<Service, 'id'>>
      }
      time_slots: {
        Row: TimeSlot
        Insert: Omit<TimeSlot, 'id'>
        Update: Partial<Omit<TimeSlot, 'id'>>
      }
      bookings: {
        Row: Booking
        Insert: Omit<Booking, 'id' | 'created_at'>
        Update: Partial<Omit<Booking, 'id'>>
      }
      barber_leads: {
        Row: BarberLead
        Insert: Omit<BarberLead, 'id' | 'created_at'>
        Update: Partial<Omit<BarberLead, 'id'>>
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}

export interface Barber {
  id: string
  name: string
  city: string
  neighborhood: string
  phone: string
  rating: number
  review_count: number
  price_from: number
  booking_count: number
  is_active: boolean
  created_at: string
  gender?: 'male' | 'female'
  photo_url?: string | null
}

export interface Service {
  id: string
  barber_id: string
  name: string
  duration_min: number
  price: number
}

export interface TimeSlot {
  id: string
  barber_id: string
  slot_date: string
  slot_time: string
  is_booked: boolean
}

export interface Booking {
  id: string
  barber_id: string
  service_id: string
  slot_id: string
  customer_name: string
  customer_phone: string
  status: 'pending' | 'confirmed' | 'cancelled'
  created_at: string
}

export interface BarberLead {
  id: string
  name: string
  city: string
  phone: string
  instagram: string | null
  status: string
  notes: string | null
  created_at: string
}
