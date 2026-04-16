import { Link } from 'react-router-dom'
import { ArrowLeft, Scissors } from 'lucide-react'

export default function NotFound() {
  return (
    <div style={{ minHeight: '100vh', background: '#080808', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 24px', fontFamily: '"DM Sans",sans-serif', textAlign: 'center' }}>
      <div style={{ width: 72, height: 72, borderRadius: 24, background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 28 }}>
        <Scissors size={28} color="#C9A84C" strokeWidth={1.5} />
      </div>
      <p style={{ fontFamily: '"Playfair Display",serif', fontSize: 64, fontWeight: 800, color: 'rgba(201,168,76,0.2)', lineHeight: 1, marginBottom: 16 }}>404</p>
      <h1 style={{ fontFamily: '"Playfair Display",serif', fontSize: 22, fontWeight: 700, color: '#F5F0E8', marginBottom: 10 }}>Page introuvable</h1>
      <p style={{ fontSize: 14, color: 'rgba(245,240,232,0.4)', lineHeight: 1.6, maxWidth: 280, marginBottom: 36 }}>
        Cette page n'existe pas ou a été déplacée.
      </p>
      <Link
        to="/"
        style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '13px 24px', borderRadius: 14, background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.25)', color: '#C9A84C', fontWeight: 600, fontSize: 14, textDecoration: 'none' }}
      >
        <ArrowLeft size={15} /> Retour à l'accueil
      </Link>
    </div>
  )
}
