import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronLeft, Star, MapPin, Clock, CheckCircle, CalendarCheck,
  Scissors, Sparkles, ImageIcon, MessageSquare, Info, Share2,
  Heart, ChevronRight, BadgeCheck,
} from 'lucide-react'
import { useBarber } from '@/hooks/useBarbers'
import { useServices } from '@/hooks/useServices'
import { avatarFor } from '@/lib/utils'
import type { Barber } from '@/types/database'

/* ── Demo fallback data ─────────────────────────────────────── */
const DEMO_BARBERS: Barber[] = [
  { id: 'd1', name: 'Youssef Benaali',  city: 'Casablanca', neighborhood: 'Maarif',    phone: '0600000001', rating: 4.9, review_count: 134, price_from: 80,  booking_count: 12, is_active: true, created_at: '', gender: 'male',   photo_url: '/barber-youssef.jpg' },
  { id: 'd2', name: 'Khalid Moussaoui', city: 'Casablanca', neighborhood: 'Bourgogne', phone: '0600000002', rating: 5.0, review_count: 98,  price_from: 90,  booking_count: 8,  is_active: true, created_at: '', gender: 'male',   photo_url: '/barber-khalid.jpg'  },
  { id: 'd3', name: 'Amine Ouahbi',     city: 'Rabat',      neighborhood: 'Agdal',     phone: '0600000003', rating: 4.8, review_count: 76,  price_from: 70,  booking_count: 5,  is_active: true, created_at: '', gender: 'male',   photo_url: '/barber-amine.jpg'   },
  { id: 'd4', name: 'Saad El Idrissi',  city: 'Marrakech',  neighborhood: 'Guéliz',    phone: '0600000004', rating: 4.7, review_count: 54,  price_from: 60,  booking_count: 3,  is_active: true, created_at: '', gender: 'male',   photo_url: '/barber-saad.jpg'    },
  { id: 'd5', name: 'Nadia Benali',     city: 'Casablanca', neighborhood: 'Maarif',    phone: '0600000005', rating: 4.9, review_count: 89,  price_from: 120, booking_count: 18, is_active: true, created_at: '', gender: 'female', photo_url: '/barber-nadia.jpg'   },
  { id: 'd6', name: 'Salma Tahiri',     city: 'Rabat',      neighborhood: 'Hay Riad',  phone: '0600000006', rating: 4.8, review_count: 67,  price_from: 100, booking_count: 11, is_active: true, created_at: '', gender: 'female', photo_url: '/barber-salma.jpg'   },
]

const DEMO_SVCS_M = [
  { id: 's1', barber_id: '', name: 'Coupe Classique',       duration_min: 30, price: 80  },
  { id: 's2', barber_id: '', name: 'Fondu & Dégradé',       duration_min: 45, price: 100 },
  { id: 's3', barber_id: '', name: 'Taille de Barbe',        duration_min: 20, price: 50  },
  { id: 's4', barber_id: '', name: 'Barbe + Coupe Complète', duration_min: 60, price: 130 },
  { id: 's5', barber_id: '', name: 'Soin Cuir Chevelu',      duration_min: 25, price: 70  },
]
const DEMO_SVCS_F = [
  { id: 'f1', barber_id: '', name: 'Coupe & Brushing',     duration_min: 45,  price: 120 },
  { id: 'f2', barber_id: '', name: 'Coloration Complète',  duration_min: 90,  price: 280 },
  { id: 'f3', barber_id: '', name: 'Mèches & Balayage',    duration_min: 120, price: 350 },
  { id: 'f4', barber_id: '', name: 'Soin Kératine',        duration_min: 90,  price: 300 },
  { id: 'f5', barber_id: '', name: 'Lissage Brésilien',    duration_min: 120, price: 350 },
]

const GALLERY_M = [
  '/gallery-m-1.jpg',
  '/gallery-m-2.jpg',
  '/gallery-m-3.jpg',
  '/gallery-m-4.jpg',
  '/gallery-m-5.jpg',
  '/gallery-m-6.jpg',
]
const GALLERY_F = [
  '/gallery-f-1.jpg',
  '/gallery-f-2.jpg',
  '/gallery-f-3.jpg',
  '/gallery-f-4.jpg',
  '/gallery-f-5.jpg',
  '/gallery-f-6.jpg',
]

/* Shop hero images — interior shots, per barber ID and gender */
const SHOP_HERO_M: Record<string, string> = {
  d1: '/shop-hero-male-2.jpg',
  d2: '/shop-hero-male-1.jpg',
  d3: '/shop-hero-male-3.jpg',
  d4: '/shop-hero-male-1.jpg',
}
const SHOP_HERO_F: Record<string, string> = {
  d5: '/shop-hero-female-1.jpg',
  d6: '/shop-hero-female-2.jpg',
}
function shopHeroFor(id: string, gender?: string) {
  if (gender === 'female') return SHOP_HERO_F[id] ?? '/shop-hero-female-3.jpg'
  return SHOP_HERO_M[id] ?? '/shop-hero-male-2.jpg'
}

const REVIEWS_MAP: Record<string, { author: string; stars: number; text: string; ago: string }[]> = {
  d1: [
    { author: 'Reda M.',    stars: 5, text: 'Youssef kaydaber f coupe dial fondu machi 3adi — dima khrej men 3ando satisfied. Meilleur coiffeur du Maarif !', ago: 'Il y a 2 jours' },
    { author: 'Iliass B.',  stars: 5, text: 'Très propre, très précis. Il écoute exactement ce que tu veux et le réalise à la perfection.', ago: 'Il y a 1 semaine' },
    { author: 'Hamza T.',   stars: 4, text: 'Bon rapport qualité-prix, ambiance sympa. Je recommande à tous mes amis de Casa.', ago: 'Il y a 2 semaines' },
  ],
  d2: [
    { author: 'Younes A.',  stars: 5, text: 'Khalid walo, sir dima hna — 3 ans que je viens chez lui, jamais déçu. Meilleure coupe dégradée de Bourgogne !', ago: 'Il y a 3 jours' },
    { author: 'Adam R.',    stars: 5, text: 'Un artiste. Ponctuel, soigné, et il connaît les dernières tendances. Note parfaite méritée.', ago: 'Il y a 1 semaine' },
    { author: 'Samir K.',   stars: 5, text: 'Le seul coiffeur à qui je fais confiance pour ma barbe et ma coupe en même temps.', ago: 'Il y a 3 semaines' },
  ],
  d3: [
    { author: 'Othmane Z.', stars: 5, text: "Il m'a sauvé avant mon mariage — résultat impeccable, il comprend exactement le style que tu décris.", ago: 'Il y a 1 jour' },
    { author: 'Nabil H.',   stars: 4, text: 'Très professionnel à Agdal, prix raisonnables et atmosphère calme. Mon coiffeur fixe depuis 2 ans.', ago: 'Il y a 2 semaines' },
    { author: 'Karim L.',   stars: 5, text: 'Coupe nette, barbe parfaite, et il reste toujours à l\'heure. Rare et précieux à Rabat !', ago: 'Il y a 1 mois' },
  ],
  d4: [
    { author: 'Zakaria M.', stars: 5, text: 'Le meilleur du Guéliz — son fondu est clean comme jamais. Je viens de Marrakech juste pour lui.', ago: 'Il y a 4 jours' },
    { author: 'Bilal O.',   stars: 4, text: 'Bonne expérience, travaille vite sans sacrifier la qualité. À recommander absolument.', ago: 'Il y a 2 semaines' },
    { author: 'Taha F.',    stars: 5, text: 'Les techniques dial skin fade li ma kaynach 3and ghiro f Marrakech. Niveau international !', ago: 'Il y a 1 mois' },
  ],
  d5: [
    { author: 'Salma R.',   stars: 5, text: 'Une vraie artiste — mon brushing a tenu 4 jours ! Elle écoute, conseille, et ne force jamais.', ago: 'Il y a 1 jour' },
    { author: 'Imane K.',   stars: 5, text: 'Enfin un salon féminin premium à Casablanca. Des couleurs incroyables, je ne vais plus ailleurs.', ago: 'Il y a 5 jours' },
    { author: 'Dounia A.',  stars: 4, text: 'Très à l\'écoute, ambiance élégante. Elle m\'a conseillé un balayage qui me va parfaitement.', ago: 'Il y a 3 semaines' },
  ],
  d6: [
    { author: 'Hind M.',    stars: 5, text: 'Magique avec le lissage — mes cheveux n\'ont jamais été aussi soyeux. Je reviens chaque mois !', ago: 'Il y a 2 jours' },
    { author: 'Rania B.',   stars: 5, text: 'Meilleure expérience salon à Rabat. Elle prend le temps, explique chaque étape, résultat bluffant.', ago: 'Il y a 1 semaine' },
    { author: 'Fatima Z.',  stars: 4, text: 'Très professionnelle, salon propre et bien décoré à Hay Riad. La kératine a changé ma vie !', ago: 'Il y a 2 semaines' },
  ],
}

/* ── Theme tokens ───────────────────────────────────────────── */
const THEME = {
  male: {
    accent: '#C9A84C',
    accentDim: 'rgba(201,168,76,0.12)',
    accentBorder: 'rgba(201,168,76,0.28)',
    accentGlow: 'rgba(201,168,76,0.18)',
    label: 'Barbershop',
    BookLabel: 'Réserver maintenant',
  },
  female: {
    accent: '#E87FA0',
    accentDim: 'rgba(232,127,160,0.12)',
    accentBorder: 'rgba(232,127,160,0.28)',
    accentGlow: 'rgba(232,127,160,0.18)',
    label: 'Salon Femme',
    BookLabel: 'Prendre rendez-vous',
  },
}

type Tab = 'services' | 'galerie' | 'avis' | 'infos'

export default function ShopProfile() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const { barber: live, loading } = useBarber(id ?? '')
  const { services: liveSvcs } = useServices(id ?? '')

  const [activeTab, setActiveTab] = useState<Tab>('services')
  const [liked, setLiked] = useState(false)

  /* ── resolve barber (live or demo) ── */
  const barber: Barber | null = live ?? (
    id?.startsWith('d') ? DEMO_BARBERS.find(b => b.id === id) ?? null : null
  )

  if (loading) return <LoadingScreen />
  if (!barber)  return <NotFoundScreen onBack={() => navigate(-1)} />

  const isFemale = barber.gender === 'female'
  const theme    = isFemale ? THEME.female : THEME.male
  const services = liveSvcs.length > 0 ? liveSvcs : (isFemale ? DEMO_SVCS_F : DEMO_SVCS_M)
  const gallery  = isFemale ? GALLERY_F : GALLERY_M
  const reviews  = REVIEWS_MAP[barber.id] ?? REVIEWS_MAP['d1']
  const staffImg = avatarFor(barber.photo_url, barber.gender)
  const heroImg  = shopHeroFor(barber.id, barber.gender)

  /* ── booking count label ── */
  const bookedLabel = barber.booking_count >= 10
    ? `${barber.booking_count} réservations cette semaine`
    : 'Disponible aujourd\'hui'

  return (
    <div style={{ background: '#0A0A0A', minHeight: '100vh', display: 'flex', justifyContent: 'center' }}>
      <div style={{ width: '100%', maxWidth: 430, position: 'relative', paddingBottom: 100 }}>

        {/* ─── HERO ─── */}
        <div style={{ position: 'relative', height: 320, overflow: 'hidden' }}>
          <img
            src={heroImg}
            alt={barber.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
          />
          {/* gradient overlay */}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, transparent 35%, rgba(10,10,10,0.92) 80%, #0A0A0A 100%)' }} />

          {/* back + share buttons */}
          <div style={{ position: 'absolute', top: 52, left: 0, right: 0, display: 'flex', justifyContent: 'space-between', padding: '0 16px', zIndex: 10 }}>
            <motion.button
              whileTap={{ scale: 0.88 }}
              onClick={() => navigate(-1)}
              style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
            >
              <ChevronLeft size={20} color="#F5F0E8" />
            </motion.button>
            <div style={{ display: 'flex', gap: 10 }}>
              <motion.button
                whileTap={{ scale: 0.88 }}
                onClick={() => setLiked(v => !v)}
                style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
              >
                <Heart size={18} color={liked ? '#E87FA0' : '#F5F0E8'} style={{ fill: liked ? '#E87FA0' : 'none' }} />
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.88 }}
                style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
              >
                <Share2 size={17} color="#F5F0E8" />
              </motion.button>
            </div>
          </div>

          {/* type badge on hero */}
          <div style={{ position: 'absolute', bottom: 80, left: 22, display: 'flex', alignItems: 'center', gap: 5, background: isFemale ? 'rgba(232,127,160,0.15)' : 'rgba(201,168,76,0.15)', border: `1px solid ${theme.accentBorder}`, borderRadius: 20, padding: '5px 12px', backdropFilter: 'blur(12px)' }}>
            {isFemale ? <Sparkles size={11} color={theme.accent} /> : <Scissors size={11} color={theme.accent} />}
            <span style={{ fontSize: 11, fontWeight: 700, color: theme.accent, letterSpacing: '0.06em' }}>{theme.label.toUpperCase()}</span>
          </div>
        </div>

        {/* ─── SHOP INFO ─── */}
        <div style={{ padding: '0 22px', marginTop: -10 }}>

          {/* name + verified */}
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 8 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <h1 style={{ fontFamily: '"Playfair Display",serif', fontSize: 24, fontWeight: 800, color: '#F5F0E8', margin: 0, letterSpacing: '-0.01em' }}>
                  {barber.name}
                </h1>
                <BadgeCheck size={20} color="#4FA3E0" style={{ flexShrink: 0 }} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 5, fontSize: 12, color: 'rgba(245,240,232,0.5)' }}>
                <MapPin size={12} />
                <span>{barber.neighborhood}, {barber.city}</span>
              </div>
            </div>
            {/* rating pill */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', background: theme.accentDim, border: `1px solid ${theme.accentBorder}`, borderRadius: 14, padding: '8px 14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Star size={13} style={{ fill: theme.accent, color: theme.accent }} />
                <span style={{ fontSize: 16, fontWeight: 800, color: theme.accent }}>{barber.rating}</span>
              </div>
              <span style={{ fontSize: 10, color: 'rgba(245,240,232,0.4)', marginTop: 2 }}>{barber.review_count} avis</span>
            </div>
          </div>

          {/* status badges */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 18 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, background: 'rgba(37,211,102,0.1)', border: '1px solid rgba(37,211,102,0.25)', borderRadius: 20, padding: '5px 12px' }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#25D366', display: 'inline-block', flexShrink: 0 }} />
              <span style={{ fontSize: 11, fontWeight: 600, color: '#25D366' }}>Ouvert maintenant</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20, padding: '5px 12px' }}>
              <Clock size={11} color="rgba(245,240,232,0.5)" />
              <span style={{ fontSize: 11, color: 'rgba(245,240,232,0.5)' }}>09:00 – 20:00</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, background: theme.accentDim, border: `1px solid ${theme.accentBorder}`, borderRadius: 20, padding: '5px 12px' }}>
              <CalendarCheck size={11} color={theme.accent} />
              <span style={{ fontSize: 11, fontWeight: 600, color: theme.accent }}>{bookedLabel}</span>
            </div>
          </div>

          {/* price strip */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#131313', borderRadius: 16, padding: '14px 18px', marginBottom: 22, border: '1px solid rgba(255,255,255,0.06)' }}>
            <div>
              <div style={{ fontSize: 11, color: 'rgba(245,240,232,0.4)', marginBottom: 3 }}>À partir de</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 3 }}>
                <span style={{ fontFamily: '"Playfair Display",serif', fontSize: 26, fontWeight: 800, color: theme.accent }}>{barber.price_from}</span>
                <span style={{ fontSize: 13, color: 'rgba(245,240,232,0.5)' }}>MAD</span>
              </div>
            </div>
            <div style={{ height: 36, width: 1, background: 'rgba(255,255,255,0.06)' }} />
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 11, color: 'rgba(245,240,232,0.4)', marginBottom: 3 }}>Réservations</div>
              <div style={{ fontSize: 20, fontWeight: 800, color: '#F5F0E8' }}>{barber.booking_count}</div>
            </div>
            <div style={{ height: 36, width: 1, background: 'rgba(255,255,255,0.06)' }} />
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 11, color: 'rgba(245,240,232,0.4)', marginBottom: 3 }}>Satisfaction</div>
              <div style={{ fontSize: 20, fontWeight: 800, color: '#25D366' }}>98%</div>
            </div>
          </div>

          {/* ─── OUR STAFF section ─── */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#F5F0E8' }}>Notre équipe</span>
              <span style={{ fontSize: 11, color: 'rgba(245,240,232,0.3)', display: 'flex', alignItems: 'center', gap: 2 }}>
                1 membre <ChevronRight size={12} />
              </span>
            </div>
            <motion.div
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate(`/book/${barber.id}`)}
              style={{ display: 'flex', alignItems: 'center', gap: 14, background: '#131313', borderRadius: 18, padding: '14px 16px', border: `1px solid ${theme.accentBorder}`, cursor: 'pointer' }}
            >
              <div style={{ width: 56, height: 56, borderRadius: 18, overflow: 'hidden', flexShrink: 0, border: `2px solid ${theme.accent}` }}>
                <img src={staffImg} alt={barber.name} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#F5F0E8', marginBottom: 3 }}>{barber.name}</div>
                <div style={{ fontSize: 11, color: 'rgba(245,240,232,0.45)' }}>
                  {isFemale ? 'Styliste & Coloriste' : 'Barbier Expert'}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
                  <Star size={10} style={{ fill: '#C9A84C', color: '#C9A84C' }} />
                  <span style={{ fontSize: 11, fontWeight: 600, color: '#C9A84C' }}>{barber.rating}</span>
                  <span style={{ fontSize: 10, color: 'rgba(245,240,232,0.3)' }}>· {barber.review_count} avis</span>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <div style={{ background: theme.accentDim, border: `1px solid ${theme.accentBorder}`, borderRadius: 10, padding: '6px 12px', fontSize: 11, fontWeight: 700, color: theme.accent }}>
                  Réserver
                </div>
              </div>
            </motion.div>
          </div>

          {/* ─── TABS ─── */}
          <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid rgba(255,255,255,0.07)', marginBottom: 20 }}>
            {([
              { key: 'services' as Tab, label: 'Services',  Icon: isFemale ? Sparkles : Scissors },
              { key: 'galerie'  as Tab, label: 'Galerie',   Icon: ImageIcon },
              { key: 'avis'     as Tab, label: 'Avis',      Icon: MessageSquare },
              { key: 'infos'    as Tab, label: 'Infos',     Icon: Info },
            ] as { key: Tab; label: string; Icon: React.ElementType }[]).map(({ key, label, Icon }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                style={{ flex: 1, padding: '10px 0', background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, position: 'relative' }}
              >
                <Icon size={15} color={activeTab === key ? theme.accent : 'rgba(245,240,232,0.3)'} />
                <span style={{ fontSize: 10, fontWeight: 600, color: activeTab === key ? theme.accent : 'rgba(245,240,232,0.3)', letterSpacing: '0.04em' }}>{label}</span>
                {activeTab === key && (
                  <motion.div layoutId="tab-indicator" style={{ position: 'absolute', bottom: -1, left: 8, right: 8, height: 2, borderRadius: 2, background: theme.accent }} />
                )}
              </button>
            ))}
          </div>

          {/* ─── TAB CONTENT ─── */}
          <AnimatePresence mode="wait">
            {activeTab === 'services' && (
              <motion.div key="services" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {services.map((svc, i) => (
                    <motion.div
                      key={svc.id}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      whileTap={{ scale: 0.985 }}
                      onClick={() => navigate(`/book/${barber.id}`)}
                      style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#111', borderRadius: 16, padding: '14px 16px', border: '1px solid rgba(255,255,255,0.06)', cursor: 'pointer' }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{ width: 40, height: 40, borderRadius: 12, background: theme.accentDim, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          {isFemale ? <Sparkles size={16} color={theme.accent} /> : <Scissors size={16} color={theme.accent} />}
                        </div>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 600, color: '#F5F0E8', marginBottom: 3 }}>{svc.name}</div>
                          <div style={{ fontSize: 11, color: 'rgba(245,240,232,0.4)', display: 'flex', alignItems: 'center', gap: 3 }}>
                            <Clock size={10} />
                            {svc.duration_min} min
                          </div>
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span style={{ fontSize: 15, fontWeight: 700, color: theme.accent }}>{svc.price} <span style={{ fontSize: 11, fontWeight: 400, color: 'rgba(245,240,232,0.4)' }}>MAD</span></span>
                        <ChevronRight size={14} color="rgba(245,240,232,0.25)" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'galerie' && (
              <motion.div key="galerie" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6, borderRadius: 16, overflow: 'hidden' }}>
                  {gallery.map((url, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.04 }}
                      style={{ aspectRatio: '1', borderRadius: i === 0 ? '16px 0 0 0' : i === 2 ? '0 16px 0 0' : i === 3 ? '0 0 0 16px' : i === 5 ? '0 0 16px 0' : 0, overflow: 'hidden', position: 'relative' }}
                    >
                      <img src={url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      {i === 5 && (
                        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.65)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                          <ImageIcon size={20} color="rgba(245,240,232,0.7)" />
                          <span style={{ fontSize: 11, fontWeight: 600, color: 'rgba(245,240,232,0.7)' }}>Voir tout</span>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'avis' && (
              <motion.div key="avis" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                {/* summary bar */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, background: '#111', borderRadius: 18, padding: '16px 20px', marginBottom: 14, border: '1px solid rgba(255,255,255,0.06)' }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontFamily: '"Playfair Display",serif', fontSize: 36, fontWeight: 800, color: theme.accent, lineHeight: 1 }}>{barber.rating}</div>
                    <div style={{ display: 'flex', gap: 2, justifyContent: 'center', marginTop: 4 }}>
                      {[1,2,3,4,5].map(s => (
                        <Star key={s} size={11} style={{ fill: s <= Math.round(barber.rating) ? '#C9A84C' : 'rgba(201,168,76,0.2)', color: 'transparent' }} />
                      ))}
                    </div>
                    <div style={{ fontSize: 10, color: 'rgba(245,240,232,0.35)', marginTop: 4 }}>{barber.review_count} avis</div>
                  </div>
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
                    {[5,4,3,2,1].map(s => (
                      <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{ fontSize: 10, color: 'rgba(245,240,232,0.35)', width: 8 }}>{s}</span>
                        <div style={{ flex: 1, height: 4, borderRadius: 4, background: 'rgba(255,255,255,0.06)' }}>
                          <div style={{ height: '100%', borderRadius: 4, background: theme.accent, width: s === 5 ? '78%' : s === 4 ? '17%' : '3%' }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {reviews.map((rev, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.07 }}
                      style={{ background: '#111', borderRadius: 16, padding: '14px 16px', border: '1px solid rgba(255,255,255,0.06)' }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div style={{ width: 32, height: 32, borderRadius: 10, background: theme.accentDim, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: theme.accent }}>
                            {rev.author[0]}
                          </div>
                          <div>
                            <div style={{ fontSize: 12, fontWeight: 700, color: '#F5F0E8' }}>{rev.author}</div>
                            <div style={{ fontSize: 10, color: 'rgba(245,240,232,0.35)' }}>{rev.ago}</div>
                          </div>
                        </div>
                        <div style={{ display: 'flex', gap: 2 }}>
                          {[1,2,3,4,5].map(s => (
                            <Star key={s} size={10} style={{ fill: s <= rev.stars ? '#C9A84C' : 'rgba(201,168,76,0.2)', color: 'transparent' }} />
                          ))}
                        </div>
                      </div>
                      <p style={{ fontSize: 12, color: 'rgba(245,240,232,0.65)', lineHeight: 1.55, margin: 0 }}>"{rev.text}"</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'infos' && (
              <motion.div key="infos" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {[
                    { label: 'Type', value: theme.label },
                    { label: 'Quartier', value: barber.neighborhood },
                    { label: 'Ville', value: barber.city },
                    { label: 'Horaires', value: '09:00 – 20:00 · 7j/7' },
                    { label: 'Langues', value: 'Darija · Français · العربية' },
                    { label: 'Prix moyen', value: `${barber.price_from}–${Math.round(barber.price_from * 1.6)} MAD` },
                    { label: 'Paiement', value: 'Espèces · Virement' },
                    { label: 'Réservation', value: 'WachCut (en ligne)' },
                  ].map(({ label, value }) => (
                    <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <span style={{ fontSize: 12, color: 'rgba(245,240,232,0.4)' }}>{label}</span>
                      <span style={{ fontSize: 12, fontWeight: 600, color: '#F5F0E8' }}>{value}</span>
                    </div>
                  ))}
                  {/* WhatsApp contact */}
                  <a
                    href={`https://wa.me/212${barber.phone.replace(/^0/, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, background: 'rgba(37,211,102,0.1)', border: '1px solid rgba(37,211,102,0.25)', borderRadius: 14, padding: '14px', marginTop: 6, textDecoration: 'none' }}
                  >
                    <CheckCircle size={16} color="#25D366" />
                    <span style={{ fontSize: 13, fontWeight: 700, color: '#25D366' }}>Contacter via WhatsApp</span>
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ─── FLOATING BOOK BUTTON ─── */}
        <div style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 430, padding: '16px 22px 32px', background: 'linear-gradient(to top, #0A0A0A 60%, transparent)', zIndex: 50 }}>
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate(`/book/${barber.id}`)}
            style={{ width: '100%', padding: '16px', borderRadius: 18, background: `linear-gradient(135deg, ${theme.accent} 0%, ${isFemale ? '#d4607e' : '#a8882a'} 100%)`, border: 'none', cursor: 'pointer', fontSize: 15, fontWeight: 800, color: '#0A0A0A', fontFamily: '"DM Sans",sans-serif', letterSpacing: '-0.01em', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: `0 8px 32px ${theme.accentGlow}` }}
          >
            <CalendarCheck size={18} />
            {theme.BookLabel}
          </motion.button>
        </div>

      </div>
    </div>
  )
}

/* ── Sub-components ─────────────────────────────────────────── */
function LoadingScreen() {
  return (
    <div style={{ background: '#0A0A0A', minHeight: '100vh', display: 'flex', justifyContent: 'center' }}>
      <div style={{ width: '100%', maxWidth: 430 }}>
        <div style={{ height: 320, background: '#111', animation: 'pulse 1.4s ease-in-out infinite' }} />
        <div style={{ padding: '20px 22px' }}>
          <div style={{ height: 28, background: '#1a1a1a', borderRadius: 8, width: '60%', marginBottom: 12, animation: 'pulse 1.4s ease-in-out infinite' }} />
          <div style={{ height: 14, background: '#161616', borderRadius: 6, width: '40%', animation: 'pulse 1.4s ease-in-out infinite' }} />
        </div>
      </div>
      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.45}}`}</style>
    </div>
  )
}

function NotFoundScreen({ onBack }: { onBack: () => void }) {
  return (
    <div style={{ background: '#0A0A0A', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 16, padding: 32 }}>
      <Scissors size={40} color="rgba(245,240,232,0.2)" />
      <p style={{ color: 'rgba(245,240,232,0.4)', fontSize: 14, textAlign: 'center', margin: 0 }}>Ce salon est introuvable.</p>
      <button onClick={onBack} style={{ background: 'rgba(201,168,76,0.12)', border: '1px solid rgba(201,168,76,0.28)', borderRadius: 12, padding: '10px 24px', color: '#C9A84C', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
        Retour
      </button>
    </div>
  )
}
