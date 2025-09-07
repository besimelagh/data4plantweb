import { Outlet } from 'react-router-dom'
import Nav from './components/Nav.jsx'
import React from 'react'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-500 via-teal-500 to-emerald-500">
      <Nav />
      <main className="min-h-[70vh]">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
