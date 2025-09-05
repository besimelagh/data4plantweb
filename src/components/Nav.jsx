import { NavLink } from 'react-router-dom'

export default function Nav() {
  const link = 'hover:text-slate-800'
  const active = 'font-semibold text-slate-900'
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/40 border-b border-white/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="/" className="flex items-center gap-3">
          <img src="/src/assets/logo.png" className="h-9 w-9 rounded" alt="Logo" />
          <div className="leading-tight">
            <div className="font-semibold text-lg tracking-tight">Data4Plant</div>
            <div className="text-sm text-slate-700 -mt-1">EduRoot</div>
          </div>
        </a>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <NavLink to="/vision" className={({isActive}) => isActive ? active : link}>Vision</NavLink>
          <NavLink to="/products" className={({isActive}) => isActive ? active : link}>Products</NavLink>
          <NavLink to="/market" className={({isActive}) => isActive ? active : link}>Market</NavLink>
          <NavLink to="/team" className={({isActive}) => isActive ? active : link}>Team</NavLink>
          <NavLink to="/contact" className={({isActive}) => isActive ? active : link}>Contact</NavLink>
        </nav>
        <a href="/contact" className="inline-flex items-center rounded-xl bg-slate-900 text-white px-4 py-2 text-sm font-semibold shadow hover:shadow-md hover:-translate-y-0.5 transition-all">Get in touch</a>
      </div>
    </header>
  )
}
