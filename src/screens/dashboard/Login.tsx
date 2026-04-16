import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, Hash, ArrowRight, ChevronLeft, ShieldCheck } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { useDashboardAuth } from './useDashboardAuth'
import type { Barber } from '@/types/database'

type Phase = 'phone' | 'pin'

export default function Login() {
  const { login } = useDashboardAuth()

  const [phase, setPhase]     = useState<Phase>('phone')
  const [phone, setPhone]     = useState('')
  const [pin, setPin]         = useState('')
  const [loading, setLoading] = useState(false)
  const [msg, setMsg]         = useState<{ type: 'ok' | 'err'; text: string } | null>(null)

  /* ── STEP 1: check phone exists ── */
  const checkPhone = async () => {
    const digits = phone.replace(/\D/g, '')
    if (digits.length < 9) { setMsg({ type: 'err', text: 'Numéro invalide' }); return }
    setLoading(true); setMsg(null)

    const normalized = digits.startsWith('0') ? '212' + digits.slice(1) : digits

    const { data } = await supabase
      .from('barbers')
      .select('id')
      .or(`phone.eq.${digits},phone.eq.${normalized}`)
      .limit(1)

    if (!data || data.length === 0) {
      setMsg({ type: 'err', text: 'Aucun compte trouvé pour ce numéro.' })
    } else {
      setPhase('pin')
      setMsg({ type: 'ok', text: 'Numéro reconnu. Entrez votre code PIN.' })
    }
    setLoading(false)
  }

  /* ── STEP 2: verify PIN ── */
  const verifyPin = async () => {
    if (pin.length < 4) return
    setLoading(true); setMsg(null)

    const digits = phone.replace(/\D/g, '')
    const normalized = digits.startsWith('0') ? '212' + digits.slice(1) : digits

    const { data: barbers } = await supabase
      .from('barbers')
      .select('*')
      .or(`phone.eq.${digits},phone.eq.${normalized}`)
      .eq('pin', pin)
      .limit(1)

    if (!barbers || barbers.length === 0) {
      setMsg({ type: 'err', text: 'Code PIN incorrect.' })
      setLoading(false)
      return
    }

    login(barbers[0] as Barber)
    window.location.replace('/dashboard')
  }

  return (
    <div style={{ background: '#080808', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 24px', position: 'relative', overflow: 'hidden' }}>

      {/* Zellige overlay */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'var(--zellige)', pointerEvents: 'none' }} />
      {/* Radial glow */}
      <div style={{ position: 'absolute', top: '-10%', left: '50%', transform: 'translateX(-50%)', width: 500, height: 500, background: 'radial-gradient(circle,rgba(201,168,76,0.07) 0%,transparent 65%)', pointerEvents: 'none' }} />

      <div style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: 390 }}>

        {/* Logo */}
        <motion.div
          initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
          style={{ textAlign: 'center', marginBottom: 40 }}
        >
          <div style={{ fontFamily: '"Playfair Display",serif', fontSize: 38, fontWeight: 800, color: '#F5F0E8', lineHeight: 1, letterSpacing: '-0.03em' }}>
            Wach<span style={{ color: '#C9A84C' }}>Cut</span>
          </div>
          <div style={{ fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(245,240,232,0.35)', marginTop: 8 }}>
            Espace Coiffeur
          </div>
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}
          style={{ borderRadius: 28, overflow: 'hidden', background: '#111', border: '1px solid rgba(255,255,255,0.07)' }}
        >
          {/* Gold line */}
          <div style={{ height: 2, background: 'linear-gradient(to right,transparent,#C9A84C 40%,rgba(201,168,76,0.4) 70%,transparent)' }} />

          <div style={{ padding: '32px 28px' }}>

            <AnimatePresence mode="wait">
              {phase === 'phone' ? (
                <motion.div key="phone" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 16 }} transition={{ duration: 0.22 }}>
                  <h2 style={{ fontFamily: '"Playfair Display",serif', fontSize: 22, fontWeight: 800, color: '#F5F0E8', marginBottom: 8, letterSpacing: '-0.02em' }}>
                    Connexion
                  </h2>
                  <p style={{ fontSize: 13, color: 'rgba(245,240,232,0.4)', lineHeight: 1.6, marginBottom: 28 }}>
                    Entre ton numéro de téléphone enregistré sur WachCut
                  </p>

                  <label style={{ display: 'block', fontSize: 10, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(245,240,232,0.35)', marginBottom: 8 }}>
                    Numéro de téléphone
                  </label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', borderRadius: 16, background: 'rgba(255,255,255,0.03)', border: '1.5px solid rgba(255,255,255,0.08)', marginBottom: 20 }}>
                    <Phone size={16} color="rgba(245,240,232,0.3)" strokeWidth={1.8} />
                    <input
                      type="tel"
                      value={phone}
                      onChange={e => setPhone(e.target.value.replace(/[^0-9]/g, ''))}
                      placeholder="06 XX XX XX XX"
                      maxLength={10}
                      style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: 15, fontWeight: 500, color: '#F5F0E8', fontFamily: '"DM Sans",sans-serif' }}
                    />
                  </div>

                  <motion.button
                    whileTap={phone.length >= 9 ? { scale: 0.97 } : {}}
                    disabled={loading || phone.length < 9}
                    onClick={checkPhone}
                    style={{
                      width: '100%', height: 54, borderRadius: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                      fontFamily: '"DM Sans",sans-serif', fontWeight: 700, fontSize: 15, letterSpacing: '-0.01em', cursor: phone.length >= 9 ? 'pointer' : 'not-allowed',
                      background: phone.length >= 9 ? 'linear-gradient(135deg,#C9A84C 0%,#B8962C 100%)' : 'rgba(255,255,255,0.05)',
                      color: phone.length >= 9 ? '#0A0A0A' : 'rgba(245,240,232,0.3)', border: 'none',
                      boxShadow: phone.length >= 9 ? '0 6px 28px rgba(201,168,76,0.3)' : 'none',
                      opacity: loading ? 0.7 : 1, transition: 'all .25s',
                    }}>
                    {loading ? 'Vérification…' : <><span>Continuer</span><ArrowRight size={18} /></>}
                  </motion.button>
                </motion.div>

              ) : (
                <motion.div key="pin" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.22 }}>
                  <h2 style={{ fontFamily: '"Playfair Display",serif', fontSize: 22, fontWeight: 800, color: '#F5F0E8', marginBottom: 8, letterSpacing: '-0.02em' }}>
                    Code PIN
                  </h2>
                  <p style={{ fontSize: 13, color: 'rgba(245,240,232,0.4)', lineHeight: 1.6, marginBottom: 28 }}>
                    Entre le code PIN fourni par WachCut
                  </p>

                  <label style={{ display: 'block', fontSize: 10, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(245,240,232,0.35)', marginBottom: 8 }}>
                    Code PIN
                  </label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', borderRadius: 16, background: 'rgba(255,255,255,0.03)', border: '1.5px solid rgba(255,255,255,0.08)', marginBottom: 20 }}>
                    <Hash size={16} color="rgba(245,240,232,0.3)" strokeWidth={1.8} />
                    <input
                      type="password"
                      value={pin}
                      onChange={e => setPin(e.target.value.replace(/[^0-9]/g, ''))}
                      placeholder="• • • •"
                      maxLength={6}
                      style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: 22, fontWeight: 700, letterSpacing: '6px', color: '#F5F0E8', fontFamily: '"DM Sans",sans-serif', textAlign: 'center' }}
                    />
                  </div>

                  <motion.button
                    whileTap={pin.length >= 4 ? { scale: 0.97 } : {}}
                    disabled={loading || pin.length < 4}
                    onClick={verifyPin}
                    style={{
                      width: '100%', height: 54, borderRadius: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                      fontFamily: '"DM Sans",sans-serif', fontWeight: 700, fontSize: 15, letterSpacing: '-0.01em', cursor: pin.length >= 4 ? 'pointer' : 'not-allowed',
                      background: pin.length >= 4 ? 'linear-gradient(135deg,#C9A84C 0%,#B8962C 100%)' : 'rgba(255,255,255,0.05)',
                      color: pin.length >= 4 ? '#0A0A0A' : 'rgba(245,240,232,0.3)', border: 'none',
                      boxShadow: pin.length >= 4 ? '0 6px 28px rgba(201,168,76,0.3)' : 'none',
                      opacity: loading ? 0.7 : 1, transition: 'all .25s', marginBottom: 12,
                    }}>
                    {loading ? 'Vérification…' : <><ShieldCheck size={18} /><span>Se connecter</span></>}
                  </motion.button>

                  <button onClick={() => { setPhase('phone'); setPin(''); setMsg(null) }}
                    style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, background: 'none', border: 'none', color: 'rgba(245,240,232,0.35)', cursor: 'pointer', fontSize: 13, fontFamily: '"DM Sans",sans-serif', padding: '6px 0' }}>
                    <ChevronLeft size={14} />
                    Changer de numéro
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Status message */}
            <AnimatePresence>
              {msg && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  style={{ marginTop: 16, padding: '12px 16px', borderRadius: 14, fontSize: 13, lineHeight: 1.5,
                    ...(msg.type === 'ok'
                      ? { background: 'rgba(37,211,102,0.07)', border: '1px solid rgba(37,211,102,0.18)', color: '#25D366' }
                      : { background: 'rgba(224,82,82,0.07)', border: '1px solid rgba(224,82,82,0.18)', color: '#E05252' })
                  }}>
                  {msg.text}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

      </div>
    </div>
  )
}
