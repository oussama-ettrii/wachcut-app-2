import { useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle, MessageCircle, ArrowLeft, Scissors, CalendarDays, Clock, CreditCard } from 'lucide-react'
import { buildWaLink, formatDateFR } from '@/lib/utils'

interface ConfirmState {
  barberName:  string
  barberPhone: string
  service:     string
  date:        string
  time:        string
  price:       number
  waMessage:   string
  error:       string | null
}

export default function Confirm() {
  const navigate = useNavigate()
  const state = useLocation().state as ConfirmState | null

  if (!state) {
    navigate('/')
    return null
  }

  const waHref = buildWaLink(state.barberPhone, state.waMessage)

  const rows = [
    { icon: <Scissors size={14} color="#C9A84C" />,     label: 'Coiffeur', val: state.barberName },
    { icon: <Scissors size={14} color="#C9A84C" />,     label: 'Service',  val: state.service },
    { icon: <CalendarDays size={14} color="#C9A84C" />, label: 'Date',     val: `${formatDateFR(state.date)} à ${state.time}` },
    { icon: <CreditCard size={14} color="#C9A84C" />,   label: 'Montant',  val: `${state.price} MAD` },
  ]

  return (
    <div style={{ background: '#080808', minHeight: '100vh', display: 'flex', justifyContent: 'center' }}>
      <div style={{ width: '100%', maxWidth: 430, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 24px', minHeight: '100vh', textAlign: 'center' }}>

        {/* ── SUCCESS ICON ── */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          style={{ width: 88, height: 88, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 28, background: 'linear-gradient(135deg,#C9A84C,#9B7D2E)', boxShadow: '0 8px 48px rgba(201,168,76,0.45), 0 0 0 12px rgba(201,168,76,0.08)' }}
        >
          <CheckCircle size={44} color="#0A0A0A" strokeWidth={2.5} />
        </motion.div>

        {/* Pulse ring */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0.5 }}
          animate={{ scale: 1.4, opacity: 0 }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeOut' }}
          style={{ position: 'absolute', width: 88, height: 88, borderRadius: '50%', border: '2px solid rgba(201,168,76,0.4)', pointerEvents: 'none' }}
        />

        <motion.h1
          initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 }}
          style={{ fontFamily: '"Playfair Display",serif', fontSize: 28, fontWeight: 800, color: '#F5F0E8', marginBottom: 10, letterSpacing: '-0.02em' }}
        >
          Réservation envoyée !
        </motion.h1>

        <motion.p
          initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
          style={{ fontSize: 14, color: 'rgba(245,240,232,0.45)', lineHeight: 1.65, marginBottom: 32, maxWidth: 300 }}
        >
          Votre demande a été transmise à{' '}
          <span style={{ color: '#F5F0E8', fontWeight: 600 }}>{state.barberName}</span>.
          {' '}Confirmation sur WhatsApp sous peu.
        </motion.p>

        {/* ── SUMMARY CARD ── */}
        <motion.div
          initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.25 }}
          style={{ width: '100%', borderRadius: 24, overflow: 'hidden', marginBottom: 24, background: '#111', border: '1px solid rgba(201,168,76,0.18)' }}
        >
          {/* Card header */}
          <div style={{ padding: '14px 20px', background: 'rgba(201,168,76,0.05)', borderBottom: '1px solid rgba(201,168,76,0.1)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Clock size={13} color="rgba(201,168,76,0.7)" />
            <span style={{ fontSize: 10, fontWeight: 700, color: 'rgba(201,168,76,0.7)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Récapitulatif</span>
          </div>

          {rows.map((row, i) => (
            <div key={row.label}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px', borderBottom: i < rows.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {row.icon}
                <span style={{ fontSize: 12, color: 'rgba(245,240,232,0.4)' }}>{row.label}</span>
              </div>
              <span style={{ fontSize: 13, fontWeight: 600, color: '#F5F0E8' }}>{row.val}</span>
            </div>
          ))}
        </motion.div>

        {/* ── ERROR ── */}
        {state.error && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            style={{ width: '100%', padding: '12px 16px', borderRadius: 14, marginBottom: 16, background: 'rgba(224,82,82,0.08)', border: '1px solid rgba(224,82,82,0.2)', fontSize: 12, color: '#E05252', textAlign: 'left' }}
          >
            Erreur d'enregistrement — mais votre message WhatsApp est prêt.
          </motion.div>
        )}

        {/* ── BUTTONS ── */}
        <motion.div
          initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}
          style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 12 }}
        >
          <a href={waHref} target="_blank" rel="noopener noreferrer"
            style={{ width: '100%', height: 58, borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontFamily: '"DM Sans",sans-serif', fontWeight: 700, fontSize: 15, letterSpacing: '-0.01em', textDecoration: 'none', background: 'rgba(37,211,102,0.10)', border: '1px solid rgba(37,211,102,0.3)', color: '#25D366', boxShadow: '0 4px 24px rgba(37,211,102,0.12)', transition: 'all .2s' }}>
            <MessageCircle size={20} strokeWidth={1.8} />
            Ouvrir WhatsApp
          </a>

          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/')}
            style={{ width: '100%', height: 50, borderRadius: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontFamily: '"DM Sans",sans-serif', fontWeight: 600, fontSize: 14, cursor: 'pointer', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(245,240,232,0.5)' }}>
            <ArrowLeft size={16} />
            Retour à l'accueil
          </motion.button>
        </motion.div>

      </div>
    </div>
  )
}
