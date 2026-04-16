import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Scissors, Star, MapPin, Clock, CreditCard, MessageCircle, CheckCircle2, ArrowRight, ChevronLeft, ChevronRight, Zap, ShieldCheck, TrendingUp, Users } from 'lucide-react'

const STEPS = [
  {
    id: 'home',
    label: 'Accueil',
    icon: <Scissors size={14} />,
    title: 'Les clients trouvent votre salon',
    desc: 'Votre profil apparaît dans la liste triée par ville et disponibilité.',
  },
  {
    id: 'profile',
    label: 'Profil',
    icon: <Star size={14} />,
    title: 'Un profil pro qui inspire confiance',
    desc: 'Photos de réalisations, avis clients, services et tarifs — tout en un.',
  },
  {
    id: 'booking',
    label: 'Réservation',
    icon: <Clock size={14} />,
    title: '3 clics pour réserver',
    desc: 'Le client choisit son service, un créneau, laisse son prénom et WhatsApp.',
  },
  {
    id: 'confirm',
    label: 'Confirmation',
    icon: <CheckCircle2 size={14} />,
    title: 'Confirmation automatique',
    desc: 'Client et barbier reçoivent une confirmation WhatsApp instantanée.',
  },
]

const FEATURES = [
  { Icon: Zap,           title: 'En ligne en 24h',       text: 'Nous créons votre profil. Zéro compétence technique.' },
  { Icon: MessageCircle, title: 'WhatsApp natif',         text: 'Notifications de réservation directement sur WhatsApp.' },
  { Icon: ShieldCheck,   title: 'Profil vérifié',         text: 'Badge officiel, photos de réalisations, avis clients.' },
  { Icon: TrendingUp,    title: 'Visibilité locale',      text: 'Votre salon apparaît dans les recherches de votre ville.' },
  { Icon: Users,         title: 'Clientèle élargie',      text: 'Touchez des clients qui ne vous auraient jamais trouvé.' },
  { Icon: CreditCard,    title: '0 % commission',         text: 'Forfait mensuel fixe. Aucun prélèvement sur vos revenus.' },
]

/* ─── Phone screen components ─── */

function PhoneHome({ accent = '#C9A84C' }: { accent?: string }) {
  return (
    <div style={{ background: '#0D0D0D', height: '100%', overflowY: 'auto', fontFamily: '"DM Sans",sans-serif' }}>
      {/* Header */}
      <div style={{ background: '#161616', padding: '44px 20px 24px', borderBottom: '1px solid rgba(255,255,255,0.07)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 0L40 20L20 40L0 20Z' fill='none' stroke='rgba(201,168,76,0.06)' stroke-width='0.5'/%3E%3C/svg%3E")`, pointerEvents: 'none' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, position: 'relative', zIndex: 1 }}>
          <span style={{ fontFamily: '"Playfair Display",serif', fontSize: 20, fontWeight: 700, color: '#F5F0E8' }}>Wach<span style={{ color: accent }}>Cut</span></span>
          <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#1E1E1E', border: '1px solid rgba(255,255,255,0.07)' }} />
        </div>
        <p style={{ fontSize: 12, color: 'rgba(245,240,232,0.45)', marginBottom: 4, position: 'relative', zIndex: 1 }}>Bonjour 👋</p>
        <p style={{ fontFamily: '"Playfair Display",serif', fontSize: 22, fontWeight: 700, color: '#F5F0E8', lineHeight: 1.25, marginBottom: 18, position: 'relative', zIndex: 1 }}>Trouvez votre <em style={{ color: accent, fontStyle: 'normal' }}>barbier</em></p>
        <div style={{ background: '#1E1E1E', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 8, color: 'rgba(245,240,232,0.35)', fontSize: 13, position: 'relative', zIndex: 1 }}>
          <MapPin size={14} /> Khouribga, Casablanca…
        </div>
      </div>
      {/* Pills */}
      <div style={{ display: 'flex', gap: 8, padding: '14px 20px', overflowX: 'auto' }}>
        {['Tous', 'Khouribga', 'Casa', 'Rabat'].map((c, i) => (
          <span key={c} style={{ background: i === 0 ? `rgba(201,168,76,0.12)` : '#1E1E1E', border: `1px solid ${i === 0 ? 'rgba(201,168,76,0.35)' : 'rgba(255,255,255,0.07)'}`, borderRadius: 20, padding: '6px 14px', fontSize: 11, whiteSpace: 'nowrap', color: i === 0 ? accent : 'rgba(245,240,232,0.45)', fontWeight: 500 }}>{c}</span>
        ))}
      </div>
      {/* Barber cards */}
      <div style={{ padding: '0 20px 20px', display: 'flex', gap: 12, overflowX: 'auto' }}>
        {[
          { name: 'Khalid Mansouri', loc: 'Khouribga', rating: 4.9, price: 40, img: '/barber-khalid.jpg' },
          { name: 'Youssef Benali', loc: 'Casablanca', rating: 4.8, price: 50, img: '/barber-youssef.jpg' },
        ].map(b => (
          <div key={b.name} style={{ background: '#161616', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, overflow: 'hidden', flexShrink: 0, width: 155 }}>
            <img src={b.img} alt={b.name} style={{ width: '100%', height: 110, objectFit: 'cover', objectPosition: 'top 10%', display: 'block' }} />
            <div style={{ padding: 10 }}>
              <p style={{ fontFamily: '"Playfair Display",serif', fontSize: 13, fontWeight: 600, color: '#F5F0E8', marginBottom: 2 }}>{b.name}</p>
              <p style={{ fontSize: 10, color: 'rgba(245,240,232,0.45)', marginBottom: 8 }}>{b.loc}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 11, fontWeight: 600, color: '#F5F0E8' }}>
                  <Star size={10} fill={accent} color={accent} /> {b.rating}
                </span>
                <span style={{ fontSize: 12, fontWeight: 700, color: accent }}>{b.price} MAD</span>
              </div>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, background: 'rgba(37,211,102,0.1)', color: '#25D366', fontSize: 9, padding: '3px 7px', borderRadius: 20, marginTop: 7, fontWeight: 600 }}>
                <span style={{ width: 4, height: 4, background: '#25D366', borderRadius: '50%' }} />
                Disponible
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function PhoneProfile() {
  return (
    <div style={{ background: '#0D0D0D', height: '100%', overflowY: 'auto', fontFamily: '"DM Sans",sans-serif' }}>
      <div style={{ position: 'relative', height: 230 }}>
        <img src="/barber-khalid.jpg" alt="Khalid" style={{ width: '100%', height: 230, objectFit: 'cover', objectPosition: 'top 10%', display: 'block' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(13,13,13,0) 20%, rgba(13,13,13,0.97) 100%)' }} />
        <div style={{ position: 'absolute', bottom: 16, left: 20, right: 20 }}>
          <p style={{ fontFamily: '"Playfair Display",serif', fontSize: 20, fontWeight: 700, color: '#F5F0E8', marginBottom: 4 }}>Khalid Mansouri</p>
          <div style={{ display: 'flex', gap: 12, fontSize: 11, color: 'rgba(245,240,232,0.55)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={10} />Khouribga</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Star size={10} fill="#C9A84C" color="#C9A84C" />4.9 (42 avis)</span>
          </div>
        </div>
      </div>
      <div style={{ padding: '16px 20px 80px' }}>
        {[
          { name: 'Dégradé Classique', dur: '30 min', price: 40 },
          { name: 'Coupe + Barbe', dur: '45 min', price: 60 },
          { name: 'Rasage Lame', dur: '25 min', price: 35 },
        ].map(s => (
          <div key={s.name} style={{ background: '#161616', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 14, padding: '12px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <div>
              <p style={{ fontSize: 13, fontWeight: 500, color: '#F5F0E8', marginBottom: 2 }}>{s.name}</p>
              <p style={{ fontSize: 10, color: 'rgba(245,240,232,0.45)' }}>{s.dur}</p>
            </div>
            <span style={{ fontFamily: '"Playfair Display",serif', fontSize: 15, fontWeight: 600, color: '#C9A84C' }}>{s.price} MAD</span>
          </div>
        ))}
        <div style={{ marginTop: 16, background: 'linear-gradient(135deg, #C9A84C, #E8C96A)', borderRadius: 14, padding: '14px 20px', textAlign: 'center', fontSize: 14, fontWeight: 700, color: '#0D0D0D' }}>
          Réserver maintenant
        </div>
      </div>
    </div>
  )
}

function PhoneBooking() {
  return (
    <div style={{ background: '#0D0D0D', height: '100%', overflowY: 'auto', fontFamily: '"DM Sans",sans-serif', padding: '44px 20px 80px' }}>
      <p style={{ fontFamily: '"Playfair Display",serif', fontSize: 18, fontWeight: 700, color: '#F5F0E8', marginBottom: 20 }}>Votre réservation</p>
      {/* Stepper */}
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: 28 }}>
        {['Service', 'Date', 'Contact'].map((s, i) => (
          <div key={s} style={{ display: 'flex', alignItems: 'center', flex: i < 2 ? 1 : undefined }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <div style={{ width: 28, height: 28, borderRadius: '50%', background: i === 0 ? '#C9A84C' : i === 1 ? 'rgba(201,168,76,0.2)' : 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {i === 0 ? <CheckCircle2 size={14} color="#0D0D0D" /> : <span style={{ fontSize: 11, fontWeight: 700, color: i === 1 ? '#C9A84C' : 'rgba(245,240,232,0.35)' }}>{i + 1}</span>}
              </div>
              <span style={{ fontSize: 9, color: i === 0 ? '#C9A84C' : 'rgba(245,240,232,0.35)', fontWeight: 600 }}>{s}</span>
            </div>
            {i < 2 && <div style={{ flex: 1, height: 1, background: i === 0 ? 'rgba(201,168,76,0.4)' : 'rgba(255,255,255,0.07)', margin: '0 6px', marginBottom: 20 }} />}
          </div>
        ))}
      </div>
      {/* Calendar placeholder */}
      <div style={{ background: '#161616', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: 16, marginBottom: 16 }}>
        <p style={{ fontSize: 12, fontWeight: 600, color: 'rgba(245,240,232,0.45)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>Choisissez une date</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 4 }}>
          {['L','M','M','J','V','S','D'].map((d, i) => (
            <div key={i} style={{ textAlign: 'center', fontSize: 9, color: 'rgba(245,240,232,0.35)', paddingBottom: 4 }}>{d}</div>
          ))}
          {Array.from({ length: 28 }, (_, i) => i + 1).map(d => (
            <div key={d} style={{ textAlign: 'center', fontSize: 11, padding: '5px 0', borderRadius: 8, background: d === 15 ? '#C9A84C' : 'transparent', color: d === 15 ? '#0D0D0D' : d < 10 ? 'rgba(245,240,232,0.25)' : '#F5F0E8', fontWeight: d === 15 ? 700 : 400 }}>{d}</div>
          ))}
        </div>
      </div>
      {/* Time slots */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
        {['09:00','10:00','11:00','14:00','15:00','16:00'].map((t, i) => (
          <div key={t} style={{ textAlign: 'center', padding: '9px 0', borderRadius: 10, background: i === 1 ? 'rgba(201,168,76,0.15)' : 'rgba(255,255,255,0.04)', border: `1px solid ${i === 1 ? 'rgba(201,168,76,0.4)' : 'rgba(255,255,255,0.07)'}`, fontSize: 12, fontWeight: 500, color: i === 1 ? '#C9A84C' : '#F5F0E8' }}>{t}</div>
        ))}
      </div>
    </div>
  )
}

function PhoneConfirm() {
  return (
    <div style={{ background: '#0D0D0D', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: '"DM Sans",sans-serif', padding: '20px' }}>
      <div style={{ position: 'relative', marginBottom: 24 }}>
        <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'rgba(201,168,76,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <CheckCircle2 size={36} color="#C9A84C" strokeWidth={1.5} />
        </div>
        <div style={{ position: 'absolute', inset: -8, borderRadius: '50%', border: '1.5px solid rgba(201,168,76,0.25)' }} />
      </div>
      <p style={{ fontFamily: '"Playfair Display",serif', fontSize: 20, fontWeight: 700, color: '#F5F0E8', marginBottom: 8, textAlign: 'center' }}>Réservation confirmée</p>
      <p style={{ fontSize: 13, color: 'rgba(245,240,232,0.5)', marginBottom: 28, textAlign: 'center', lineHeight: 1.5 }}>Khalid Mansouri vous attend le 15 avril à 10h00</p>
      <div style={{ background: '#161616', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: '14px 18px', width: '100%', marginBottom: 16 }}>
        {[
          { icon: <Scissors size={13} />, label: 'Service', val: 'Dégradé Classique' },
          { icon: <Clock size={13} />, label: 'Durée', val: '30 min' },
          { icon: <CreditCard size={13} />, label: 'Prix', val: '40 MAD' },
        ].map(r => (
          <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'rgba(245,240,232,0.45)' }}>{r.icon}{r.label}</span>
            <span style={{ fontSize: 12, fontWeight: 500, color: '#F5F0E8' }}>{r.val}</span>
          </div>
        ))}
      </div>
      <div style={{ background: 'linear-gradient(135deg, #25D366, #1da851)', borderRadius: 14, padding: '14px 20px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#fff' }}>
        <MessageCircle size={15} /> Contacter via WhatsApp
      </div>
    </div>
  )
}

const SCREENS = [PhoneHome, PhoneProfile, PhoneBooking, PhoneConfirm]

export default function Demo() {
  const [step, setStep] = useState(0)

  const prev = () => setStep(s => Math.max(0, s - 1))
  const next = () => setStep(s => Math.min(SCREENS.length - 1, s + 1))

  const Screen = SCREENS[step]

  return (
    <div style={{ minHeight: '100vh', background: '#111', fontFamily: '"DM Sans",sans-serif', color: '#F5F0E8' }}>

      {/* Nav */}
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 24px', background: 'rgba(13,13,13,0.9)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <span style={{ fontFamily: '"Playfair Display",serif', fontSize: 20, fontWeight: 700 }}>Wach<span style={{ color: '#C9A84C' }}>Cut</span></span>
        <Link to="/rejoindre" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: '#C9A84C', textDecoration: 'none', border: '1px solid rgba(201,168,76,0.35)', borderRadius: 20, padding: '7px 16px' }}>
          Rejoindre <ArrowRight size={13} />
        </Link>
      </div>

      {/* Hero */}
      <div style={{ paddingTop: 80, paddingBottom: 60, textAlign: 'center', padding: '100px 24px 60px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.25)', borderRadius: 20, padding: '5px 14px', marginBottom: 24, fontSize: 11, fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', color: '#C9A84C' }}>
          <Zap size={11} /> Démo interactive
        </div>
        <h1 style={{ fontFamily: '"Playfair Display",serif', fontSize: 'clamp(28px,5vw,48px)', fontWeight: 800, lineHeight: 1.2, marginBottom: 16, maxWidth: 600, margin: '0 auto 16px' }}>
          L'expérience de réservation <em style={{ color: '#C9A84C', fontStyle: 'normal' }}>vue par votre client</em>
        </h1>
        <p style={{ fontSize: 15, color: 'rgba(245,240,232,0.55)', lineHeight: 1.6, maxWidth: 480, margin: '0 auto 40px' }}>
          Naviguez étape par étape dans le parcours de réservation qu'auront vos clients.
        </p>
      </div>

      {/* Phone + step controls */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 40, padding: '0 24px 80px' }}>

        {/* Step tabs */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
          {STEPS.map((s, i) => (
            <button
              key={s.id}
              onClick={() => setStep(i)}
              style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px', borderRadius: 20, border: `1px solid ${i === step ? 'rgba(201,168,76,0.5)' : 'rgba(255,255,255,0.08)'}`, background: i === step ? 'rgba(201,168,76,0.1)' : 'rgba(255,255,255,0.03)', color: i === step ? '#C9A84C' : 'rgba(245,240,232,0.45)', fontSize: 12, fontWeight: 600, cursor: 'pointer', transition: 'all .2s' }}
            >
              {s.icon} {s.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          {/* Prev */}
          <button onClick={prev} disabled={step === 0} style={{ width: 44, height: 44, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.04)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: step === 0 ? 'not-allowed' : 'pointer', opacity: step === 0 ? 0.3 : 1, color: '#F5F0E8', transition: 'all .2s' }}>
            <ChevronLeft size={18} />
          </button>

          {/* Phone frame */}
          <div style={{ width: 320, flexShrink: 0 }}>
            <div style={{ background: '#0a0a0a', borderRadius: 48, padding: 10, boxShadow: '0 0 0 1px rgba(255,255,255,0.06), 0 40px 100px rgba(0,0,0,0.8), 0 0 80px rgba(201,168,76,0.04)' }}>
              {/* Notch */}
              <div style={{ height: 10, display: 'flex', justifyContent: 'center', paddingTop: 4 }}>
                <div style={{ width: 80, height: 4, background: '#1a1a1a', borderRadius: 4 }} />
              </div>
              <div style={{ background: '#0D0D0D', borderRadius: 38, overflow: 'hidden', height: 650, position: 'relative' }}>
                {/* Status bar */}
                <div style={{ background: '#0D0D0D', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 22px 8px', position: 'sticky', top: 0, zIndex: 200 }}>
                  <span style={{ fontSize: 12, fontWeight: 600, color: '#F5F0E8' }}>9:41</span>
                  <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
                    <svg width="15" height="10" viewBox="0 0 15 10" fill="rgba(245,240,232,0.7)"><rect x="0" y="3" width="3" height="7" rx="0.5"/><rect x="4" y="2" width="3" height="8" rx="0.5"/><rect x="8" y="0" width="3" height="10" rx="0.5"/><rect x="12" y="0" width="3" height="10" rx="0.5" opacity="0.3"/></svg>
                    <svg width="15" height="11" viewBox="0 0 15 11" fill="rgba(245,240,232,0.7)"><rect x="0.5" y="0.5" width="12" height="10" rx="1.5" stroke="rgba(245,240,232,0.7)" strokeWidth="1" fill="none"/><rect x="13" y="3.5" width="2" height="4" rx="1" fill="rgba(245,240,232,0.7)"/><rect x="2" y="2" width="8" height="7" rx="0.5" fill="rgba(245,240,232,0.7)"/></svg>
                  </div>
                </div>
                {/* Screen content */}
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  style={{ position: 'absolute', top: 38, left: 0, right: 0, bottom: 0, overflowY: 'auto', overflowX: 'hidden' }}
                >
                  <Screen />
                </motion.div>
              </div>
            </div>
          </div>

          {/* Next */}
          <button onClick={next} disabled={step === STEPS.length - 1} style={{ width: 44, height: 44, borderRadius: '50%', border: '1px solid rgba(201,168,76,0.35)', background: 'rgba(201,168,76,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: step === STEPS.length - 1 ? 'not-allowed' : 'pointer', opacity: step === STEPS.length - 1 ? 0.3 : 1, color: '#C9A84C', transition: 'all .2s' }}>
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Step description */}
        <motion.div
          key={`desc-${step}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          style={{ textAlign: 'center', maxWidth: 400 }}
        >
          <p style={{ fontFamily: '"Playfair Display",serif', fontSize: 20, fontWeight: 700, color: '#F5F0E8', marginBottom: 8 }}>{STEPS[step].title}</p>
          <p style={{ fontSize: 14, color: 'rgba(245,240,232,0.5)', lineHeight: 1.6 }}>{STEPS[step].desc}</p>
        </motion.div>

        {/* Dot progress */}
        <div style={{ display: 'flex', gap: 8 }}>
          {STEPS.map((_, i) => (
            <button key={i} onClick={() => setStep(i)} style={{ width: i === step ? 24 : 8, height: 8, borderRadius: 4, background: i === step ? '#C9A84C' : 'rgba(255,255,255,0.12)', border: 'none', cursor: 'pointer', transition: 'all .3s', padding: 0 }} />
          ))}
        </div>
      </div>

      {/* Features grid */}
      <div style={{ padding: '60px 24px', background: '#0D0D0D' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <p style={{ textAlign: 'center', fontFamily: '"Playfair Display",serif', fontSize: 'clamp(22px,4vw,32px)', fontWeight: 700, marginBottom: 12 }}>Tout ce dont vous avez besoin</p>
          <p style={{ textAlign: 'center', fontSize: 14, color: 'rgba(245,240,232,0.5)', marginBottom: 48 }}>Pour gérer vos réservations sans effort.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
            {FEATURES.map(({ Icon, title, text }) => (
              <div key={title} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: '20px 20px 22px' }}>
                <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                  <Icon size={18} color="#C9A84C" strokeWidth={1.5} />
                </div>
                <p style={{ fontWeight: 700, fontSize: 14, marginBottom: 6, color: '#F5F0E8' }}>{title}</p>
                <p style={{ fontSize: 12, color: 'rgba(245,240,232,0.45)', lineHeight: 1.6 }}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div style={{ padding: '60px 24px', textAlign: 'center', background: 'linear-gradient(to bottom, #0D0D0D, #111)' }}>
        <p style={{ fontFamily: '"Playfair Display",serif', fontSize: 'clamp(22px,4vw,32px)', fontWeight: 700, marginBottom: 12 }}>Prêt à rejoindre WachCut ?</p>
        <p style={{ fontSize: 14, color: 'rgba(245,240,232,0.5)', marginBottom: 32 }}>Votre profil en ligne en moins de 24h.</p>
        <Link
          to="/rejoindre"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'linear-gradient(135deg, #C9A84C, #E8C96A)', color: '#0D0D0D', fontWeight: 800, fontSize: 15, padding: '16px 32px', borderRadius: 16, textDecoration: 'none', letterSpacing: '0.02em' }}
        >
          Rejoindre maintenant <ArrowRight size={16} />
        </Link>
      </div>

    </div>
  )
}
