import { useState } from 'react'
import { Routes, Route, Navigate } from "react-router-dom";
import './App.css'

// home
import LandingPage from './pages/home/LandingPage'

// auth
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import LoginLayout from './pages/auth/LoginLayout'
import ResetPassword from './pages/auth/ResetPassword'
// admin
import Dashboard from './pages/admin/Dashboard'

// tenant
import TenantDashboard from './pages/tenant/Dashboard'

// property user
import PropertyUserDashboard from './pages/propertyUser/Dashboard'

function App() {

  return (
    <>
      <Routes>
        {/* Home */}
        <Route path="/" element={<LandingPage />} />

        {/* Auth Routes */}
        <Route element={<LoginLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/reset-password" element={<ResetPassword />} />
        </Route>

        <Route path="/register" element={<Register />} />
        {/* admin */}
        <Route path="/admin" element={<Dashboard />} />
        {/* tenant */}
        <Route path="/tenant" element={<TenantDashboard />} />
        {/* property user */}
        <Route path="/property-user" element={<PropertyUserDashboard />} />

        {/* Redirect unknown URLs to the home page */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

export default App
