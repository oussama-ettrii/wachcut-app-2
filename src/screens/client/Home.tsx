import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, MapPin, Star, Scissors, Home as HomeIcon, Map, Heart, LayoutGrid, ChevronRight, Sparkles } from 'lucide-react'
import { useBarbers } from '@/hooks/useBarbers'
import { avatarFor } from '@/lib/utils'
import type { Barber } from '@/types/database'

const DEMO: Barber[] = [
  { id: 'd1', name: 'Youssef Benaali',  city: 'Casablanca', neighborhood: 'Maarif',    phone: '0600000001', rating: 4.9, review_count: 134, price_from: 80,  booking_count: 12, is_active: true, created_at: '', gender: 'male',   photo_url: '/barber-youssef.jpg' },
  { id: 'd2', name: 'Khalid Moussaoui', city: 'Casablanca', neighborhood: 'Bourgogne', phone: '0600000002', rating: 5.0, review_count: 98,  price_from: 90,  booking_count: 8,  is_active: true, created_at: '', gender: 'male',   photo_url: '/barber-khalid.jpg'  },
  { id: 'd3', name: 'Amine Ouahbi',     city: 'Rabat',      neighborhood: 'Agdal',     phone: '0600000003', rating: 4.8, review_count: 76,  price_from: 70,  booking_count: 5,  is_active: true, created_at: '', gender: 'male',   photo_url: '/barber-amine.jpg'   },
  { id: 'd4', name: 'Saad El Idrissi',  city: 'Marrakech',  neighborhood: 'Guéliz',    phone: '0600000004', rating: 4.7, review_count: 54,  price_from: 60,  booking_count: 3,  is_active: true, created_at: '', gender: 'male',   photo_url: '/barber-saad.jpg'    },
  { id: 'd5', name: 'Nadia Benali',     city: 'Casablanca', neighborhood: 'Maarif',    phone: '0600000005', rating: 4.9, review_count: 89,  price_from: 120, booking_count: 18, is_active: true, created_at: '', gender: 'female', photo_url: '/barber-nadia.jpg'   },
  { id: 'd6', name: 'Salma Tahiri',     city: 'Rabat',      neighborhood: 'Hay Riad',  phone: '0600000006', rating: 4.8, review_count: 67,  price_from: 100, booking_count: 11, is_active: true, created_at: '', gender: 'female', photo_url: '/barber-salma.jpg'   },
]

const CITY_FILTERS = ['Tous', 'Casablanca', 'Rabat', 'Marrakech', 'Tanger']

/* ── Theme tokens per gender mode ── */
const THEME = {
  male: {
    accent:      '#C9A84C',
    accentDim:   'rgba(201,168,76,0.10)',
    accentBorder:'rgba(201,168,76,0.28)',
    accentGlow:  'rgba(201,168,76,0.15)',
    headerBg:    'linear-gradient(160deg,#1a1205 0%,#120f08 40%,#090909 100%)',
    filterBg:    'rgba(201,168,76,0.12)',
    filterBorder:'rgba(201,168,76,0.3)',
    labelColor:  '#C9A84C',
  },
  female: {
    accent:      '#E87FA0',
    accentDim:   'rgba(232,127,160,0.10)',
    accentBorder:'rgba(232,127,160,0.28)',
    accentGlow:  'rgba(232,127,160,0.15)',
    headerBg:    'linear-gradient(160deg,#1a0a10 0%,#12080d 40%,#090909 100%)',
    filterBg:    'rgba(232,127,160,0.12)',
    filterBorder:'rgba(232,127,160,0.3)',
    labelColor:  '#E87FA0',
  },
}

const greeting = () => {
  const h = new Date().getHours()
  if (h >= 5  && h < 12) return 'Sbaah lkhir'
  if (h >= 12 && h < 17) return 'Bon après-midi'
  if (h >= 17 && h < 21) return 'Bonsoir'
  return 'Salam'
}

export default function Home() {
  const navigate = useNavigate()
  const { barbers: live, loading } = useBarbers()
  const [genderTab, setGenderTab] = useState<'male' | 'female'>('male')
  const [cityFilter, setCityFilter] = useState('Tous')
  const [search, setSearch] = useState('')

  const theme = THEME[genderTab]

  const source = live.length > 0 ? live : DEMO
  const visible = useMemo(() => source.filter(b => {
    const genderMatch = b.gender ? b.gender === genderTab : genderTab === 'male'
    const cityMatch   = cityFilter === 'Tous' || b.city === cityFilter
    const searchMatch = !search || b.name.toLowerCase().includes(search.toLowerCase()) || b.city.toLowerCase().includes(search.toLowerCase())
    return genderMatch && cityMatch && searchMatch
  }), [source, genderTab, cityFilter, search])

  return (
    <div style={{ background: '#080808', minHeight: '100vh', display: 'flex', justifyContent: 'center', transition: 'background .5s' }}>
      <div style={{ width: '100%', maxWidth: 430, display: 'flex', flexDirection: 'column', position: 'relative' }}>

        {/* ─── HEADER ─── */}
        <motion.div
          animate={{ background: theme.headerBg }}
          transition={{ duration: 0.5 }}
          style={{ position: 'relative', overflow: 'hidden', padding: '52px 22px 26px', borderBottom: '1px solid rgba(255,255,255,0.07)' }}
        >
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'var(--zellige)', pointerEvents: 'none' }} />
          <motion.div
            animate={{ background: `radial-gradient(circle, ${theme.accentGlow.replace('0.15', '0.12')} 0%, transparent 60%)` }}
            transition={{ duration: 0.5 }}
            style={{ position: 'absolute', top: -100, right: -60, width: 380, height: 380, borderRadius: '50%', pointerEvents: 'none' }}
          />

          {/* Logo row */}
          <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
            <div style={{ fontFamily: '"Playfair Display",serif', fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em', color: '#F5F0E8' }}>
              Wach<motion.span animate={{ color: theme.accent }} transition={{ duration: 0.5 }} style={{ textShadow: `0 0 24px ${theme.accentGlow}` }}>Cut</motion.span>
            </div>
            <motion.div whileTap={{ scale: 0.9 }}
              style={{ width: 38, height: 38, borderRadius: 12, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
              <LayoutGrid size={16} color="rgba(245,240,232,0.5)" />
            </motion.div>
          </div>

          {/* Heading */}
          <div style={{ position: 'relative', zIndex: 1, marginBottom: 18 }}>
            <p style={{ fontSize: 13, fontWeight: 500, color: 'rgba(245,240,232,0.5)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 6 }}>{greeting()}</p>
            <h1 style={{ fontFamily: '"Playfair Display",serif', fontSize: 26, fontWeight: 800, lineHeight: 1.25, color: '#F5F0E8', margin: 0, letterSpacing: '-0.01em' }}>
              Trouve ton{' '}
              {genderTab === 'male' ? 'coiffeur' : 'salon'}<br />
              <motion.span animate={{ color: theme.accent }} transition={{ duration: 0.5 }}>idéal au Maroc</motion.span>
            </h1>
          </div>

          {/* ── GENDER TABS ── */}
          <motion.div
            style={{ position: 'relative', zIndex: 1, display: 'flex', gap: 8, padding: 4, borderRadius: 18, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', marginBottom: 16 }}
          >
            {([
              { id: 'male'   as const, label: 'Coiffeurs Hommes', Icon: Scissors },
              { id: 'female' as const, label: 'Salons Femmes',    Icon: Sparkles },
            ]).map(({ id, label, Icon }) => (
              <motion.button
                key={id}
                whileTap={{ scale: 0.96 }}
                onClick={() => { setGenderTab(id); setCityFilter('Tous') }}
                animate={{
                  background: genderTab === id ? THEME[id].accentDim : 'transparent',
                  borderColor: genderTab === id ? THEME[id].accentBorder : 'transparent',
                  color: genderTab === id ? THEME[id].accent : 'rgba(245,240,232,0.4)',
                }}
                transition={{ duration: 0.3 }}
                style={{ flex: 1, padding: '10px 0', borderRadius: 14, fontSize: 13, fontWeight: 700, fontFamily: '"DM Sans",sans-serif', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, border: '1px solid transparent' }}
              >
                <Icon size={14} strokeWidth={2} />
                {label}
              </motion.button>
            ))}
          </motion.div>

          {/* Search */}
          <div style={{ position: 'relative', zIndex: 1 }}>
            <motion.div
              animate={{ borderColor: theme.accentBorder.replace('0.28', '0.2') }}
              transition={{ duration: 0.5 }}
              style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '13px 16px', borderRadius: 16, background: 'rgba(255,255,255,0.03)', border: '1px solid' }}
            >
              <Search size={15} color={theme.accent} style={{ opacity: 0.7, flexShrink: 0 }} />
              <input
                style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: 14, color: '#F5F0E8', fontFamily: '"DM Sans",sans-serif' }}
                placeholder={genderTab === 'male' ? 'Coiffeur, ville, quartier…' : 'Salon, ville, quartier…'}
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              {search && (
                <button onClick={() => setSearch('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(245,240,232,0.3)', fontSize: 18, lineHeight: 1, padding: 0 }}>×</button>
              )}
            </motion.div>
          </div>
        </motion.div>

        {/* ─── CITY FILTERS ─── */}
        <div style={{ display: 'flex', gap: 8, padding: '14px 22px 8px', overflowX: 'auto' }}>
          {CITY_FILTERS.map((f, i) => (
            <motion.button
              key={f}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0,
                background: cityFilter === f ? theme.accentDim : 'rgba(255,255,255,0.03)',
                color: cityFilter === f ? theme.accent : 'rgba(245,240,232,0.45)',
                borderColor: cityFilter === f ? theme.accentBorder : 'rgba(255,255,255,0.06)',
              }}
              transition={{ delay: i * 0.04, duration: 0.25 }}
              whileTap={{ scale: 0.93 }}
              onClick={() => setCityFilter(f)}
              style={{ flexShrink: 0, padding: '8px 16px', borderRadius: 40, fontSize: 12, fontWeight: 600, fontFamily: '"DM Sans",sans-serif', cursor: 'pointer', border: '1px solid' }}
            >{f}</motion.button>
          ))}
        </div>

        {/* ─── SECTION LABEL ─── */}
        <div style={{ padding: '10px 22px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <motion.span animate={{ color: theme.accent }} transition={{ duration: 0.5 }}
            style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
            {genderTab === 'male' ? 'Coiffeurs disponibles' : 'Salons disponibles'}
          </motion.span>
          <span style={{ fontSize: 11, color: 'rgba(245,240,232,0.35)', display: 'flex', alignItems: 'center', gap: 3 }}>
            {visible.length} résultats <ChevronRight size={12} />
          </span>
        </div>

        {/* ─── BARBER CARDS ─── */}
        <div style={{ display: 'flex', gap: 14, padding: '0 22px', overflowX: 'auto', paddingBottom: 130 }}>
          <AnimatePresence mode="popLayout">
            {loading
              ? [1, 2, 3].map(i => (
                  <div key={i} style={{ flexShrink: 0, width: 180, borderRadius: 22, overflow: 'hidden', background: '#111', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ height: 140, background: '#1a1a1a', animation: 'pulse 1.4s ease-in-out infinite' }} />
                    <div style={{ padding: '12px 14px' }}>
                      <div style={{ height: 12, background: '#222', borderRadius: 6, marginBottom: 8, width: '70%', animation: 'pulse 1.4s ease-in-out infinite' }} />
                      <div style={{ height: 10, background: '#1e1e1e', borderRadius: 6, width: '45%', animation: 'pulse 1.4s ease-in-out infinite' }} />
                    </div>
                  </div>
                ))
              : visible.length === 0
              ? (
                  <motion.div
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    style={{ width: '100%', padding: '60px 0', textAlign: 'center', color: 'rgba(245,240,232,0.3)', fontSize: 13 }}>
                    Aucun {genderTab === 'male' ? 'coiffeur' : 'salon'} trouvé
                  </motion.div>
                )
              : visible.map((barber, i) => (
                  <motion.div
                    key={barber.id}
                    layout
                    initial={{ opacity: 0, y: 32 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.93 }}
                    transition={{ delay: i * 0.07, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => navigate(`/shop/${barber.id}`)}
                    style={{ flexShrink: 0, width: 180, borderRadius: 22, overflow: 'hidden', cursor: 'pointer', background: '#111', border: '1px solid rgba(255,255,255,0.07)', boxShadow: '0 8px 32px rgba(0,0,0,0.4)' }}
                  >
                    {/* Photo */}
                    <div style={{ height: 148, overflow: 'hidden', position: 'relative', background: '#1a1a1a' }}>
                      <img
                        src={avatarFor(barber.photo_url, barber.gender)}
                        alt={barber.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
                      />
                      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 50%, rgba(8,8,8,0.85) 100%)' }} />
                      {/* Gender badge */}
                      {barber.gender === 'female' && (
                        <div style={{ position: 'absolute', top: 10, left: 10, display: 'flex', alignItems: 'center', gap: 4, background: 'rgba(232,127,160,0.15)', border: '1px solid rgba(232,127,160,0.3)', borderRadius: 8, padding: '3px 7px', backdropFilter: 'blur(8px)' }}>
                          <Sparkles size={9} color="#E87FA0" />
                          <span style={{ fontSize: 9, fontWeight: 700, color: '#E87FA0', letterSpacing: '0.06em' }}>FEMME</span>
                        </div>
                      )}
                      {/* Rating */}
                      <div style={{ position: 'absolute', top: 10, right: 10, display: 'flex', alignItems: 'center', gap: 3, background: 'rgba(0,0,0,0.7)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, padding: '3px 7px', backdropFilter: 'blur(8px)' }}>
                        <Star size={10} style={{ fill: '#C9A84C', color: '#C9A84C' }} />
                        <span style={{ fontSize: 11, fontWeight: 700, color: '#F5F0E8' }}>{barber.rating}</span>
                      </div>
                    </div>

                    {/* Info */}
                    <div style={{ padding: '12px 14px 14px' }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: '#F5F0E8', marginBottom: 4, letterSpacing: '-0.01em' }}>{barber.name}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: 'rgba(245,240,232,0.45)', marginBottom: 10 }}>
                        <MapPin size={10} />
                        {barber.neighborhood}, {barber.city}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 10, fontWeight: 600, color: '#25D366' }}>
                          <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#25D366', display: 'inline-block', flexShrink: 0 }} />
                          Disponible
                        </div>
                        <motion.div animate={{ color: barber.gender === 'female' ? '#E87FA0' : '#C9A84C' }} transition={{ duration: 0.4 }}
                          style={{ fontSize: 12, fontWeight: 700 }}>
                          {barber.price_from}<span style={{ fontSize: 10, fontWeight: 400, color: 'rgba(245,240,232,0.35)' }}> MAD</span>
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                ))
            }
          </AnimatePresence>
        </div>

        {/* ─── BOTTOM NAV ─── */}
        <nav style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 430, zIndex: 50, background: 'rgba(8,8,8,0.94)', borderTop: '1px solid rgba(255,255,255,0.06)', backdropFilter: 'blur(20px)' }}>
          <div style={{ display: 'flex', paddingBottom: 8 }}>
            {[
              { Icon: HomeIcon, label: 'Accueil', active: true  },
              { Icon: Map,      label: 'Carte',   active: false },
              { Icon: Scissors, label: 'Réserver', active: false },
              { Icon: Heart,    label: 'Favoris', active: false },
            ].map(({ Icon, label, active }) => (
              <button key={label} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, padding: '12px 0 6px', background: 'transparent', border: 'none', cursor: 'pointer', color: active ? theme.accent : 'rgba(245,240,232,0.28)', fontFamily: '"DM Sans",sans-serif', fontSize: 10, fontWeight: 600, transition: 'color .3s' }}>
                <Icon size={20} strokeWidth={active ? 2 : 1.5} />
                {label}
              </button>
            ))}
          </div>
        </nav>

        <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}`}</style>
      </div>
    </div>
  )
}
