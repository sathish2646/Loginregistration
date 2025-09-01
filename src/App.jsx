import { useState } from 'react'
import { BrowserRouter, HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
import Login from './pages/Login'
import Register from './pages/Register'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import { AuthProvider } from './context/UserContext'

function App() {
  return (
     <HashRouter>
   <AuthProvider>
      <NavBarWithLocation />
      <Routes>
        <Route path='/login' element={<Login />} />
        <Route path='/' element={<Register />} />
        <Route path='/dashboard' element={<Dashboard />} />
      </Routes>
   </AuthProvider>
       </HashRouter>
  )
}

function NavBarWithLocation() {
  const location = useLocation()
  return location.pathname === '/dashboard' ? <Navbar /> : null
}

export default App
