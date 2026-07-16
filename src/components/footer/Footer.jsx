import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Instagram, Twitter, Facebook } from 'lucide-react'

const EXPLORE_LINKS = [
  { to: '/',                  label: 'Home'        },
  { to: '/cars',              label: 'Our Fleet'   },
  { to: '/ai-recommendation', label: 'AI Car Picks'},
  { to: '/wishlist',          label: 'Wishlist'    },
]

const ACCOUNT_LINKS = [
  { to: '/login',     label: 'Login'       },
  { to: '/register',  label: 'Register'    },
  { to: '/dashboard', label: 'My Bookings' },
  { to: '/dashboard', label: 'Profile'     },
]

const SOCIALS = [
  { Icon: Instagram, href: '#', label: 'Instagram' },
  { Icon: Twitter,   href: '#', label: 'Twitter'   },
  { Icon: Facebook,  href: '#', label: 'Facebook'  },
]

// WhatsApp link with pre-filled message — text only, no icon in footer credit
const WA_NUMBER = '918624913335'
const WA_MSG = encodeURIComponent('Hi Kaif, I would like to know more about your website development services.')
const WA_LINK = `https://wa.me/${WA_NUMBER}?text=${WA_MSG}`

export default function Footer() {
  return (
    <footer className="relative bg-[#0d1117] text-slate-400 overflow-hidden">
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/60 to-transparent" />
      {/* Subtle glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-primary-600/5 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-14 pb-8">

        {/* Main grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-8 mb-10">

          {/* Brand — full width on mobile, navbar-style logo */}
          <div className="col-span-2 sm:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-4 group w-fit">
              <div className="relative w-9 h-9 flex-shrink-0">
                <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-md shadow-primary-500/30 group-hover:shadow-primary-500/50 transition-shadow duration-300">
                  KM
                </div>
                <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-yellow-400 rounded-full border-2 border-[#0d1117]" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display text-lg text-white leading-tight">
                  Car <span className="text-primary-400">Rentals</span>
                </span>
                <span className="text-[9px] text-slate-500 font-medium tracking-widest uppercase leading-tight">
                  Kolhapur · Since 2018
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-500 mb-5 max-w-xs">
              Kolhapur's premium car rental service since 2018. Drive in style, arrive with grace.
            </p>
            <div className="flex gap-2.5">
              {SOCIALS.map(({ Icon, href, label }) => (
                <a key={label} href={href} aria-label={label}
                  className="w-9 h-9 rounded-xl bg-white/5 border border-white/[0.08] flex items-center justify-center text-slate-500 hover:text-white hover:bg-primary-600 hover:border-primary-600 transition-all duration-200">
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div className="col-span-1">
            <h4 className="text-xs font-semibold text-white uppercase tracking-widest mb-4">Explore</h4>
            <ul className="space-y-3">
              {EXPLORE_LINKS.map(({ to, label }) => (
                <li key={label}>
                  <Link to={to}
                    className="text-sm text-slate-500 hover:text-white transition-colors duration-150 flex items-center gap-1.5 group w-fit">
                    <span className="w-0 group-hover:w-2.5 h-px bg-primary-500 transition-all duration-200 flex-shrink-0" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div className="col-span-1">
            <h4 className="text-xs font-semibold text-white uppercase tracking-widest mb-4">Account</h4>
            <ul className="space-y-3">
              {ACCOUNT_LINKS.map(({ to, label }) => (
                <li key={label}>
                  <Link to={to}
                    className="text-sm text-slate-500 hover:text-white transition-colors duration-150 flex items-center gap-1.5 group w-fit">
                    <span className="w-0 group-hover:w-2.5 h-px bg-primary-500 transition-all duration-200 flex-shrink-0" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact — full width on mobile */}
          <div className="col-span-2 sm:col-span-2 lg:col-span-1">
            <h4 className="text-xs font-semibold text-white uppercase tracking-widest mb-4">Contact</h4>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-primary-500 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-slate-500 leading-relaxed">
                  Kolhapur, Maharashtra – 416122, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="text-primary-500 flex-shrink-0" />
                <a href="tel:+919876543210" className="text-sm text-slate-500 hover:text-white transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} className="text-primary-500 flex-shrink-0" />
                <a href="mailto:hello@kmcarrentals.in" className="text-sm text-slate-500 hover:text-white transition-colors break-all">
                  hello@kmcarrentals.in
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider — gradient shine */}
        <div className="relative h-px mb-6 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-500/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse" />
        </div>

        {/* Bottom bar — left/right on desktop, centered on mobile */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">

          {/* Copyright — left on desktop */}
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} KM Car Rentals. All rights reserved.
          </p>

          {/* Developer credit — text only, theme-matched blue, no WhatsApp icon */}
          <p className="text-xs text-slate-600 flex items-center justify-center flex-wrap gap-1.5">
            <span>Designed &amp; Developed by</span>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-400 font-semibold hover:text-primary-300 transition-colors"
            >
              Kaif Mulla
            </a>
          </p>

        </div>
      </div>
    </footer>
  )
}