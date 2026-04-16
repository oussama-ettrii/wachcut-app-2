import { motion } from 'framer-motion'
import { Scissors, Zap, Smile, Crown, Sparkles } from 'lucide-react'
import type { Service } from '@/types/database'

const ICONS_M = [Scissors, Zap, Smile, Crown, Scissors]
const ICONS_F = [Scissors, Sparkles, Crown, Smile, Zap]

interface Props {
  services:   Service[]
  selectedId: string | null
  onSelect:   (id: string) => void
  accent?:    string
}

export default function StepService({ services, selectedId, onSelect, accent = '#C9A84C' }: Props) {
  const isFemale = accent !== '#C9A84C'
  const ICONS    = isFemale ? ICONS_F : ICONS_M

  // Derive rgba values from accent
  const accentDim    = isFemale ? 'rgba(232,127,160,0.12)' : 'rgba(201,168,76,0.12)'
  const accentBorder = isFemale ? 'rgba(232,127,160,0.6)'  : 'rgba(201,168,76,0.6)'
  const accentGlow   = isFemale ? 'rgba(232,127,160,0.12)' : 'rgba(201,168,76,0.12)'
  const accentShadow = isFemale ? 'rgba(232,127,160,0.2)'  : 'rgba(201,168,76,0.2)'
  const gradTo       = isFemale ? '#C9607E' : '#9B7D2E'

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
      {services.map((svc, i) => {
        const sel  = selectedId === svc.id
        const Icon = ICONS[i % ICONS.length]
        return (
          <motion.div
            key={svc.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelect(svc.id)}
            style={{
              position: 'relative', padding: '18px 14px 16px', borderRadius: 20, cursor: 'pointer',
              background: sel ? `linear-gradient(135deg, ${accentDim} 0%, rgba(0,0,0,0) 100%)` : 'rgba(255,255,255,0.03)',
              border: `1.5px solid ${sel ? accentBorder : 'rgba(255,255,255,0.07)'}`,
              boxShadow: sel ? `0 0 0 1px ${accentShadow}, 0 8px 32px ${accentGlow}` : '0 2px 12px rgba(0,0,0,0.3)',
              transition: 'all .25s cubic-bezier(.22,1,.36,1)',
            }}
          >
            {/* Selected check */}
            {sel && (
              <motion.div
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 22 }}
                style={{ position: 'absolute', top: 12, right: 12, width: 22, height: 22, borderRadius: '50%', background: `linear-gradient(135deg,${accent},${gradTo})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6l3 3 5-5" stroke="#0A0A0A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </motion.div>
            )}

            {/* Icon */}
            <div style={{ width: 42, height: 42, borderRadius: 14, background: sel ? accentDim : 'rgba(255,255,255,0.04)', border: `1px solid ${sel ? accentShadow : 'rgba(255,255,255,0.06)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
              <Icon size={18} color={sel ? accent : 'rgba(245,240,232,0.4)'} strokeWidth={1.5} />
            </div>

            {/* Name */}
            <div style={{ fontSize: 13, fontWeight: 700, color: sel ? '#F5F0E8' : 'rgba(245,240,232,0.85)', marginBottom: 12, lineHeight: 1.3, letterSpacing: '-0.01em' }}>
              {svc.name}
            </div>

            {/* Badges */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
              <span style={{ fontSize: 10, fontWeight: 600, padding: '3px 8px', borderRadius: 6, background: 'rgba(255,255,255,0.05)', color: 'rgba(245,240,232,0.5)', border: '1px solid rgba(255,255,255,0.07)', letterSpacing: '0.03em' }}>
                {svc.duration_min} min
              </span>
              <span style={{ fontSize: 10, fontWeight: 700, padding: '3px 8px', borderRadius: 6, background: sel ? accentDim : 'rgba(255,255,255,0.04)', color: accent, border: `1px solid ${sel ? accentShadow : 'rgba(255,255,255,0.06)'}` }}>
                {svc.price} DH
              </span>
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}
