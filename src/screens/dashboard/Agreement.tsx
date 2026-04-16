import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ScrollText, CheckCircle2, PenLine, ChevronDown, Shield, Clock, CreditCard, AlertCircle, Scissors } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import type { Barber } from '@/types/database'

interface Props {
  barber: Barber
  onSigned: (updated: Barber) => void
}

const SECTIONS = [
  {
    icon: ScrollText,
    title: '1. Objet du contrat',
    body: `Le présent contrat définit les conditions d'utilisation de la plateforme WachCut par le Prestataire (coiffeur ou salon). WachCut met à disposition un système de réservation en ligne, une page de profil personnalisée et un accès au tableau de bord de gestion des réservations.\n\nToute modification du présent contrat doit être effectuée par écrit et approuvée par les deux parties. Les présentes conditions prennent effet dès la signature électronique du Prestataire.`,
  },
  {
    icon: Scissors,
    title: '2. Services fournis par WachCut',
    body: `WachCut s'engage à fournir au Prestataire :\n\n• Une page de profil personnalisée (nom, photo, localisation, services & tarifs)\n• Un système de réservation en ligne accessible 24h/24 via lien partageable\n• Les confirmations de réservation transmises au client via WhatsApp\n• Un tableau de bord de gestion (accepter, refuser, suivre les réservations)\n• Un support technique réactif en cas de problème\n\nWachCut se réserve le droit de faire évoluer les fonctionnalités de la plateforme avec notification préalable au Prestataire.`,
  },
  {
    icon: Clock,
    title: '3. Engagements du Prestataire',
    body: `Le Prestataire s'engage à :\n\n• Répondre aux demandes de réservation dans un délai maximum de 2 heures ouvrées\n• Maintenir ses informations (horaires, services, tarifs) à jour sur la plateforme\n• Ne pas utiliser la plateforme à des fins illicites ou contraires à l'éthique professionnelle\n• Informer WachCut de tout changement d'activité (fermeture temporaire, déménagement)\n• Respecter les clients et maintenir un niveau de service professionnel\n\nTout manquement répété à ces engagements peut entraîner la suspension du compte.`,
  },
  {
    icon: CreditCard,
    title: '4. Conditions de paiement',
    body: `L'abonnement mensuel est facturé en début de période selon le forfait choisi (99 MAD/mois — Essentiel ou 199 MAD/mois — Premium).\n\nLe paiement s'effectue par virement bancaire ou via le lien de paiement envoyé par WachCut. En cas de retard de paiement supérieur à 7 jours, l'accès au tableau de bord sera suspendu jusqu'à régularisation.\n\nLe Prestataire peut résilier son abonnement à tout moment avec un préavis de 15 jours. Aucun remboursement ne sera effectué pour la période en cours.`,
  },
  {
    icon: Shield,
    title: '5. Confidentialité & données',
    body: `WachCut s'engage à ne jamais vendre ni partager les données personnelles du Prestataire ou de ses clients à des tiers à des fins commerciales.\n\nLes données collectées (nom, téléphone, historique de réservations) sont utilisées uniquement pour le fonctionnement de la plateforme et l'amélioration du service.\n\nConformément à la législation marocaine sur la protection des données (Loi 09-08), le Prestataire dispose d'un droit d'accès, de rectification et de suppression de ses données sur simple demande.`,
  },
  {
    icon: AlertCircle,
    title: '6. Résiliation & litiges',
    body: `L'une ou l'autre des parties peut mettre fin au présent contrat avec un préavis de 15 jours calendaires par message écrit (WhatsApp ou email).\n\nEn cas de litige, les parties s'engagent à rechercher une solution amiable avant tout recours juridique. À défaut, les tribunaux compétents de Casablanca seront saisis.\n\nWachCut se réserve le droit de résilier immédiatement et sans préavis le contrat en cas de violation grave des présentes conditions (fraude, comportement abusif, fausse identité).`,
  },
]

export default function Agreement({ barber, onSigned }: Props) {
  const [scrolled, setScrolled]   = useState(false)
  const [signature, setSignature] = useState('')
  const [checked, setChecked]     = useState(false)
  const [loading, setLoading]     = useState(false)
  const [done, setDone]           = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  const today = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
  const canSign = scrolled && signature.trim().length >= 2 && checked

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget
    if (el.scrollHeight - el.scrollTop - el.clientHeight < 60) setScrolled(true)
  }

  const sign = async () => {
    if (!canSign) return
    setLoading(true)
    await supabase.from('barbers').update({
      agreement_signed: true,
      agreement_signed_at: new Date().toISOString(),
      agreement_signature: signature.trim(),
    } as never).eq('id', barber.id)

    const updated = { ...barber, agreement_signed: true }
    setDone(true)
    setTimeout(() => onSigned(updated as Barber), 1800)
  }

  return (
    <div style={{ background: '#080808', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'flex-start' }}>
      <div style={{ width: '100%', maxWidth: 640, padding: '0 0 60px' }}>

        {/* ── HEADER ── */}
        <div style={{ position: 'relative', overflow: 'hidden', padding: '52px 28px 28px', background: 'linear-gradient(150deg,#1a1205 0%,#0f0d08 60%,#080808 100%)', borderBottom: '1px solid rgba(201,168,76,0.14)' }}>
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'var(--zellige)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', top: -60, right: -40, width: 300, height: 300, background: 'radial-gradient(circle,rgba(201,168,76,0.08) 0%,transparent 65%)', pointerEvents: 'none' }} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ fontFamily: '"Playfair Display",serif', fontSize: 28, fontWeight: 800, color: '#F5F0E8', letterSpacing: '-0.02em', marginBottom: 8 }}>
              Wach<span style={{ color: '#C9A84C' }}>Cut</span>
            </div>
            <div style={{ height: 1, background: 'linear-gradient(to right,#C9A84C,rgba(201,168,76,0.2),transparent)', marginBottom: 16 }} />
            <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(201,168,76,0.7)', marginBottom: 6 }}>Contrat de prestation de services</p>
            <h1 style={{ fontFamily: '"Playfair Display",serif', fontSize: 22, fontWeight: 800, color: '#F5F0E8', letterSpacing: '-0.02em', marginBottom: 16 }}>
              Accord d'utilisation de la plateforme
            </h1>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <div style={{ padding: '7px 14px', borderRadius: 10, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', fontSize: 12, color: 'rgba(245,240,232,0.5)' }}>
                Prestataire : <span style={{ color: '#F5F0E8', fontWeight: 600 }}>{barber.name}</span>
              </div>
              <div style={{ padding: '7px 14px', borderRadius: 10, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', fontSize: 12, color: 'rgba(245,240,232,0.5)' }}>
                Date : <span style={{ color: '#F5F0E8', fontWeight: 600 }}>{today}</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── CONTRACT BODY ── */}
        <div style={{ padding: '0 20px' }}>

          {/* Scroll hint */}
          {!scrolled && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '14px 0 6px', fontSize: 12, color: 'rgba(201,168,76,0.6)' }}
            >
              <ChevronDown size={14} />
              Lisez entièrement le contrat pour signer
              <ChevronDown size={14} />
            </motion.div>
          )}

          {/* Scrollable content */}
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            style={{ maxHeight: 420, overflowY: 'auto', marginTop: 8, borderRadius: 20, border: '1px solid rgba(255,255,255,0.07)', background: '#0f0f0f', scrollbarWidth: 'thin', scrollbarColor: 'rgba(201,168,76,0.2) transparent' }}
          >
            {SECTIONS.map((sec, i) => {
              const Icon = sec.icon
              return (
                <div key={i} style={{ padding: '24px 24px', borderBottom: i < SECTIONS.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                    <div style={{ width: 34, height: 34, borderRadius: 10, background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon size={15} color="#C9A84C" strokeWidth={1.8} />
                    </div>
                    <h3 style={{ fontFamily: '"Playfair Display",serif', fontSize: 15, fontWeight: 700, color: '#F5F0E8', letterSpacing: '-0.01em', margin: 0 }}>{sec.title}</h3>
                  </div>
                  <p style={{ fontSize: 13, color: 'rgba(245,240,232,0.5)', lineHeight: 1.85, margin: 0, whiteSpace: 'pre-line' }}>{sec.body}</p>
                </div>
              )
            })}

            {/* End marker */}
            <div style={{ padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 8, borderTop: '1px solid rgba(201,168,76,0.1)', background: 'rgba(201,168,76,0.03)' }}>
              <CheckCircle2 size={14} color="#C9A84C" />
              <span style={{ fontSize: 11, color: 'rgba(201,168,76,0.7)', fontWeight: 600, letterSpacing: '0.06em' }}>FIN DU CONTRAT — VERSION 1.0 — WACHCUT 2025</span>
            </div>
          </div>

          {/* ── SIGNATURE SECTION ── */}
          <motion.div
            animate={{ opacity: scrolled ? 1 : 0.3 }}
            transition={{ duration: 0.4 }}
            style={{ marginTop: 20, borderRadius: 20, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.07)', background: '#0f0f0f', pointerEvents: scrolled ? 'auto' : 'none' }}
          >
            <div style={{ padding: '18px 22px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 10 }}>
              <PenLine size={15} color="#C9A84C" />
              <span style={{ fontSize: 11, fontWeight: 700, color: 'rgba(201,168,76,0.8)', letterSpacing: '0.10em', textTransform: 'uppercase' }}>Signature électronique</span>
            </div>

            <div style={{ padding: '20px 22px', display: 'flex', flexDirection: 'column', gap: 16 }}>

              {/* Name field */}
              <div>
                <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: 'rgba(245,240,232,0.4)', letterSpacing: '0.10em', textTransform: 'uppercase', marginBottom: 8 }}>
                  Signez avec votre nom complet
                </label>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', borderRadius: 14, background: 'rgba(255,255,255,0.03)', border: `1.5px solid ${signature.length >= 2 ? 'rgba(201,168,76,0.5)' : 'rgba(255,255,255,0.08)'}`, transition: 'border-color .2s' }}>
                  <PenLine size={15} color={signature.length >= 2 ? '#C9A84C' : 'rgba(245,240,232,0.2)'} strokeWidth={1.8} />
                  <input
                    type="text"
                    placeholder={barber.name}
                    value={signature}
                    onChange={e => setSignature(e.target.value)}
                    style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: 16, fontWeight: 600, color: '#F5F0E8', fontFamily: '"Playfair Display",serif', letterSpacing: '0.02em' }}
                  />
                </div>
                <p style={{ fontSize: 11, color: 'rgba(245,240,232,0.3)', marginTop: 6, paddingLeft: 4 }}>
                  Cette signature électronique a la même valeur légale qu'une signature manuscrite.
                </p>
              </div>

              {/* Checkbox */}
              <div
                onClick={() => setChecked(c => !c)}
                style={{ display: 'flex', alignItems: 'flex-start', gap: 12, cursor: 'pointer', padding: '14px 16px', borderRadius: 14, background: checked ? 'rgba(201,168,76,0.05)' : 'rgba(255,255,255,0.02)', border: `1px solid ${checked ? 'rgba(201,168,76,0.2)' : 'rgba(255,255,255,0.06)'}`, transition: 'all .2s' }}
              >
                <div style={{ width: 20, height: 20, borderRadius: 6, border: `2px solid ${checked ? '#C9A84C' : 'rgba(255,255,255,0.2)'}`, background: checked ? '#C9A84C' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1, transition: 'all .2s' }}>
                  {checked && <svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="#0A0A0A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                </div>
                <p style={{ fontSize: 13, color: checked ? 'rgba(245,240,232,0.7)' : 'rgba(245,240,232,0.4)', lineHeight: 1.6, margin: 0 }}>
                  J'ai lu et j'accepte l'intégralité des conditions du présent contrat. Je comprends que cet accord est juridiquement contraignant et engage ma responsabilité professionnelle.
                </p>
              </div>

              {/* Date + agency */}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'rgba(245,240,232,0.3)', padding: '0 4px' }}>
                <span>Signé le {today}</span>
                <span>WachCut — Maroc</span>
              </div>

              {/* Sign button */}
              <motion.button
                whileTap={canSign ? { scale: 0.97 } : {}}
                disabled={!canSign || loading}
                onClick={sign}
                style={{
                  width: '100%', height: 56, borderRadius: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                  fontFamily: '"DM Sans",sans-serif', fontWeight: 700, fontSize: 15, letterSpacing: '-0.01em',
                  border: 'none', cursor: canSign ? 'pointer' : 'not-allowed',
                  background: canSign ? 'linear-gradient(135deg,#C9A84C 0%,#B8962C 100%)' : 'rgba(255,255,255,0.05)',
                  color: canSign ? '#0A0A0A' : 'rgba(245,240,232,0.2)',
                  boxShadow: canSign ? '0 6px 28px rgba(201,168,76,0.3), inset 0 1px 0 rgba(255,255,255,0.2)' : 'none',
                  opacity: loading ? 0.7 : 1, transition: 'all .25s',
                }}
              >
                <PenLine size={18} />
                {loading ? 'Enregistrement…' : 'Signer et accéder au tableau de bord'}
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* ── SUCCESS OVERLAY ── */}
        <AnimatePresence>
          {done && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{ position: 'fixed', inset: 0, background: 'rgba(8,8,8,0.95)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', zIndex: 100, gap: 20 }}
            >
              <motion.div
                initial={{ scale: 0 }} animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg,#C9A84C,#9B7D2E)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 40px rgba(201,168,76,0.4)' }}
              >
                <CheckCircle2 size={40} color="#0A0A0A" strokeWidth={2.5} />
              </motion.div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: '"Playfair Display",serif', fontSize: 22, fontWeight: 800, color: '#F5F0E8', marginBottom: 8 }}>Contrat signé</div>
                <div style={{ fontSize: 13, color: 'rgba(245,240,232,0.4)' }}>Redirection vers votre tableau de bord…</div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  )
}
