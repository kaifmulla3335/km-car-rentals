import { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Menu, X, Heart, LogOut, LayoutDashboard, Sparkles, ChevronDown } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useWishlist } from '../../context/WishlistContext'
import clsx from 'clsx'

const NAV_LINKS = [
  { to: '/',                  label: 'Home'     },
  { to: '/about',             label: 'About'    },
  { to: '/cars',              label: 'Fleet'    },
  { to: '/ai-recommendation', label: 'AI Picks', icon: <Sparkles size={13} className="text-yellow-500" /> },
]

export default function Navbar() {
  const [open, setOpen]         = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [userMenu, setUserMenu] = useState(false)
  const { user, isAuthenticated, logout } = useAuth()
  const { count } = useWishlist()
  const navigate = useNavigate()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const handleLogout = () => { logout(); setUserMenu(false); setOpen(false); navigate('/') }

  return (
    <>
      <nav className={clsx(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-[0_1px_20px_rgba(0,0,0,0.08)] border-b border-surface-100'
          : 'bg-white/90 backdrop-blur-md'
      )}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 group flex-shrink-0">
              <div className="relative w-9 h-9 flex-shrink-0">
                <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-md shadow-primary-500/30 group-hover:shadow-primary-500/50 transition-shadow duration-300">
                  KM
                </div>
                <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-yellow-400 rounded-full border-2 border-white" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display text-lg text-surface-900 leading-tight">
                  Car <span className="text-primary-500">Rentals</span>
                </span>
                <span className="text-[9px] text-surface-400 font-medium tracking-widest uppercase leading-tight hidden sm:block">
                  Kolhapur · Since 2018
                </span>
              </div>
            </Link>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center bg-surface-100/80 rounded-2xl p-1 gap-0.5">
              {NAV_LINKS.map(({ to, label, icon }) => (
                <NavLink key={to} to={to} end={to === '/'}
                  className={({ isActive }) => clsx(
                    'flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200',
                    isActive
                      ? 'bg-white text-primary-600 shadow-sm shadow-surface-200'
                      : 'text-surface-500 hover:text-surface-900 hover:bg-white/60'
                  )}
                >
                  {icon}{label}
                </NavLink>
              ))}
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {/* Wishlist */}
              <Link to="/wishlist"
                className="relative w-9 h-9 flex items-center justify-center rounded-xl text-surface-500 hover:bg-surface-100 hover:text-red-500 transition-all duration-200"
              >
                <Heart size={18} />
                {count > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                    {count > 9 ? '9+' : count}
                  </span>
                )}
              </Link>

              {/* Auth — desktop */}
              {isAuthenticated ? (
                <div className="relative hidden md:block">
                  <button onClick={() => setUserMenu(p => !p)}
                    className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-xl border border-surface-200 hover:border-primary-300 hover:bg-surface-50 transition-all duration-200">
                    <img src={user.avatar} alt={user.name}
                      className="w-7 h-7 rounded-lg object-cover bg-primary-100 flex-shrink-0"
                      onError={e => { e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=3b82f6&color=fff&size=28` }}
                    />
                    <span className="text-sm font-medium text-surface-700 max-w-[80px] truncate">
                      {user.name.split(' ')[0]}
                    </span>
                    <ChevronDown size={14} className={clsx('text-surface-400 transition-transform duration-200', userMenu && 'rotate-180')} />
                  </button>
                  {userMenu && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setUserMenu(false)} />
                      <div className="absolute right-0 top-12 z-20 w-52 bg-white rounded-2xl border border-surface-200 shadow-xl py-1.5 animate-fade-in overflow-hidden">
                        <div className="px-4 py-2.5 border-b border-surface-100 mb-1">
                          <p className="text-sm font-semibold text-surface-900 truncate">{user.name}</p>
                          <p className="text-xs text-surface-400 truncate mt-0.5">{user.email}</p>
                        </div>
                        <Link to="/dashboard" onClick={() => setUserMenu(false)}
                          className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-surface-600 hover:bg-surface-50 hover:text-surface-900 transition-colors">
                          <LayoutDashboard size={15} className="text-primary-500" /> Dashboard
                        </Link>
                        <div className="border-t border-surface-100 mt-1 pt-1">
                          <button onClick={handleLogout}
                            className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors">
                            <LogOut size={15} /> Logout
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <Link to="/login"
                  className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white text-sm font-semibold rounded-xl transition-all shadow-sm active:scale-[0.97]">
                  Login
                </Link>
              )}

              {/* Hamburger — mobile only */}
              <button
                onClick={() => setOpen(p => !p)}
                className="md:hidden p-2 rounded-xl hover:bg-surface-100 transition-colors"
                aria-label="Toggle menu"
              >
                <div className="relative w-5 h-5">
                  <Menu size={20} className={`text-surface-600 absolute inset-0 transition-all duration-300 ${open ? 'opacity-0 rotate-90 scale-50' : 'opacity-100 rotate-0 scale-100'}`} />
                  <X    size={20} className={`text-surface-600 absolute inset-0 transition-all duration-300 ${open ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'}`} />
                </div>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* ── Mobile backdrop ── */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${open ? 'bg-black/30 pointer-events-auto' : 'bg-transparent pointer-events-none'}`}
        onClick={() => setOpen(false)}
      />

      {/* ── Mobile slide-in menu from RIGHT ── */}
      <div className={`fixed right-0 top-0 bottom-0 z-50 w-56 bg-white border-l border-surface-200 shadow-2xl md:hidden flex flex-col transition-transform duration-300 ease-in-out ${open ? 'translate-x-0' : 'translate-x-full'}`}>
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3.5 border-b border-surface-100">
          <p className="text-xs font-semibold text-surface-900 uppercase tracking-widest">Navigation</p>
          <button onClick={() => setOpen(false)} className="p-1.5 rounded-lg hover:bg-surface-100">
            <X size={16} className="text-surface-500" />
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV_LINKS.map(({ to, label, icon }) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}
              className={({ isActive }) => clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all',
                isActive ? 'bg-primary-500 text-white shadow-sm' : 'text-surface-600 hover:bg-surface-100 hover:text-surface-900'
              )}
            >
              {icon || <span className="w-4" />}{label}
            </NavLink>
          ))}

          {/* Divider */}
          {isAuthenticated && (
            <div className="pt-2 mt-2 border-t border-surface-100 space-y-1">
              <Link to="/dashboard" onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-surface-600 hover:bg-surface-100 hover:text-surface-900 transition-all">
                <LayoutDashboard size={16} className="text-primary-500" /> Dashboard
              </Link>
            </div>
          )}
        </nav>

        {/* Bottom: auth */}
        <div className="px-3 py-4 border-t border-surface-100">
          {isAuthenticated ? (
            <>
              <div className="flex items-center gap-3 px-2 py-2 rounded-xl bg-surface-50 mb-2">
                <img src={user?.avatar} alt={user?.name}
                  className="w-8 h-8 rounded-lg object-cover bg-primary-100 flex-shrink-0"
                  onError={e => { e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name||'U')}&background=3b82f6&color=fff&size=32` }}
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-surface-900 truncate">{user?.name}</p>
                  <p className="text-[10px] text-surface-400 truncate">{user?.email}</p>
                </div>
              </div>
              <button onClick={handleLogout}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-500 hover:bg-red-50 rounded-xl transition-colors">
                <LogOut size={15} /> Logout
              </button>
            </>
          ) : (
            <Link to="/login" onClick={() => setOpen(false)}
              className="flex items-center justify-center w-full py-3 bg-primary-500 text-white font-semibold rounded-xl text-sm hover:bg-primary-600 transition-colors">
              Login / Register
            </Link>
          )}
        </div>
      </div>
    </>
  )
}