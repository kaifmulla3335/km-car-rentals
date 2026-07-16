import { useState } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAdmin } from '../context/AdminContext'
import { LayoutDashboard, Car, Calendar, Users, LogOut, Menu, X, ChevronRight } from 'lucide-react'
import clsx from 'clsx'

const NAV_ITEMS = [
  { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/admin/cars',      icon: Car,             label: 'Cars'      },
  { to: '/admin/bookings',  icon: Calendar,        label: 'Bookings'  },
  { to: '/admin/users',     icon: Users,           label: 'Users'     },
]

function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="relative w-9 h-9 flex-shrink-0">
        <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-md shadow-primary-500/30">
          KM
        </div>
        <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-yellow-400 rounded-full border-2 border-white" />
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-display text-base text-surface-900 leading-tight">
          Car <span className="text-primary-500">Rentals</span>
        </span>
        <span className="text-[9px] text-surface-400 font-medium tracking-widest uppercase leading-tight">
          Admin Panel
        </span>
      </div>
    </div>
  )
}

function SidebarContent({ onClose, admin, onLogout }) {
  return (
    <div className="flex flex-col h-full">
      {/* Sidebar header — no logo repeat, just title + close */}
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-surface-100">
        <div>
          <p className="text-xs font-semibold text-surface-900 uppercase tracking-widest">Navigation</p>
        </div>
        {onClose && (
          <button onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-surface-100 lg:hidden flex-shrink-0">
            <X size={16} className="text-surface-500" />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to}
            className={({ isActive }) => clsx(
              'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150',
              isActive
                ? 'bg-primary-500 text-white shadow-sm shadow-primary-500/30'
                : 'text-surface-600 hover:bg-surface-100 hover:text-surface-900'
            )}
            onClick={onClose}
          >
            <Icon size={17} />{label}
          </NavLink>
        ))}
      </nav>

      {/* Admin info + logout — only in sidebar */}
      <div className="px-3 py-4 border-t border-surface-100">
        <div className="flex items-center gap-3 px-2 py-2 rounded-xl bg-surface-50 mb-2">
          <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold text-sm flex-shrink-0">
            A
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-surface-900 truncate">{admin?.name}</p>
            <p className="text-[10px] text-surface-400 truncate">{admin?.email}</p>
          </div>
        </div>
        <button onClick={onLogout}
          className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-500 hover:bg-red-50 rounded-xl transition-colors">
          <LogOut size={15} /> Logout
        </button>
      </div>
    </div>
  )
}

export default function AdminLayout() {
  const { admin, adminLogout } = useAdmin()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const navigate = useNavigate()

  const handleLogout = () => { adminLogout(); navigate('/login') }

  return (
    <div className="flex h-screen bg-surface-50 overflow-hidden">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-56 flex-col flex-shrink-0 bg-white border-r border-surface-200 shadow-sm">
        <SidebarContent admin={admin} onLogout={handleLogout} />
      </aside>

      {/* Mobile sidebar overlay — always rendered, animated */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${sidebarOpen ? 'bg-black/30 pointer-events-auto' : 'bg-transparent pointer-events-none'}`}
        onClick={() => setSidebarOpen(false)}
      />
      <aside className={`fixed right-0 top-0 bottom-0 z-50 w-56 bg-white border-l border-surface-200 shadow-2xl lg:hidden flex flex-col transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <SidebarContent admin={admin} onLogout={handleLogout} onClose={() => setSidebarOpen(false)} />
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">

        {/* Topbar — Logo LEFT, hamburger RIGHT on mobile */}
        <header className="h-14 flex items-center justify-between px-4 bg-white border-b border-surface-200 flex-shrink-0">

          {/* Left: Logo always visible on mobile, breadcrumb on desktop */}
          <div className="flex items-center gap-3">
            <div className="lg:hidden">
              <Logo />
            </div>
            <div className="hidden lg:flex items-center gap-1 text-xs text-surface-400">
              <span>Admin</span>
              <ChevronRight size={12} />
              <span className="text-surface-700 font-medium">Panel</span>
            </div>
          </div>

          {/* Right: hamburger ONLY on mobile — no duplicate logout */}
          <button
            onClick={() => setSidebarOpen(p => !p)}
            className="lg:hidden p-2 rounded-xl hover:bg-surface-100 transition-colors"
            aria-label="Toggle menu"
          >
            <div className="relative w-5 h-5">
              <Menu size={20} className={`text-surface-600 absolute inset-0 transition-all duration-300 ${sidebarOpen ? 'opacity-0 rotate-90 scale-50' : 'opacity-100 rotate-0 scale-100'}`} />
              <X    size={20} className={`text-surface-600 absolute inset-0 transition-all duration-300 ${sidebarOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'}`} />
            </div>
          </button>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-3 sm:p-5 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}