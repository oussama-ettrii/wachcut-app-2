import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronLeft, Star, MapPin, Scissors, Clock, TrendingUp, Award } from 'lucide-react'
import { useBarber } from '@/hooks/useBarbers'
import { useServices } from '@/hooks/useServices'
import { avatarFor } from '@/lib/utils'
import type { Barber } from '@/types/database'

const DEMO_BARBERS: Barber[] = [
  { id: 'd1', name: 'Youssef Benaali',  city: 'Casablanca', neighborhood: 'Maarif',    phone: '0600000001', rating: 4.9, review_count: 134, price_from: 80,  booking_count: 12, is_active: true, created_at: '', gender: 'male',   photo_url: '/barber-youssef.jpg' },
  { id: 'd2', name: 'Khalid Moussaoui', city: 'Casablanca', neighborhood: 'Bourgogne', phone: '0600000002', rating: 5.0, review_count: 98,  price_from: 90,  booking_count: 8,  is_active: true, created_at: '', gender: 'male',   photo_url: '/barber-khalid.jpg'  },
  { id: 'd3', name: 'Amine Ouahbi',     city: 'Rabat',      neighborhood: 'Agdal',     phone: '0600000003', rating: 4.8, review_count: 76,  price_from: 70,  booking_count: 5,  is_active: true, created_at: '', gender: 'male',   photo_url: '/barber-amine.jpg'   },
  { id: 'd4', name: 'Saad El Idrissi',  city: 'Marrakech',  neighborhood: 'Guéliz',    phone: '0600000004', rating: 4.7, review_count: 54,  price_from: 60,  booking_count: 3,  is_active: true, created_at: '', gender: 'male',   photo_url: '/barber-saad.jpg'    },
  { id: 'd5', name: 'Nadia Benali',     city: 'Casablanca', neighborhood: 'Maarif',    phone: '0600000005', rating: 4.9, review_count: 89,  price_from: 120, booking_count: 18, is_active: true, created_at: '', gender: 'female', photo_url: '/barber-nadia.jpg'   },
  { id: 'd6', name: 'Salma Tahiri',     city: 'Rabat',      neighborhood: 'Hay Riad',  phone: '0600000006', rating: 4.8, review_count: 67,  price_from: 100, booking_count: 11, is_active: true, created_at: '', gender: 'female', photo_url: '/barber-salma.jpg'   },
]
const DEMO_BARBER_DEFAULT = DEMO_BARBERS[0]
const DEMO_SVCS_M = [
  { id: 's1', barber_id: 'd1', name: 'Coupe Classique',        duration_min: 30, price: 80  },
  { id: 's2', barber_id: 'd1', name: 'Fondu & Dégradé',        duration_min: 45, price: 100 },
  { id: 's3', barber_id: 'd1', name: 'Taille de Barbe',         duration_min: 20, price: 50  },
  { id: 's4', barber_id: 'd1', name: 'Barbe + Coupe Complète',  duration_min: 60, price: 130 },
  { id: 's5', barber_id: 'd1', name: 'Soin Cuir Chevelu',       duration_min: 25, price: 70  },
]
const DEMO_SVCS_F = [
  { id: 'f1', barber_id: 'd5', name: 'Coupe & Brushing',        duration_min: 45, price: 120 },
  { id: 'f2', barber_id: 'd5', name: 'Coloration Complète',     duration_min: 90, price: 280 },
  { id: 'f3', barber_id: 'd5', name: 'Mèches & Balayage',       duration_min: 120, price: 350 },
  { id: 'f4', barber_id: 'd5', name: 'Soin Kératine',           duration_min: 90, price: 300 },
  { id: 'f5', barber_id: 'd5', name: 'Lissage Brésilien',       duration_min: 120, price: 350 },
]
const PHOTOS_M = [
  '/gallery-m-1.jpg',
  '/gallery-m-2.jpg',
  '/gallery-m-3.jpg',
  '/gallery-m-4.jpg',
]
const PHOTOS_F = [
  '/gallery-f-1.jpg',
  '/gallery-f-2.jpg',
  '/gallery-f-3.jpg',
  '/gallery-f-4.jpg',
]
const REVIEWS_MAP: Record<string, { author: string; stars: number; text: string }[]> = {
  d1: [
    { author: 'Reda M.',    stars: 5, text: '"Youssef kaydaber f coupe dial fondu machi 3adi — dima khrej men 3ando satisfied. Meilleur coiffeur du Maarif !"' },
    { author: 'Iliass B.',  stars: 5, text: '"Très propre, très précis. Youssef écoute exactement ce que tu veux et le réalise à la perfection."' },
    { author: 'Hamza T.',   stars: 4, text: '"Bon rapport qualité-prix, ambiance sympa. Je recommande Youssef à tous mes amis de Casa."' },
  ],
  d2: [
    { author: 'Younes A.',  stars: 5, text: '"Khalid walo, sir dima hna — 3 ans que je viens chez lui, jamais déçu. La meilleure coupe dégradée de Bourgogne !"' },
    { author: 'Adam R.',    stars: 5, text: '"Khalid est un artiste. Ponctuel, soigné, et il connaît les dernières tendances. Note parfaite méritée."' },
    { author: 'Samir K.',   stars: 5, text: '"Le seul coiffeur à qui je fais confiance pour ma barbe et ma coupe en même temps. Khalid kaydaber bzzaf."' },
  ],
  d3: [
    { author: 'Othmane Z.', stars: 5, text: '"Amine m\'a sauvé avant mon mariage — résultat impeccable, il comprend exactement le style que tu décris."' },
    { author: 'Nabil H.',   stars: 4, text: '"Très professionnel à Agdal, prix raisonnables et atmosphère calme. Amine est mon coiffeur fixe depuis 2 ans."' },
    { author: 'Karim L.',   stars: 5, text: '"Coupe nette, barbe parfaite, et Amine reste toujours à l\'heure. Rare et précieux à Rabat !"' },
  ],
  d4: [
    { author: 'Zakaria M.', stars: 5, text: '"Saad est le meilleur du Guéliz — son fondu est clean comme jamais. Je viens de Marrakech juste pour lui."' },
    { author: 'Bilal O.',   stars: 4, text: '"Bonne expérience chez Saad, il travaille vite sans sacrifier la qualité. À recommander absolument."' },
    { author: 'Taha F.',    stars: 5, text: '"Saad kayen les techniques dial skin fade li ma kaynach 3and ghiro f Marrakech. Niveau international !"' },
  ],
  d5: [
    { author: 'Salma R.',   stars: 5, text: '"Nadia est une vraie artiste — mon brushing a tenu 4 jours ! Elle écoute, conseille, et ne force jamais."' },
    { author: 'Imane K.',   stars: 5, text: '"Enfin un salon féminin premium à Casablanca. Nadia fait des couleurs incroyables, je ne vais plus ailleurs."' },
    { author: 'Dounia A.',  stars: 4, text: '"Très à l\'écoute, ambiance élégante. Nadia m\'a conseillé un balayage qui me va parfaitement. Ravie !"' },
  ],
  d6: [
    { author: 'Hind M.',    stars: 5, text: '"Salma est magique avec le lissage — mes cheveux n\'ont jamais été aussi soyeux. Je reviens chaque mois !"' },
    { author: 'Rania B.',   stars: 5, text: '"Meilleure expérience salon à Rabat. Salma prend le temps, explique chaque étape, résultat bluffant."' },
    { author: 'Fatima Z.',  stars: 4, text: '"Très professionnelle, salon propre et bien décoré à Hay Riad. La kératine de Salma a changé ma vie !"' },
  ],
}

const SvcIcon = [Scissors, Clock, Award, TrendingUp, Scissors]

export default function Profile() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { barber: live, loading } = useBarber(id ?? '')
  const { services: liveSvcs } = useServices(id)

  const barber   = live ?? DEMO_BARBERS.find(b => b.id === id) ?? DEMO_BARBER_DEFAULT
  const isFemale = barber.gender === 'female'
  const services = liveSvcs.length > 0 ? liveSvcs : (isFemale ? DEMO_SVCS_F : DEMO_SVCS_M)

  const accent      = isFemale ? '#E87FA0'                     : '#C9A84C'
  const accentDim   = isFemale ? 'rgba(232,127,160,0.07)'      : 'rgba(201,168,76,0.07)'
  const accentBrd   = isFemale ? 'rgba(232,127,160,0.12)'      : 'rgba(201,168,76,0.12)'
  const accentGlow  = isFemale ? 'rgba(232,127,160,0.3)'       : 'rgba(201,168,76,0.3)'
  const accentIcon  = isFemale ? 'rgba(232,127,160,0.12)'      : 'rgba(201,168,76,0.07)'
  const accentIconB = isFemale ? 'rgba(232,127,160,0.2)'       : 'rgba(201,168,76,0.12)'
  const starColor   = isFemale ? '#E87FA0'                     : '#C9A84C'
  const gradBtn     = isFemale ? 'linear-gradient(135deg,#E87FA0 0%,#C9607E 100%)' : 'linear-gradient(135deg,#C9A84C 0%,#B8962C 100%)'
  const bgPage      = isFemale ? '#0d0809'                     : '#080808'
  const bgFooter    = isFemale ? 'linear-gradient(to top, rgba(13,8,9,1) 65%, transparent)' : 'linear-gradient(to top, rgba(8,8,8,1) 65%, transparent)'

  if (loading) return (
    <div style={{ minHeight: '100vh', background: bgPage, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: 32, height: 32, borderRadius: '50%', border: `2px solid ${accentBrd}`, borderTopColor: accent, animation: 'spin .7s linear infinite' }} />
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  )

  return (
    <div style={{ background: bgPage, minHeight: '100vh', display: 'flex', justifyContent: 'center', transition: 'background .5s' }}>
      <div style={{ width: '100%', maxWidth: 430 }}>

        {/* ── HERO ── */}
        <div style={{ position: 'relative', height: 300, overflow: 'hidden' }}>
          <img src={avatarFor(barber.photo_url, barber.gender)} alt={barber.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(8,8,8,0.2) 0%, rgba(8,8,8,0.98) 100%)' }} />

          <motion.button whileTap={{ scale: 0.88 }} onClick={() => navigate(-1)}
            style={{ position: 'absolute', top: 52, left: 18, zIndex: 10, width: 40, height: 40, borderRadius: 14, background: 'rgba(8,8,8,0.7)', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <ChevronLeft size={20} color="#F5F0E8" />
          </motion.button>

          {/* Overlay info */}
          <div style={{ position: 'absolute', bottom: 20, left: 20, right: 20, zIndex: 10 }}>
            <div style={{ fontFamily: '"Playfair Display",serif', fontSize: 24, fontWeight: 800, color: '#F5F0E8', marginBottom: 8, letterSpacing: '-0.02em' }}>{barber.name}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'rgba(245,240,232,0.55)' }}>
                <MapPin size={11} />{barber.neighborhood}, {barber.city}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 700, color: accent }}>
                <Star size={11} style={{ fill: starColor, color: starColor }} />{barber.rating}
                <span style={{ fontSize: 11, fontWeight: 400, color: 'rgba(245,240,232,0.4)' }}>({barber.review_count} avis)</span>
              </span>
              <span style={{ padding: '3px 9px', borderRadius: 8, background: accentDim, border: `1px solid ${accentBrd}`, fontSize: 10, fontWeight: 700, color: accent, letterSpacing: '0.06em' }}>
                VÉRIFIÉ
              </span>
            </div>
          </div>
        </div>

        {/* ── STATS ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', margin: '16px 20px 0', borderRadius: 20, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.06)', background: '#111' }}
        >
          {[
            { val: barber.booking_count, lbl: 'Réservations' },
            { val: `${barber.rating}★`,  lbl: 'Note moy.' },
            { val: '3+ ans',             lbl: 'Expérience' },
          ].map((item, i) => (
            <div key={item.lbl} style={{ padding: '16px 0', textAlign: 'center', borderRight: i < 2 ? '1px solid rgba(255,255,255,0.06)' : 'none' }}>
              <div style={{ fontFamily: '"Playfair Display",serif', fontWeight: 700, fontSize: 20, color: accent, textShadow: `0 0 20px ${accentGlow}` }}>{item.val}</div>
              <div style={{ fontSize: 10, color: 'rgba(245,240,232,0.35)', marginTop: 3, letterSpacing: '0.06em' }}>{item.lbl}</div>
            </div>
          ))}
        </motion.div>

        {/* Social proof */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
          style={{ margin: '12px 20px 0', padding: '12px 16px', borderRadius: 16, background: accentDim, border: `1px solid ${accentBrd}`, display: 'flex', alignItems: 'center', gap: 10, fontSize: 12, color: 'rgba(245,240,232,0.5)' }}>
          <TrendingUp size={15} color={accent} strokeWidth={1.5} style={{ flexShrink: 0 }} />
          <span><b style={{ color: '#F5F0E8' }}>{barber.booking_count}</b> réservations ce mois · Répond en moins de 5 min</span>
        </motion.div>

        {/* ── PHOTOS ── */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.18 }}
          style={{ margin: '24px 20px 0' }}>
          <p style={{ fontSize: 10, fontWeight: 700, color: accent, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 12 }}>Réalisations</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8 }}>
            {(isFemale ? PHOTOS_F : PHOTOS_M).map((src, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 + i * 0.06 }}
                style={{ aspectRatio: '1', borderRadius: 14, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.06)' }}>
                <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── SERVICES ── */}
        <div style={{ margin: '24px 20px 0' }}>
          <p style={{ fontSize: 10, fontWeight: 700, color: accent, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 12 }}>Services & Tarifs</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {services.map((svc, i) => {
              const Icon = SvcIcon[i % SvcIcon.length]
              return (
                <motion.div
                  key={svc.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.22 + i * 0.07 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate(`/book/${barber.id}`, { state: { serviceId: svc.id } })}
                  style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', borderRadius: 18, background: '#111', border: '1px solid rgba(255,255,255,0.07)', cursor: 'pointer', transition: 'all .2s' }}
                >
                  <div style={{ width: 40, height: 40, borderRadius: 12, background: accentIcon, border: `1px solid ${accentIconB}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={16} color={accent} strokeWidth={1.5} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: '#F5F0E8', letterSpacing: '-0.01em' }}>{svc.name}</div>
                    <div style={{ fontSize: 11, color: 'rgba(245,240,232,0.4)', marginTop: 2, display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Clock size={10} />
                      {svc.duration_min} min
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 15, fontWeight: 700, color: accent }}>{svc.price} <span style={{ fontSize: 11, fontWeight: 400, color: 'rgba(245,240,232,0.35)' }}>MAD</span></div>
                    <div style={{ fontSize: 9, fontWeight: 700, color: accent, opacity: 0.5, letterSpacing: '0.1em', marginTop: 2 }}>RÉSERVER →</div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* ── REVIEWS ── */}
        <div style={{ margin: '24px 20px 140px' }}>
          <p style={{ fontSize: 10, fontWeight: 700, color: accent, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 12 }}>Avis clients</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {(REVIEWS_MAP[barber.id] ?? REVIEWS_MAP['d1']).map((r, i) => (
              <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 + i * 0.07 }}
                style={{ padding: '16px', borderRadius: 18, background: '#111', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: '#F5F0E8' }}>{r.author}</span>
                  <div style={{ display: 'flex', gap: 2 }}>
                    {Array.from({ length: 5 }, (_, j) => (
                      <Star key={j} size={11} style={{ fill: j < r.stars ? starColor : 'transparent', color: j < r.stars ? starColor : 'rgba(245,240,232,0.15)' }} />
                    ))}
                  </div>
                </div>
                <p style={{ fontSize: 13, color: 'rgba(245,240,232,0.55)', lineHeight: 1.65, margin: 0 }}>{r.text}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── STICKY CTA ── */}
        <div style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 430, padding: '14px 20px 34px', background: bgFooter, zIndex: 50 }}>
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate(`/book/${barber.id}`)}
            style={{ width: '100%', height: 56, borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontFamily: '"DM Sans",sans-serif', fontWeight: 700, fontSize: 15, letterSpacing: '-0.01em', color: '#0A0A0A', background: gradBtn, boxShadow: `0 6px 28px ${accentGlow}, 0 1px 0 rgba(255,255,255,0.15) inset`, border: 'none', cursor: 'pointer' }}
          >
            <Scissors size={18} strokeWidth={2} />
            {isFemale ? 'Prendre rendez-vous' : 'Réserver maintenant'}
          </motion.button>
        </div>

      </div>
    </div>
  )
}
