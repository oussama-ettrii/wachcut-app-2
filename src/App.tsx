import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from '@/screens/client/Home'
import ShopProfile from '@/screens/client/ShopProfile'
import Profile from '@/screens/client/Profile'
import Booking from '@/screens/client/booking/Booking'
import Confirm from '@/screens/client/Confirm'
import DashboardRoot from '@/screens/dashboard/DashboardRoot'
import Join from '@/screens/barber/Join'
import Demo from '@/screens/barber/Demo'
import NotFound from '@/screens/NotFound'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ── Client booking app ── */}
        <Route path="/"            element={<Home />} />
        <Route path="/shop/:id"    element={<ShopProfile />} />
        <Route path="/barber/:id"  element={<Profile />} />
        <Route path="/book/:id"    element={<Booking />} />
        <Route path="/confirm"     element={<Confirm />} />

        {/* ── Barber acquisition ── */}
        <Route path="/rejoindre"   element={<Join />} />
        <Route path="/demo"        element={<Demo />} />

        {/* ── Barber dashboard ── */}
        <Route path="/dashboard/*" element={<DashboardRoot />} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
