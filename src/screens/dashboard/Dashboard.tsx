import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LogOut, CheckCircle2, XCircle, Scissors, Clock, BarChart3, Phone, CalendarDays, User, Plus } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { useDashboardAuth } from './useDashboardAuth'
import type { Booking, Service, TimeSlot } from '@/types/database'

interface BookingWithService extends Booking {
  service?: Service
  slot?: TimeSlot
}

type Tab = 'upcoming' | 'all' | 'availability'

const TIMES = Array.from({ length: 24 }, (_, i) => {
  const h = Math.floor(i / 2) + 8
  const m = i % 2 === 0 ? '00' : '30'
  return `${String(h).padStart(2,'0')}:${m}`
}).filter(t => t <= '19:30')

function nextDays(n: number) {
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() + i)
    return d.toISOString().slice(0, 10)
  })
}

const fmtDate = (iso: string) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' })

export default function Dashboard() {
  const { barber, logout } = useDashboardAuth()
  const navigate = useNavigate()

  const [bookings, setBookings]   = useState<BookingWithService[]>([])
  const [slots, setSlots]         = useState<TimeSlot[]>([])
  const [loadingBk, setLoadingBk] = useState(true)
  const [loadingSl, setLoadingSl] = useState(true)
  const [tab, setTab]             = useState<Tab>('upcoming')
  const [toggling, setToggling]   = useState<string | null>(null)

  const days = nextDays(7)

  /* ── fetch bookings ── */
  useEffect(() => {
    if (!barber) return
    supabase
      .from('bookings').select('*').eq('barber_id', barber.id).order('created_at', { ascending: false })
      .then(async ({ data }) => {
        const bks = data ?? []
        const svcIds  = [...new Set(bks.map(b => b.service_id))]
        const slotIds = [...new Set(bks.map(b => b.slot_id).filter(Boolean))]
        const [{ data: svcs }, { data: sl }] = await Promise.all([
          supabase.from('services').select('*').in('id', svcIds),
          slotIds.length ? supabase.from('time_slots').select('*').in('id', slotIds) : Promise.resolve({ data: [] }),
        ])
        const svcMap  = Object.fromEntries((svcs ?? []).map(s => [s.id, s]))
        const slotMap = Object.fromEntries((sl   ?? []).map(s => [s.id, s]))
        setBookings(bks.map(b => ({ ...b, service: svcMap[b.service_id], slot: slotMap[b.slot_id] })))
        setLoadingBk(false)
      })
  }, [barber])

  /* ── fetch availability slots ── */
  useEffect(() => {
    if (!barber) return
    supabase.from('time_slots').select('*')
      .eq('barber_id', barber.id)
      .in('slot_date', days)
      .order('slot_date').order('slot_time')
      .then(({ data }) => { setSlots(data ?? []); setLoadingSl(false) })
  }, [barber])

  /* ── update booking status ── */
  const updateStatus = async (id: string, status: Booking['status']) => {
    await supabase.from('bookings').update({ status }).eq('id', id)
    setBookings(bs => bs.map(b => b.id === id ? { ...b, status } : b))
  }

  /* ── toggle slot availability ── */
  const toggleSlot = async (slot: TimeSlot) => {
    if (slot.is_booked) return // booked by client — can't free it here
    setToggling(slot.id)
    // Use a custom flag: we'll repurpose is_booked=true as "blocked by barber" for available toggle
    // Better: add a separate column. For now we use a workaround: delete = available, exists = open
    // Actually simplest: we add slot if not exists, remove if exists
    setSlots(prev => prev.filter(s => s.id !== slot.id))
    await supabase.from('time_slots').delete().eq('id', slot.id)
    setToggling(null)
  }

  /* ── add a slot ── */
  const addSlot = async (date: string, time: string) => {
    const already = slots.find(s => s.slot_date === date && s.slot_time === time)
    if (already) return
    setToggling(`${date}-${time}`)
    const { data, error } = await supabase.from('time_slots').insert({
      barber_id: barber!.id, slot_date: date, slot_time: time, is_booked: false
    }).select().single()
    if (data) setSlots(prev => [...prev, data])
    if (error) console.error('addSlot error:', error.message)
    setToggling(null)
  }

  /* ── logout ── */
  const handleLogout = () => {
    logout()
    navigate('/dashboard/login', { replace: true })
  }

  const displayed = tab === 'upcoming'
    ? bookings.filter(b => b.status === 'pending')
    : bookings

  const stats = {
    pending:   bookings.filter(b => b.status === 'pending').length,
    confirmed: bookings.filter(b => b.status === 'confirmed').length,
    total:     bookings.length,
  }

  const TABS: { id: Tab; label: string }[] = [
    { id: 'upcoming',     label: 'En attente' },
    { id: 'all',          label: 'Toutes' },
    { id: 'availability', label: 'Disponibilités' },
  ]

  return (
    <div style={{ background: '#080808', minHeight: '100vh', fontFamily: '"DM Sans",sans-serif' }}>
      <div style={{ maxWidth: 640, margin: '0 auto' }}>

        {/* ── HEADER ── */}
        <div style={{ position: 'relative', overflow: 'hidden', padding: '52px 20px 24px', background: 'linear-gradient(150deg,#1a1408 0%,#111008 50%,#0d0d0d 100%)', borderBottom: '1px solid rgba(201,168,76,0.12)' }}>
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'var(--zellige)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', top: -80, right: -40, width: 300, height: 300, background: 'radial-gradient(circle,rgba(201,168,76,0.09) 0%,transparent 65%)', pointerEvents: 'none' }} />

          <div style={{ position: 'relative', zIndex: 10, display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
            <div>
              <div style={{ fontFamily: '"Playfair Display",serif', fontSize: 24, fontWeight: 800, color: '#F5F0E8', letterSpacing: '-0.02em' }}>
                Wach<span style={{ color: '#C9A84C' }}>Cut</span>
              </div>
              <div style={{ fontSize: 12, color: 'rgba(245,240,232,0.4)', marginTop: 3 }}>
                Bonjour, <span style={{ color: '#F5F0E8', fontWeight: 600 }}>{barber?.name}</span>
              </div>
            </div>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={handleLogout}
              style={{ width: 40, height: 40, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', background: 'rgba(224,82,82,0.08)', border: '1px solid rgba(224,82,82,0.2)' }}>
              <LogOut size={16} color="#E05252" />
            </motion.button>
          </div>

          <div style={{ position: 'relative', zIndex: 10, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
            {[
              { Icon: Clock,        label: 'En attente',  val: stats.pending,   color: '#C9A84C' },
              { Icon: CheckCircle2, label: 'Confirmées',  val: stats.confirmed, color: '#25D366' },
              { Icon: BarChart3,    label: 'Total',        val: stats.total,     color: 'rgba(245,240,232,0.6)' },
            ].map(({ Icon, label, val, color }) => (
              <div key={label} style={{ borderRadius: 18, padding: '14px 12px', textAlign: 'center', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
                <Icon size={16} color={color} style={{ margin: '0 auto 6px' }} />
                <div style={{ fontFamily: '"Playfair Display",serif', fontWeight: 700, fontSize: 22, color, textShadow: `0 0 20px ${color}44` }}>{val}</div>
                <div style={{ fontSize: 10, color: 'rgba(245,240,232,0.3)', marginTop: 3, letterSpacing: '0.06em' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── TABS ── */}
        <div style={{ display: 'flex', gap: 8, padding: '16px 20px 8px', overflowX: 'auto' }}>
          {TABS.map(t => (
            <motion.button key={t.id} whileTap={{ scale: 0.95 }} onClick={() => setTab(t.id)}
              style={{ padding: '9px 16px', borderRadius: 14, fontSize: 13, fontWeight: 600, fontFamily: '"DM Sans",sans-serif', cursor: 'pointer', transition: 'all .22s', flexShrink: 0,
                background: tab === t.id ? 'rgba(201,168,76,0.10)' : 'rgba(255,255,255,0.03)',
                color: tab === t.id ? '#C9A84C' : 'rgba(245,240,232,0.4)',
                border: `1px solid ${tab === t.id ? 'rgba(201,168,76,0.22)' : 'rgba(255,255,255,0.06)'}` }}>
              {t.label}
            </motion.button>
          ))}
        </div>

        {/* ── CONTENT ── */}
        <div style={{ padding: '8px 20px 60px' }}>

          {/* AVAILABILITY TAB */}
          {tab === 'availability' && (
            <div>
              <p style={{ fontSize: 12, color: 'rgba(245,240,232,0.35)', marginBottom: 16, lineHeight: 1.6 }}>
                Cliquez sur un créneau pour l'<b style={{ color: '#25D366' }}>ouvrir</b> ou le <b style={{ color: '#E05252' }}>supprimer</b>. Les créneaux réservés par des clients ne peuvent pas être modifiés.
              </p>

              {loadingSl ? (
                [1,2,3].map(i => <div key={i} style={{ height: 80, borderRadius: 16, background: 'rgba(255,255,255,0.03)', marginBottom: 12, animation: 'pulse 1.5s ease-in-out infinite' }} />)
              ) : days.map(date => {
                const daySlots = slots.filter(s => s.slot_date === date)
                // All times to show = TIMES grid + any DB slot times not already in grid
                const extraTimes = daySlots
                  .map(s => s.slot_time.slice(0,5))
                  .filter(t => !TIMES.includes(t))
                const allTimes = [...TIMES, ...extraTimes].sort()

                return (
                  <div key={date} style={{ marginBottom: 24 }}>
                    <p style={{ fontSize: 12, fontWeight: 700, color: 'rgba(245,240,232,0.45)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10 }}>
                      {fmtDate(date)}
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {allTimes.map(time => {
                        const existing = daySlots.find(s => s.slot_time.slice(0,5) === time)
                        const isBooked  = existing?.is_booked === true
                        const isOpen    = existing && !isBooked
                        const busy      = toggling === (existing?.id ?? `${date}-${time}`)

                        return (
                          <motion.button
                            key={time}
                            whileTap={!isBooked ? { scale: 0.93 } : {}}
                            disabled={isBooked || busy}
                            onClick={() => existing ? toggleSlot(existing) : addSlot(date, time)}
                            style={{
                              padding: '8px 14px', borderRadius: 10, fontSize: 12, fontWeight: 600,
                              fontFamily: '"DM Sans",sans-serif', cursor: isBooked ? 'not-allowed' : 'pointer',
                              transition: 'all .18s', opacity: busy ? 0.5 : 1,
                              background: isBooked
                                ? 'rgba(224,82,82,0.10)'
                                : isOpen
                                ? 'rgba(37,211,102,0.10)'
                                : 'rgba(255,255,255,0.03)',
                              border: isBooked
                                ? '1px solid rgba(224,82,82,0.3)'
                                : isOpen
                                ? '1px solid rgba(37,211,102,0.3)'
                                : '1px dashed rgba(255,255,255,0.1)',
                              color: isBooked
                                ? '#E05252'
                                : isOpen
                                ? '#25D366'
                                : 'rgba(245,240,232,0.3)',
                              display: 'flex', alignItems: 'center', gap: 5,
                            }}>
                            {isBooked
                              ? <><XCircle size={11} />{time} — réservé</>
                              : isOpen
                              ? <><CheckCircle2 size={11} />{time}</>
                              : <><Plus size={11} />{time}</>
                            }
                          </motion.button>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {/* BOOKINGS TABS */}
          {tab !== 'availability' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {loadingBk ? (
                [1, 2, 3].map(i => (
                  <div key={i} style={{ height: 96, borderRadius: 20, background: 'rgba(255,255,255,0.03)', animation: 'pulse 1.5s ease-in-out infinite' }} />
                ))
              ) : displayed.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '64px 0', color: 'rgba(245,240,232,0.3)' }}>
                  <Scissors size={40} style={{ margin: '0 auto 12px', opacity: 0.2 }} />
                  <p style={{ fontSize: 14 }}>Aucune réservation{tab === 'upcoming' ? ' en attente' : ''}</p>
                </div>
              ) : displayed.map((bk, i) => (
                <motion.div key={bk.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                  style={{ borderRadius: 20, overflow: 'hidden', background: '#111', border: '1px solid rgba(255,255,255,0.07)' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, padding: '16px' }}>
                    <div style={{ width: 44, height: 44, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.15)' }}>
                      <Scissors size={18} color="#C9A84C" strokeWidth={1.5} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 4 }}>
                        <span style={{ fontWeight: 600, fontSize: 14, color: '#F5F0E8', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{bk.customer_name}</span>
                        <span style={{
                          fontSize: 10, fontWeight: 700, padding: '3px 9px', borderRadius: 8, flexShrink: 0, letterSpacing: '0.06em',
                          ...(bk.status === 'pending'
                            ? { background: 'rgba(201,168,76,0.1)', color: '#C9A84C', border: '1px solid rgba(201,168,76,0.2)' }
                            : bk.status === 'confirmed'
                            ? { background: 'rgba(37,211,102,0.1)', color: '#25D366', border: '1px solid rgba(37,211,102,0.2)' }
                            : { background: 'rgba(224,82,82,0.1)', color: '#E05252', border: '1px solid rgba(224,82,82,0.2)' })
                        }}>
                          {bk.status === 'pending' ? 'EN ATTENTE' : bk.status === 'confirmed' ? 'CONFIRMÉ' : 'ANNULÉ'}
                        </span>
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 14px', fontSize: 12, color: 'rgba(245,240,232,0.4)' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                          <Scissors size={11} />{bk.service?.name ?? '—'}
                        </span>
                        {bk.slot && (
                          <span style={{ display: 'flex', alignItems: 'center', gap: 5, color: '#C9A84C', fontWeight: 600 }}>
                            <CalendarDays size={11} />
                            {new Date(bk.slot.slot_date + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })} à {bk.slot.slot_time.slice(0,5)}
                          </span>
                        )}
                        <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                          <Phone size={11} />{bk.customer_phone}
                        </span>
                        {bk.service && (
                          <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                            <User size={11} />{bk.service.price} MAD
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {bk.status === 'pending' && (
                    <div style={{ display: 'flex', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                      <motion.button whileTap={{ scale: 0.97 }} onClick={() => updateStatus(bk.id, 'confirmed')}
                        style={{ flex: 1, padding: '13px 0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, fontSize: 13, fontWeight: 600, color: '#25D366', background: 'none', border: 'none', cursor: 'pointer', fontFamily: '"DM Sans",sans-serif' }}>
                        <CheckCircle2 size={16} strokeWidth={2} /> Confirmer
                      </motion.button>
                      <div style={{ width: 1, background: 'rgba(255,255,255,0.06)' }} />
                      <motion.button whileTap={{ scale: 0.97 }} onClick={() => updateStatus(bk.id, 'cancelled')}
                        style={{ flex: 1, padding: '13px 0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, fontSize: 13, fontWeight: 600, color: '#E05252', background: 'none', border: 'none', cursor: 'pointer', fontFamily: '"DM Sans",sans-serif' }}>
                        <XCircle size={16} strokeWidth={2} /> Refuser
                      </motion.button>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  )
}
