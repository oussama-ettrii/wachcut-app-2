import { User, Phone, ShieldCheck } from 'lucide-react'

interface Props {
  name:     string
  phone:    string
  onChange: (field: 'name' | 'phone', value: string) => void
  accent?:  string
}

interface FieldProps {
  label:      string
  icon:       React.ReactNode
  value:      string
  valid:      boolean
  touched:    boolean
  hint?:      string
  accent:     string
  inputProps: React.InputHTMLAttributes<HTMLInputElement>
}

function Field({ label, icon, value, valid, touched, hint, accent, inputProps }: FieldProps) {
  const isFemale   = accent !== '#C9A84C'
  const validColor = accent
  const validDim   = isFemale ? 'rgba(232,127,160,0.55)' : 'rgba(201,168,76,0.55)'
  const validBg    = isFemale ? 'rgba(232,127,160,0.15)' : 'rgba(201,168,76,0.15)'
  const validGlow  = isFemale ? '0 0 16px rgba(232,127,160,0.12)' : '0 0 16px rgba(201,168,76,0.12)'

  const borderColor = touched && value
    ? valid ? validDim : 'rgba(224,82,82,0.55)'
    : 'rgba(255,255,255,0.08)'
  const glow = touched && value
    ? valid ? validGlow : '0 0 16px rgba(224,82,82,0.10)'
    : 'none'

  return (
    <div>
      <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: 'rgba(245,240,232,0.45)', letterSpacing: '0.10em', textTransform: 'uppercase', marginBottom: 8 }}>
        {label}
      </label>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', borderRadius: 16, background: 'rgba(255,255,255,0.03)', border: `1.5px solid ${borderColor}`, boxShadow: glow, transition: 'all .22s' }}>
        <div style={{ color: touched && value ? (valid ? validColor : '#E05252') : 'rgba(245,240,232,0.25)', flexShrink: 0, transition: 'color .22s' }}>
          {icon}
        </div>
        <input
          {...inputProps}
          style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: 15, fontWeight: 500, color: '#F5F0E8', fontFamily: '"DM Sans",sans-serif' }}
        />
        {touched && value && (
          <div style={{ width: 18, height: 18, borderRadius: '50%', background: valid ? validBg : 'rgba(224,82,82,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            {valid
              ? <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke={validColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              : <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M3 9l6-6M9 9L3 3" stroke="#E05252" strokeWidth="2" strokeLinecap="round"/></svg>
            }
          </div>
        )}
      </div>
      {hint && touched && value && !valid && (
        <p style={{ fontSize: 11, color: '#E05252', marginTop: 6, paddingLeft: 4 }}>{hint}</p>
      )}
    </div>
  )
}

export default function StepContact({ name, phone, onChange, accent = '#C9A84C' }: Props) {
  const isFemale = accent !== '#C9A84C'
  const nameOk   = /^[a-zA-Z\u00C0-\u024F\s]{2,}$/.test(name.trim())
  const phoneOk  = phone.replace(/\D/g, '').length >= 9

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

      <Field
        label="Votre prénom"
        icon={<User size={16} strokeWidth={1.8} />}
        value={name}
        valid={nameOk}
        touched={name.length > 0}
        hint="Lettres uniquement (min. 2 caractères)"
        accent={accent}
        inputProps={{ type: 'text', placeholder: 'Mohamed, Sara…', autoComplete: 'given-name', value: name, onChange: e => onChange('name', e.target.value) }}
      />

      <Field
        label="Numéro WhatsApp"
        icon={<Phone size={16} strokeWidth={1.8} />}
        value={phone}
        valid={phoneOk}
        touched={phone.length > 0}
        hint="Numéro invalide"
        accent={accent}
        inputProps={{ type: 'tel', placeholder: '06 XX XX XX XX', maxLength: 10, value: phone, onChange: e => onChange('phone', e.target.value.replace(/\D/g, '')) }}
      />

      {/* Trust note */}
      <div style={{ display: 'flex', gap: 12, padding: '14px 16px', borderRadius: 16, background: isFemale ? 'rgba(232,127,160,0.04)' : 'rgba(37,211,102,0.04)', border: `1px solid ${isFemale ? 'rgba(232,127,160,0.15)' : 'rgba(37,211,102,0.12)'}` }}>
        <ShieldCheck size={18} color={isFemale ? 'rgba(232,127,160,0.7)' : 'rgba(37,211,102,0.7)'} strokeWidth={1.5} style={{ flexShrink: 0, marginTop: 1 }} />
        <p style={{ fontSize: 12, color: 'rgba(245,240,232,0.45)', lineHeight: 1.6, margin: 0 }}>
          Pas de compte requis. La confirmation de réservation arrive directement sur{' '}
          <b style={{ color: isFemale ? 'rgba(232,127,160,0.8)' : 'rgba(37,211,102,0.7)' }}>WhatsApp</b>.
        </p>
      </div>
    </div>
  )
}
