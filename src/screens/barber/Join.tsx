import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, ArrowRight, Scissors, MessageCircle, CalendarDays, ShieldCheck, Star, TrendingUp, Zap, Users } from 'lucide-react'
import { supabase } from '@/lib/supabase'

const CITIES = ['Casablanca', 'Rabat', 'Marrakech', 'Fès', 'Tanger', 'Agadir', 'Meknès', 'Oujda', 'Autre']

const HOW = [
  { n: '01', Icon: Scissors,      title: 'Remplissez le formulaire',        text: 'Nom, ville, services. Moins de 3 minutes.' },
  { n: '02', Icon: CalendarDays,  title: 'Nous créons votre profil',         text: 'Votre page de réservation est en ligne sous 24h.' },
  { n: '03', Icon: MessageCircle, title: 'Les clients réservent via WachCut', text: 'Vous recevez une notification WhatsApp à chaque réservation.' },
]

const BENEFITS = [
  { Icon: Zap,         title: 'Opérationnel en 24h',       text: 'Aucune compétence technique requise. Nous gérons tout.' },
  { Icon: MessageCircle, title: 'WhatsApp natif',           text: 'Confirmations directement sur WhatsApp. Pas d\'app à télécharger.' },
  { Icon: ShieldCheck, title: 'Profil vérifié',             text: 'Badge officiel, avis clients, photos de réalisations.' },
  { Icon: TrendingUp,  title: 'Visibilité accrue',          text: 'Votre profil apparaît dans les recherches WachCut de votre ville.' },
]

const STATS = [
  { val: '3', lbl: 'Clics pour réserver' },
  { val: '0%', lbl: 'Commission prélevée' },
  { val: '24/7', lbl: 'Réservations actives' },
  { val: '24h', lbl: 'Mise en ligne' },
]

export default function Join() {
  const [name, setName]             = useState('')
  const [phone, setPhone]           = useState('')
  const [city, setCity]             = useState('')
  const [neighborhood, setNeighbor] = useState('')
  const [services, setServices]     = useState('')
  const [gender, setGender]         = useState<'male' | 'female' | ''>('')
  const [loading, setLoading]       = useState(false)
  const [done, setDone]             = useState(false)
  const [err, setErr]               = useState<string | null>(null)

  const canSubmit = name.trim().length >= 2 && phone.replace(/\D/g,'').length >= 9 && city && neighborhood.trim().length >= 2 && gender !== ''

  const submit = async () => {
    if (!canSubmit) return
    setLoading(true); setErr(null)
    try {
      await supabase.from('barber_leads').insert({
        name: name.trim(),
        phone: phone.replace(/\D/g,''),
        city,
        neighborhood: neighborhood.trim(),
        gender: gender || null,
        instagram: null,
        status: 'pending',
        notes: services.trim() || null,
      })
      setDone(true)
    } catch {
      setErr('Une erreur est survenue. Réessayez ou contactez-nous sur WhatsApp.')
    }
    setLoading(false)
  }

  return (
    <div style={{ background: '#080808', minHeight: '100vh', fontFamily: '"DM Sans",sans-serif' }}>

      {/* ── NAV ── */}
      <nav style={{ position: 'sticky', top: 0, zIndex: 100, background: 'rgba(8,8,8,0.92)', borderBottom: '1px solid rgba(255,255,255,0.06)', backdropFilter: 'blur(20px)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 24px' }}>
        <a href="/" style={{ fontFamily: '"Playfair Display",serif', fontSize: 22, fontWeight: 800, color: '#F5F0E8', textDecoration: 'none', letterSpacing: '-0.02em' }}>
          Wach<span style={{ color: '#C9A84C' }}>Cut</span>
        </a>
        <a href="/dashboard" style={{ padding: '9px 18px', borderRadius: 12, background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.2)', fontSize: 13, fontWeight: 600, color: '#C9A84C', textDecoration: 'none', transition: 'all .2s' }}>
          Déjà membre →
        </a>
      </nav>

      {/* ── HERO ── */}
      <section style={{ position: 'relative', overflow: 'hidden', padding: 'clamp(60px,10vw,100px) 24px clamp(60px,8vw,80px)', textAlign: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'var(--zellige)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: -100, left: '50%', transform: 'translateX(-50%)', width: 600, height: 600, background: 'radial-gradient(circle,rgba(201,168,76,0.08) 0%,transparent 60%)', pointerEvents: 'none' }} />

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ position: 'relative', zIndex: 1, maxWidth: 640, margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.2)', borderRadius: 40, padding: '6px 14px', marginBottom: 28, fontSize: 11, fontWeight: 700, color: '#C9A84C', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#C9A84C', display: 'inline-block' }} />
            Plateforme de réservation — Maroc
          </div>

          <h1 style={{ fontFamily: '"Playfair Display",serif', fontSize: 'clamp(36px,6vw,56px)', fontWeight: 800, color: '#F5F0E8', lineHeight: 1.15, letterSpacing: '-0.03em', marginBottom: 20 }}>
            Plus de clients.<br />
            <span style={{ color: '#C9A84C', textShadow: '0 0 60px rgba(201,168,76,0.3)' }}>Zéro attente.</span><br />
            100% digital.
          </h1>

          <p style={{ fontSize: 'clamp(15px,2vw,17px)', color: 'rgba(245,240,232,0.5)', lineHeight: 1.7, marginBottom: 36, maxWidth: 480, margin: '0 auto 36px' }}>
            WachCut connecte les meilleurs coiffeurs du Maroc avec leurs clients via une plateforme de réservation simple, rapide, et confirmée par WhatsApp.
          </p>

          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 56 }}>
            <a href="#rejoindre"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 8, height: 52, padding: '0 28px', borderRadius: 16, background: 'linear-gradient(135deg,#C9A84C,#B8962C)', color: '#0A0A0A', fontWeight: 700, fontSize: 15, letterSpacing: '-0.01em', textDecoration: 'none', boxShadow: '0 6px 28px rgba(201,168,76,0.3)' }}>
              Rejoindre gratuitement <ArrowRight size={16} />
            </a>
            <a href="/demo"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 8, height: 52, padding: '0 24px', borderRadius: 16, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(245,240,232,0.7)', fontWeight: 600, fontSize: 15, textDecoration: 'none' }}>
              Voir la démo
            </a>
          </div>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 2, borderRadius: 20, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.06)', maxWidth: 560, margin: '0 auto', background: '#111' }}>
            {STATS.map((s, i) => (
              <div key={s.lbl} style={{ padding: '18px 8px', textAlign: 'center', borderRight: i < 3 ? '1px solid rgba(255,255,255,0.06)' : 'none' }}>
                <div style={{ fontFamily: '"Playfair Display",serif', fontSize: 22, fontWeight: 800, color: '#C9A84C', textShadow: '0 0 20px rgba(201,168,76,0.3)' }}>{s.val}</div>
                <div style={{ fontSize: 10, color: 'rgba(245,240,232,0.35)', marginTop: 4, letterSpacing: '0.04em' }}>{s.lbl}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section style={{ padding: 'clamp(48px,7vw,80px) 24px', maxWidth: 860, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: 'rgba(201,168,76,0.7)', letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: 12 }}>Le processus</p>
          <h2 style={{ fontFamily: '"Playfair Display",serif', fontSize: 'clamp(26px,4vw,36px)', fontWeight: 800, color: '#F5F0E8', letterSpacing: '-0.02em' }}>Opérationnel en<br />moins de 24h</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 16 }}>
          {HOW.map((h, i) => {
            const Icon = h.Icon
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                style={{ padding: '28px 24px', borderRadius: 24, background: '#111', border: '1px solid rgba(255,255,255,0.07)' }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: 'rgba(201,168,76,0.4)', letterSpacing: '0.12em', marginBottom: 16 }}>{h.n}</div>
                <div style={{ width: 44, height: 44, borderRadius: 14, background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                  <Icon size={20} color="#C9A84C" strokeWidth={1.5} />
                </div>
                <div style={{ fontSize: 15, fontWeight: 700, color: '#F5F0E8', marginBottom: 8, letterSpacing: '-0.01em' }}>{h.title}</div>
                <div style={{ fontSize: 13, color: 'rgba(245,240,232,0.45)', lineHeight: 1.6 }}>{h.text}</div>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* ── BENEFITS ── */}
      <section style={{ padding: '0 24px clamp(48px,7vw,80px)', maxWidth: 860, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: 'rgba(201,168,76,0.7)', letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: 12 }}>Les avantages</p>
          <h2 style={{ fontFamily: '"Playfair Display",serif', fontSize: 'clamp(26px,4vw,36px)', fontWeight: 800, color: '#F5F0E8', letterSpacing: '-0.02em' }}>Conçu pour les<br />coiffeurs marocains</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 14 }}>
          {BENEFITS.map((b, i) => {
            const Icon = b.Icon
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                style={{ padding: '24px 20px', borderRadius: 20, background: '#111', border: '1px solid rgba(255,255,255,0.07)' }}>
                <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                  <Icon size={18} color="#C9A84C" strokeWidth={1.5} />
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#F5F0E8', marginBottom: 6, letterSpacing: '-0.01em' }}>{b.title}</div>
                <div style={{ fontSize: 12, color: 'rgba(245,240,232,0.4)', lineHeight: 1.65 }}>{b.text}</div>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* ── TESTIMONIAL ── */}
      <section style={{ padding: '0 24px clamp(48px,7vw,80px)', maxWidth: 640, margin: '0 auto' }}>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          style={{ padding: '36px 32px', borderRadius: 28, background: '#111', border: '1px solid rgba(201,168,76,0.15)', position: 'relative' }}>
          <div style={{ fontSize: 64, lineHeight: 1, color: 'rgba(201,168,76,0.2)', fontFamily: '"Playfair Display",serif', position: 'absolute', top: 16, left: 28 }}>"</div>
          <div style={{ display: 'flex', gap: 2, marginBottom: 16 }}>
            {[1,2,3,4,5].map(i => <Star key={i} size={14} style={{ fill: '#C9A84C', color: '#C9A84C' }} />)}
          </div>
          <p style={{ fontSize: 15, color: 'rgba(245,240,232,0.7)', lineHeight: 1.8, marginBottom: 20, fontStyle: 'italic' }}>
            "Avant WachCut, je perdais des clients parce qu'ils ne savaient pas si j'étais disponible. Maintenant ils réservent directement depuis leur téléphone et je confirme sur WhatsApp. Simple et efficace."
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 42, height: 42, borderRadius: '50%', overflow: 'hidden', border: '2px solid rgba(201,168,76,0.3)' }}>
              <img src="/barber-khalid.jpg" alt="Khalid" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#F5F0E8' }}>Khalid Moussaoui</div>
              <div style={{ fontSize: 12, color: 'rgba(245,240,232,0.4)' }}>Coiffeur — Casablanca, Bourgogne</div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── JOIN FORM ── */}
      <section id="rejoindre" style={{ padding: '0 24px clamp(60px,8vw,100px)', maxWidth: 560, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: 'rgba(201,168,76,0.7)', letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: 12 }}>Candidature gratuite</p>
          <h2 style={{ fontFamily: '"Playfair Display",serif', fontSize: 'clamp(26px,4vw,34px)', fontWeight: 800, color: '#F5F0E8', letterSpacing: '-0.02em' }}>Rejoignez WachCut<br />dès aujourd'hui</h2>
        </div>

        <div style={{ borderRadius: 28, overflow: 'hidden', background: '#111', border: '1px solid rgba(255,255,255,0.07)' }}>
          <div style={{ height: 2, background: 'linear-gradient(to right,transparent,#C9A84C 40%,rgba(201,168,76,0.3) 70%,transparent)' }} />

          <AnimatePresence mode="wait">
            {!done ? (
              <motion.div key="form" initial={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ padding: '32px 28px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <Users size={16} color="#C9A84C" />
                  <span style={{ fontSize: 16, fontWeight: 700, color: '#F5F0E8', fontFamily: '"Playfair Display",serif' }}>Votre profil coiffeur</span>
                </div>
                <p style={{ fontSize: 13, color: 'rgba(245,240,232,0.4)', lineHeight: 1.6, marginBottom: 28 }}>
                  Remplissez ce formulaire — notre équipe vous contacte sous 24h sur WhatsApp.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {[
                    { label: 'Nom complet', placeholder: 'Ex: Khalid Benali', value: name, set: setName, type: 'text' },
                    { label: 'Numéro WhatsApp', placeholder: '06 XX XX XX XX', value: phone, set: (v: string) => setPhone(v.replace(/\D/g,'')), type: 'tel' },
                  ].map(f => (
                    <div key={f.label}>
                      <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: 'rgba(245,240,232,0.4)', letterSpacing: '0.10em', textTransform: 'uppercase', marginBottom: 8 }}>{f.label}</label>
                      <input
                        type={f.type}
                        placeholder={f.placeholder}
                        value={f.value}
                        maxLength={f.type === 'tel' ? 10 : undefined}
                        onChange={e => f.set(e.target.value)}
                        style={{ width: '100%', padding: '13px 16px', borderRadius: 14, background: 'rgba(255,255,255,0.03)', border: '1.5px solid rgba(255,255,255,0.08)', outline: 'none', fontSize: 14, color: '#F5F0E8', fontFamily: '"DM Sans",sans-serif', boxSizing: 'border-box', transition: 'border-color .2s' }}
                        onFocus={e => e.target.style.borderColor = 'rgba(201,168,76,0.4)'}
                        onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                      />
                    </div>
                  ))}

                  <div>
                    <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: 'rgba(245,240,232,0.4)', letterSpacing: '0.10em', textTransform: 'uppercase', marginBottom: 8 }}>Ville</label>
                    <select
                      value={city}
                      onChange={e => setCity(e.target.value)}
                      style={{ width: '100%', padding: '13px 16px', borderRadius: 14, background: '#111', border: '1.5px solid rgba(255,255,255,0.08)', outline: 'none', fontSize: 14, color: city ? '#F5F0E8' : 'rgba(245,240,232,0.35)', fontFamily: '"DM Sans",sans-serif', boxSizing: 'border-box', cursor: 'pointer' }}
                    >
                      <option value="">Sélectionner votre ville</option>
                      {CITIES.map(c => <option key={c} value={c} style={{ background: '#111', color: '#F5F0E8' }}>{c}</option>)}
                    </select>
                  </div>

                  {/* Gender */}
                  <div>
                    <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: 'rgba(245,240,232,0.4)', letterSpacing: '0.10em', textTransform: 'uppercase', marginBottom: 8 }}>Type de salon</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                      {([['male', 'Barbier (Homme)', '#C9A84C'], ['female', 'Salon Femme', '#E87FA0']] as const).map(([val, label, color]) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setGender(val)}
                          style={{ padding: '13px 16px', borderRadius: 14, background: gender === val ? `rgba(${val === 'male' ? '201,168,76' : '232,127,160'},0.1)` : 'rgba(255,255,255,0.03)', border: `1.5px solid ${gender === val ? color : 'rgba(255,255,255,0.08)'}`, color: gender === val ? color : 'rgba(245,240,232,0.45)', fontSize: 13, fontWeight: 600, cursor: 'pointer', transition: 'all .2s', fontFamily: '"DM Sans",sans-serif' }}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {[
                    { label: 'Quartier', placeholder: 'Ex: Maarif, Guéliz…', value: neighborhood, set: setNeighbor },
                    { label: 'Services proposés (optionnel)', placeholder: 'Ex: Coupe homme, Barbe, Dégradé…', value: services, set: setServices },
                  ].map(f => (
                    <div key={f.label}>
                      <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: 'rgba(245,240,232,0.4)', letterSpacing: '0.10em', textTransform: 'uppercase', marginBottom: 8 }}>{f.label}</label>
                      <input
                        type="text"
                        placeholder={f.placeholder}
                        value={f.value}
                        onChange={e => f.set(e.target.value)}
                        style={{ width: '100%', padding: '13px 16px', borderRadius: 14, background: 'rgba(255,255,255,0.03)', border: '1.5px solid rgba(255,255,255,0.08)', outline: 'none', fontSize: 14, color: '#F5F0E8', fontFamily: '"DM Sans",sans-serif', boxSizing: 'border-box', transition: 'border-color .2s' }}
                        onFocus={e => e.target.style.borderColor = 'rgba(201,168,76,0.4)'}
                        onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                      />
                    </div>
                  ))}

                  {err && (
                    <p style={{ fontSize: 12, color: '#E05252', padding: '10px 14px', borderRadius: 12, background: 'rgba(224,82,82,0.08)', border: '1px solid rgba(224,82,82,0.2)' }}>{err}</p>
                  )}

                  <motion.button
                    whileTap={canSubmit ? { scale: 0.97 } : {}}
                    disabled={!canSubmit || loading}
                    onClick={submit}
                    style={{
                      width: '100%', height: 54, borderRadius: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                      fontFamily: '"DM Sans",sans-serif', fontWeight: 700, fontSize: 15, letterSpacing: '-0.01em',
                      border: 'none', cursor: canSubmit ? 'pointer' : 'not-allowed',
                      background: canSubmit ? 'linear-gradient(135deg,#C9A84C 0%,#B8962C 100%)' : 'rgba(255,255,255,0.05)',
                      color: canSubmit ? '#0A0A0A' : 'rgba(245,240,232,0.25)',
                      boxShadow: canSubmit ? '0 6px 28px rgba(201,168,76,0.25)' : 'none',
                      opacity: loading ? 0.7 : 1, transition: 'all .25s',
                      marginTop: 4,
                    }}>
                    {loading ? 'Envoi en cours…' : <><span>Envoyer ma candidature</span><ArrowRight size={18} /></>}
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} style={{ padding: '52px 28px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 16 }}>
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  style={{ width: 72, height: 72, borderRadius: '50%', background: 'linear-gradient(135deg,#C9A84C,#9B7D2E)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 32px rgba(201,168,76,0.35)' }}>
                  <CheckCircle2 size={36} color="#0A0A0A" strokeWidth={2.5} />
                </motion.div>
                <h3 style={{ fontFamily: '"Playfair Display",serif', fontSize: 22, fontWeight: 800, color: '#F5F0E8', letterSpacing: '-0.02em' }}>Candidature reçue !</h3>
                <p style={{ fontSize: 14, color: 'rgba(245,240,232,0.5)', lineHeight: 1.7, maxWidth: 320 }}>
                  Merci. Notre équipe vous contacte sur WhatsApp sous <b style={{ color: '#F5F0E8' }}>24h</b> pour finaliser votre profil WachCut.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '28px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ fontFamily: '"Playfair Display",serif', fontSize: 18, fontWeight: 800, color: '#F5F0E8', letterSpacing: '-0.02em' }}>
          Wach<span style={{ color: '#C9A84C' }}>Cut</span>
        </div>
        <div style={{ fontSize: 12, color: 'rgba(245,240,232,0.25)' }}>© 2025 WachCut — Plateforme de réservation pour coiffeurs au Maroc</div>
      </footer>

    </div>
  )
}
