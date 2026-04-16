import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CalendarDays, Clock } from 'lucide-react'
import type { TimeSlot } from '@/types/database'
import { upcomingDates } from '@/lib/utils'

interface Props {
  slots:        TimeSlot[]
  selectedDate: string | null
  selectedTime: string | null
  onDate:       (d: string) => void
  onTime:       (slotId: string, time: string) => void
  accent?:      string
}

const DAYS_FR   = ['Dim','Lun','Mar','Mer','Jeu','Ven','Sam']
const MONTHS_FR = ['jan','fév','mar','avr','mai','jun','jul','aoû','sep','oct','nov','déc']

const buildDemo = (dates: string[]): TimeSlot[] =>
  dates.flatMap(d =>
    ['09:00','10:00','11:00','12:00','14:00','15:00','16:00','17:00','18:00'].map(t => ({
      id: `${d}-${t}`, barber_id: 'demo', slot_date: d, slot_time: t, is_booked: false,
    }))
  )

export default function StepDateTime({ slots, selectedDate, selectedTime, onDate, onTime, accent = '#C9A84C' }: Props) {
  const [panel, setPanel] = useState<'date'|'time'>('date')

  const isFemale     = accent !== '#C9A84C'
  const accentDim    = isFemale ? 'rgba(232,127,160,0.10)' : 'rgba(201,168,76,0.10)'
  const accentBorder = isFemale ? 'rgba(232,127,160,0.22)' : 'rgba(201,168,76,0.22)'
  const accentSelBg  = isFemale ? 'linear-gradient(135deg,#E87FA0,#C9607E)' : 'linear-gradient(135deg,#C9A84C,#9B7D2E)'
  const accentGlow   = isFemale ? '0 4px 16px rgba(232,127,160,0.35)' : '0 4px 16px rgba(201,168,76,0.35)'
  const accentSlotSel= isFemale ? 'rgba(232,127,160,0.12)' : 'rgba(201,168,76,0.12)'
  const accentSlotBrd= isFemale ? 'rgba(232,127,160,0.6)'  : 'rgba(201,168,76,0.6)'
  const accentSlotGlw= isFemale ? '0 0 16px rgba(232,127,160,0.18)' : '0 0 16px rgba(201,168,76,0.18)'
  const dotColor     = accent
  const tabActive    = isFemale ? 'rgba(232,127,160,0.22)' : 'rgba(201,168,76,0.22)'

  const dates     = upcomingDates(7)
  const all       = slots.length > 0 ? slots : buildDemo(dates)
  const byDate    = (d: string) => all.filter(s => s.slot_date === d)
  const freeCount = (d: string) => byDate(d).filter(s => !s.is_booked).length

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

      {/* Tab switcher */}
      <div style={{ display: 'flex', gap: 6, padding: 4, borderRadius: 16, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
        {([
          { id: 'date' as const, label: 'Date', Icon: CalendarDays },
          { id: 'time' as const, label: 'Heure', Icon: Clock },
        ]).map(({ id, label, Icon }) => (
          <button key={id} onClick={() => setPanel(id)}
            style={{
              flex: 1, padding: '10px 0', borderRadius: 12, fontSize: 13, fontWeight: 600,
              fontFamily: '"DM Sans",sans-serif', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
              transition: 'all .22s',
              background: panel === id ? accentDim : 'transparent',
              color: panel === id ? accent : 'rgba(245,240,232,0.40)',
              border: `1px solid ${panel === id ? tabActive : 'transparent'}`,
              boxShadow: panel === id ? `0 0 12px ${accentDim}` : 'none',
            }}
          >
            <Icon size={14} strokeWidth={2} />
            {label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">

        {/* DATE PANEL */}
        {panel === 'date' && (
          <motion.div key="date" initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 12 }} transition={{ duration: 0.22 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 4, marginBottom: 6 }}>
              {DAYS_FR.map(d => (
                <div key={d} style={{ textAlign: 'center', fontSize: 10, fontWeight: 600, color: 'rgba(245,240,232,0.25)', padding: '4px 0', letterSpacing: '0.06em' }}>{d}</div>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 5 }}>
              {dates.map(date => {
                const d   = new Date(date + 'T12:00:00')
                const sel = selectedDate === date
                const cnt = freeCount(date)
                return (
                  <motion.button
                    key={date}
                    whileTap={{ scale: 0.88 }}
                    onClick={() => { onDate(date); setPanel('time') }}
                    style={{
                      aspectRatio: '1', borderRadius: 12, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2,
                      fontSize: 13, fontWeight: 700, fontFamily: '"DM Sans",sans-serif', cursor: 'pointer',
                      transition: 'all .2s',
                      background: sel ? accentSelBg : cnt > 0 ? accentDim : 'rgba(255,255,255,0.02)',
                      color: sel ? '#0A0A0A' : cnt > 0 ? accent : 'rgba(245,240,232,0.2)',
                      border: `1px solid ${sel ? 'transparent' : cnt > 0 ? accentBorder : 'rgba(255,255,255,0.04)'}`,
                      boxShadow: sel ? accentGlow : 'none',
                    }}
                  >
                    {d.getDate()}
                    {cnt > 0 && !sel && (
                      <span style={{ width: 4, height: 4, borderRadius: '50%', background: dotColor, opacity: 0.6 }} />
                    )}
                  </motion.button>
                )
              })}
            </div>

            {selectedDate && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                style={{ textAlign: 'center', fontSize: 12, color: accent, marginTop: 14, fontWeight: 500 }}>
                {new Date(selectedDate+'T12:00:00').getDate()} {MONTHS_FR[new Date(selectedDate+'T12:00:00').getMonth()]}
                {' — '}{freeCount(selectedDate)} créneaux disponibles
                <button onClick={() => setPanel('time')} style={{ marginLeft: 8, background: 'none', border: 'none', color: accent, cursor: 'pointer', fontSize: 12, fontWeight: 700, textDecoration: 'underline', fontFamily: '"DM Sans",sans-serif' }}>
                  Voir →
                </button>
              </motion.p>
            )}
          </motion.div>
        )}

        {/* TIME PANEL */}
        {panel === 'time' && (
          <motion.div key="time" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.22 }}>
            {!selectedDate
              ? (
                <div style={{ textAlign: 'center', padding: '40px 0', color: 'rgba(245,240,232,0.35)', fontSize: 13 }}>
                  <CalendarDays size={32} style={{ margin: '0 auto 12px', opacity: 0.3 }} />
                  Sélectionne d'abord une date
                  <button onClick={() => setPanel('date')} style={{ display: 'block', margin: '10px auto 0', background: 'none', border: 'none', color: accent, cursor: 'pointer', fontSize: 13, fontWeight: 600, fontFamily: '"DM Sans",sans-serif', textDecoration: 'underline' }}>
                    Choisir une date →
                  </button>
                </div>
              )
              : (
                <>
                  <p style={{ fontSize: 11, fontWeight: 600, color: accent, opacity: 0.7, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>
                    {new Date(selectedDate+'T12:00:00').getDate()} {MONTHS_FR[new Date(selectedDate+'T12:00:00').getMonth()]}
                  </p>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>
                    {byDate(selectedDate).map((slot, i) => {
                      const time = slot.slot_time.substring(0, 5)
                      const sel  = selectedTime === time
                      return (
                        <motion.button
                          key={slot.id}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.04 }}
                          whileTap={!slot.is_booked ? { scale: 0.93 } : {}}
                          disabled={slot.is_booked}
                          onClick={() => !slot.is_booked && onTime(slot.id, time)}
                          style={{
                            padding: '13px 0', borderRadius: 14, fontSize: 13, fontWeight: 700,
                            fontFamily: '"DM Sans",sans-serif', cursor: slot.is_booked ? 'not-allowed' : 'pointer',
                            transition: 'all .2s',
                            background: sel ? accentSlotSel : slot.is_booked ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.04)',
                            border: `1.5px solid ${sel ? accentSlotBrd : slot.is_booked ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.08)'}`,
                            color: sel ? accent : slot.is_booked ? 'rgba(245,240,232,0.15)' : '#F5F0E8',
                            opacity: slot.is_booked ? 0.4 : 1,
                            textDecoration: slot.is_booked ? 'line-through' : 'none',
                            boxShadow: sel ? accentSlotGlw : 'none',
                          }}
                        >
                          {time}
                        </motion.button>
                      )
                    })}
                  </div>
                </>
              )
            }
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
