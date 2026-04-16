import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './Login'
import Dashboard from './Dashboard'
import Agreement from './Agreement'
import { useDashboardAuth } from './useDashboardAuth'

export default function DashboardRoot() {
  const { barber, login } = useDashboardAuth()

  if (!barber) {
    return (
      <Routes>
        <Route path="login" element={<Login />} />
        <Route path="*"     element={<Navigate to="login" replace />} />
      </Routes>
    )
  }

  // Barber is logged in but hasn't signed the agreement yet (only block if explicitly false)
  if ((barber as any).agreement_signed === false) {
    return <Agreement barber={barber} onSigned={login} />
  }

  return (
    <Routes>
      <Route path=""  element={<Dashboard />} />
      <Route path="*" element={<Navigate to="" replace />} />
    </Routes>
  )
}
