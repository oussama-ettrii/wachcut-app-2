import { useState } from 'react'
import { useNavigate, useParams, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, Check } from 'lucide-react'
import { useBarber } from '@/hooks/useBarbers'
import { useServices } from '@/hooks/useServices'
import { useSlots } from '@/hooks/useSlots'
import { supabase } from '@/lib/supabase'
import { formatDateFR } from '@/lib/utils'
import type { Barber, Service } from '@/types/database'
import StepService from './steps/StepService'
import StepDateTime from './steps/StepDateTime'
import StepContact from './steps/StepContact'

const DEMO_BARBERS: Barber[] = [
  { id: 'd1', name: 'Youssef Benaali',  city: 'Casablanca', neighborhood: 'Maarif',    phone: '0600000001', rating: 4.9, review_count: 134, price_from: 80,  booking_count: 12, is_active: true, created_at: '', gender: 'male'   },
  { id: 'd2', name: 'Khalid Moussaoui', city: 'Casablanca', neighborhood: 'Bourgogne', phone: '0600000002', rating: 5.0, review_count: 98,  price_from: 90,  booking_count: 8,  is_active: true, created_at: '', gender: 'male'   },
  { id: 'd3', name: 'Amine Ouahbi',     city: 'Rabat',      neighborhood: 'Agdal',     phone: '0600000003', rating: 4.8, review_count: 76,  price_from: 70,  booking_count: 5,  is_active: true, created_at: '', gender: 'male'   },
  { id: 'd4', name: 'Saad El Idrissi',  city: 'Marrakech',  neighborhood: 'Guéliz',    phone: '0600000004', rating: 4.7, review_count: 54,  price_from: 60,  booking_count: 3,  is_active: true, created_at: '', gender: 'male'   },
  { id: 'd5', name: 'Nadia Benali',     city: 'Casablanca', neighborhood: 'Maarif',    phone: '0600000005', rating: 4.9, review_count: 89,  price_from: 120, booking_count: 18, is_active: true, created_at: '', gender: 'female' },
  { id: 'd6', name: 'Salma Tahiri',     city: 'Rabat',      neighborhood: 'Hay Riad',  phone: '0600000006', rating: 4.8, review_count: 67,  price_from: 100, booking_count: 11, is_active: true, created_at: '', gender: 'female' },
]
const DEMO_S_M: Service[] = [
  { id: 's1', barber_id: 'd1', name: 'Coupe Classique',        duration_min: 30,  price: 80  },
  { id: 's2', barber_id: 'd1', name: 'Fondu & Dégradé',        duration_min: 45,  price: 100 },
  { id: 's3', barber_id: 'd1', name: 'Taille de Barbe',         duration_min: 20,  price: 50  },
  { id: 's4', barber_id: 'd1', name: 'Barbe + Coupe Complète',  duration_min: 60,  price: 130 },
  { id: 's5', barber_id: 'd1', name: 'Soin Cuir Chevelu',       duration_min: 25,  price: 70  },
]
const DEMO_S_F: Service[] = [
  { id: 'f1', barber_id: 'f', name: 'Coupe & Brushing',        duration_min: 45,  price: 120 },
  { id: 'f2', barber_id: 'f', name: 'Coloration Complète',     duration_min: 90,  price: 280 },
  { id: 'f3', barber_id: 'f', name: 'Mèches & Balayage',       duration_min: 120, price: 350 },
  { id: 'f4', barber_id: 'f', name: 'Soin Kératine',           duration_min: 90,  price: 300 },
  { id: 'f5', barber_id: 'f', name: 'Lissage Brésilien',       duration_min: 120, price: 350 },
]

const STEPS = [
  { n: 1, label: 'Service',      desc: 'Sélectionne ta prestation' },
  { n: 2, label: 'Date & Heure', desc: 'Choisis ton créneau' },
  { n: 3, label: 'Coordonnées',  desc: 'Confirmation sur WhatsApp' },
]

/* ── Theme ── */
const T = {
  male:   { accent: '#C9A84C', accentDim: 'rgba(201,168,76,0.10)', accentBorder: 'rgba(201,168,76,0.22)', accentGlow: 'rgba(201,168,76,0.30)', accentRing: 'rgba(201,168,76,0.10)', gradFrom: '#C9A84C', gradTo: '#B8962C', headerBg: 'linear-gradient(135deg,#1a1205,#0d0d0d)' },
  female: { accent: '#E87FA0', accentDim: 'rgba(232,127,160,0.10)', accentBorder: 'rgba(232,127,160,0.22)', accentGlow: 'rgba(232,127,160,0.30)', accentRing: 'rgba(232,127,160,0.10)', gradFrom: '#E87FA0', gradTo: '#C9607E', headerBg: 'linear-gradient(135deg,#1a0810,#0d0d0d)' },
}

type Dir = 1 | -1
const variants = {
  enter:  (d: Dir) => ({ x: d > 0 ? '100%' : '-28%', opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit:   (d: Dir) => ({ x: d > 0 ? '-28%' : '100%', opacity: 0 }),
}

export default function Booking() {
  const { id } = useParams<{ id: string }>()
  const loc     = useLocation()
  const nav     = useNavigate()

  const { barber: live }       = useBarber(id ?? '')
  const { services: liveSvcs } = useServices(id)
  const { slots }              = useSlots(id)

  const barber   = live ?? DEMO_BARBERS.find(b => b.id === id) ?? DEMO_BARBERS[0]
  const isFemale = barber.gender === 'female'
  const theme    = isFemale ? T.female : T.male
  const services = liveSvcs.length > 0 ? liveSvcs : (isFemale ? DEMO_S_F : DEMO_S_M)

  const [step, setStep]   = useState(1)
  const [dir, setDir]     = useState<Dir>(1)
  const [svcId, setSvc]   = useState<string | null>((loc.state as { serviceId?: string })?.serviceId ?? null)
  const [date, setDate]   = useState<string | null>(null)
  const [slotId, setSlot] = useState<string | null>(null)
  const [time, setTime]   = useState<string | null>(null)
  const [name, setName]   = useState('')
  const [phone, setPhone] = useState('')
  const [busy, setBusy]   = useState(false)

  const ok = () => {
    if (step === 1) return svcId !== null
    if (step === 2) return date !== null && slotId !== null
    if (step === 3) return /^[a-zA-Z\u00C0-\u024F\s]{2,}$/.test(name.trim()) && phone.replace(/\D/g,'').length >= 9
    return false
  }

  const go = (delta: Dir) => { setDir(delta); setStep(s => s + delta) }

  const submit = async () => {
    setBusy(true)
    const svc = services.find(s => s.id === svcId)!
    const msg = `Salam ${barber.name}\nRéservation via WachCut\n\nService : ${svc.name}\nDate : ${formatDateFR(date!)} à ${time}\nNom : ${name}\n\nMerci`
    let errMsg: string | null = null

    if (slotId && !slotId.startsWith('d') && !slotId.includes('-') && barber.id.length > 3) {
      const { error } = await supabase.from('bookings').insert({
        barber_id: barber.id, service_id: svcId!, slot_id: slotId,
        customer_name: name.trim(), customer_phone: phone, status: 'pending',
      })
      if (!error) await supabase.from('time_slots').update({ is_booked: true }).eq('id', slotId)
      errMsg = error?.message ?? null
    }

    nav('/confirm', { state: { barberName: barber.name, barberPhone: barber.phone, service: svc.name, date, time, price: svc.price, waMessage: msg, error: errMsg } })
  }

  return (
    <motion.div
      animate={{ background: isFemale ? '#0d0809' : '#080808' }}
      transition={{ duration: 0.5 }}
      style={{ minHeight: '100vh', display: 'flex', justifyContent: 'center' }}
    >
      <div style={{ width: '100%', maxWidth: 430, display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>

        {/* ── HEADER ── */}
        <motion.div
          animate={{ background: theme.headerBg }}
          transition={{ duration: 0.5 }}
          style={{ padding: '52px 20px 16px', display: 'flex', alignItems: 'center', gap: 14, borderBottom: '1px solid rgba(255,255,255,0.06)' }}
        >
          <motion.button whileTap={{ scale: 0.88 }} onClick={() => step > 1 ? go(-1) : nav(-1)}
            style={{ width: 40, height: 40, borderRadius: 14, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}>
            <ChevronLeft size={20} color="#F5F0E8" />
          </motion.button>
          <div>
            <div style={{ fontFamily: '"Playfair Display",serif', fontSize: 18, fontWeight: 800, color: '#F5F0E8', letterSpacing: '-0.02em' }}>Réservation</div>
            <div style={{ fontSize: 12, color: 'rgba(245,240,232,0.4)', marginTop: 1 }}>avec {barber.name}</div>
          </div>
        </motion.div>

        {/* ── STEPPER ── */}
        <div style={{ padding: '20px 24px 16px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {STEPS.map((st, i) => (
              <div key={st.n} style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
                  <motion.div
                    animate={{
                      background: step > st.n
                        ? `linear-gradient(135deg,${theme.gradFrom},${theme.gradTo})`
                        : step === st.n ? theme.accentDim : 'rgba(255,255,255,0.04)',
                      borderColor: step > st.n ? 'transparent' : step === st.n ? theme.accent : 'rgba(255,255,255,0.08)',
                      boxShadow: step === st.n ? `0 0 0 4px ${theme.accentRing}` : '0 0 0 0px transparent',
                    }}
                    transition={{ duration: 0.3 }}
                    style={{ width: 38, height: 38, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1.5px solid' }}
                  >
                    {step > st.n
                      ? <Check size={14} color="#0A0A0A" strokeWidth={3} />
                      : <span style={{ fontSize: 13, fontWeight: 700, color: step === st.n ? theme.accent : 'rgba(245,240,232,0.2)', fontFamily: '"DM Sans",sans-serif' }}>{st.n}</span>
                    }
                  </motion.div>
                  <motion.span
                    animate={{ color: step === st.n ? theme.accent : step > st.n ? theme.accentBorder : 'rgba(245,240,232,0.2)' }}
                    transition={{ duration: 0.3 }}
                    style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' as const }}
                  >
                    {st.label}
                  </motion.span>
                </div>
                {i < STEPS.length - 1 && (
                  <motion.div
                    animate={{ background: step > st.n ? `linear-gradient(90deg,${theme.accent},${theme.accentBorder})` : 'rgba(255,255,255,0.06)' }}
                    transition={{ duration: 0.4 }}
                    style={{ width: 38, height: 1.5, margin: '0 6px', marginBottom: 18 }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ── STEP TITLE ── */}
        <div style={{ padding: '20px 22px 10px' }}>
          <motion.h2
            key={step}
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            style={{ fontFamily: '"Playfair Display",serif', fontSize: 22, fontWeight: 800, color: '#F5F0E8', margin: 0, letterSpacing: '-0.02em' }}
          >
            {STEPS[step - 1].label}
          </motion.h2>
          <motion.p key={`d${step}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.08 }}
            style={{ fontSize: 13, color: 'rgba(245,240,232,0.4)', margin: '5px 0 0' }}>
            {STEPS[step - 1].desc}
          </motion.p>
        </div>

        {/* ── ANIMATED SLIDES ── */}
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
          <AnimatePresence custom={dir} mode="wait">
            <motion.div
              key={step}
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '10px 22px 150px' }}
            >
              {step === 1 && <StepService services={services} selectedId={svcId} onSelect={setSvc} accent={theme.accent} />}
              {step === 2 && <StepDateTime slots={slots} selectedDate={date} selectedTime={time} onDate={setDate} onTime={(sid, t) => { setSlot(sid); setTime(t) }} accent={theme.accent} />}
              {step === 3 && <StepContact name={name} phone={phone} onChange={(f, v) => f === 'name' ? setName(v) : setPhone(v)} accent={theme.accent} />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── PRICE BAR ── */}
        {step === 1 && svcId && (() => {
          const svc = services.find(s => s.id === svcId)
          return svc ? (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              style={{ margin: '0 22px 0', padding: '12px 18px', borderRadius: 16, background: theme.accentDim, border: `1px solid ${theme.accentBorder}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 13, color: 'rgba(245,240,232,0.55)', fontWeight: 500 }}>{svc.name} · {svc.duration_min} min</span>
              <span style={{ fontSize: 16, fontWeight: 800, color: theme.accent, fontFamily: '"Playfair Display",serif' }}>{svc.price} MAD</span>
            </motion.div>
          ) : null
        })()}

        {/* ── NAV BAR ── */}
        <motion.div
          animate={{ background: isFemale ? 'linear-gradient(to top, rgba(13,8,9,1) 65%, transparent)' : 'linear-gradient(to top, rgba(8,8,8,1) 65%, transparent)' }}
          transition={{ duration: 0.5 }}
          style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 430, padding: '14px 22px 34px', display: 'flex', gap: 10, zIndex: 50 }}
        >
          {step > 1 && (
            <motion.button whileTap={{ scale: 0.94 }} onClick={() => go(-1)}
              style={{ width: 56, height: 56, borderRadius: 18, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}>
              <ChevronLeft size={22} color="rgba(245,240,232,0.5)" />
            </motion.button>
          )}
          <motion.button
            whileTap={ok() ? { scale: 0.97 } : {}}
            disabled={!ok() || busy}
            onClick={() => step < 3 ? go(1) : submit()}
            style={{
              flex: 1, height: 56, borderRadius: 18,
              fontFamily: '"DM Sans",sans-serif', fontWeight: 700, fontSize: 15, letterSpacing: '-0.01em',
              color: '#0A0A0A', border: 'none', cursor: ok() ? 'pointer' : 'not-allowed',
              background: ok() ? `linear-gradient(135deg,${theme.gradFrom} 0%,${theme.gradTo} 100%)` : 'rgba(255,255,255,0.05)',
              boxShadow: ok() ? `0 6px 28px ${theme.accentGlow}, inset 0 1px 0 rgba(255,255,255,0.2)` : 'none',
              opacity: ok() ? 1 : 0.5,
              transition: 'all .25s',
            }}
          >
            {busy ? 'Envoi…' : step === 3 ? 'Confirmer la réservation' : 'Continuer'}
          </motion.button>
        </motion.div>

      </div>
    </motion.div>
  )
}
