import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Dashboard from '../pages/Dashboard'
import Login from '../pages/Login'

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Sekarang rutenya fokus ke Dashboard utama dan Login saja */}
        <Route path="/" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes