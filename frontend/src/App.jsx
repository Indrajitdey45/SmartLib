import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LocomotiveScroll from 'locomotive-scroll'
import { Toaster } from 'sonner'
import './App.css'
import { AuthProvider } from './contexts/AuthContext.jsx'
import Landing from './pages/public/Landing.jsx'
import Login from './pages/public/Login.jsx'
import Register from './pages/public/Register.jsx'
import { AdminUsers, AdminSettings, AdminLogs } from './pages/admin/AdminPages.jsx'

function App() {
  useEffect(() => {
    const locomotiveScroll = new LocomotiveScroll()
    return () => {
      locomotiveScroll.destroy()
    }
  }, [])

  return (
    <BrowserRouter>
      <Toaster position="top-right" richColors />
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/settings" element={<AdminSettings />} />
          <Route path="/admin/logs" element={<AdminLogs />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
