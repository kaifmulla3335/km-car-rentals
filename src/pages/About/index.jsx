import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { ArrowRight, Shield, Users, MapPin, Award, Car, Heart } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

const VALUES = [
  { Icon: Shield, title: 'Trust & Safety',     desc: 'Every vehicle insured and inspected before it reaches you.',          bg: 'bg-emerald-50', text: 'text-emerald-600' },
  { Icon: Heart,  title: 'Customer First',     desc: 'Your journey matters. We go the extra mile, every time.',             bg: 'bg-rose-50',    text: 'text-rose-600'    },
  { Icon: Award,  title: 'Premium Quality',    desc: 'Only well-maintained, clean, and reliable cars make our fleet.',      bg: 'bg-amber-50',   text: 'text-amber-600'   },
  { Icon: Users,  title: 'Local Expertise',    desc: 'Kolhapur born and raised — we know the roads, you can trust the ride.', bg: 'bg-purple-50',  text: 'text-purple-600'  },
]

/* ── Count-up hook ── */
function useCountUp(target, duration = 1600, start = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!start) return
    let startTime = null
    const step = (ts) => {
      if (!startTime) startTime = ts
      const progress = Math.min((ts - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))
      if (progress < 1) requestAnimationFrame(step)
      else setCount(target)
    }
    requestAnimationFrame(step)
  }, [start, target, duration])
  return count
}

function StatCard({ num, suffix, label, delay, inView }) {
  const [started, setStarted] = useState(false)
  useEffect(() => {
    if (!inView) return
    const t = setTimeout(() => setStarted(true), delay)
    return () => clearTimeout(t)
  }, [inView, delay])
  const count = useCountUp(num, 1600, started)
  return (
    <div className="text-center bg-white rounded-2xl border border-surface-100 shadow-card py-5 sm:py-6 px-2 sm:px-3">
      <div className="text-2xl sm:text-3xl font-bold text-primary-600 tabular-nums leading-none">
        {count}{suffix}
      </div>
      <div className="text-[11px] sm:text-sm text-surface-500 mt-1.5">{label}</div>
    </div>
  )
}

const STATS = [
  { num: 500, suffix: '+', label: 'Premium Cars'    },
  { num: 50,  suffix: '+', label: 'Locations'       },
  { num: 8,   suffix: '+', label: 'Years of Trust'  },
  { num: 99,  suffix: '%', label: 'Happy Customers' },
]

export default function About() {
  const statsRef = useRef(null)
  const [statsInView, setStatsInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStatsInView(true) }, { threshold: 0.3 })
    if (statsRef.current) obs.observe(statsRef.current)
    return () => obs.disconnect()
  }, [])

  return (
    <>
      <Helmet>
        <title>About Us — KM Car Rentals</title>
        <meta name="description" content="Learn about KM Car Rentals — Kolhapur's most trusted premium car rental service since 2018." />
      </Helmet>

      {/* ── Hero ── */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white pt-28 pb-20 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage:"url(\"data:image/svg+xml,%3Csvg width='32' height='32' viewBox='0 0 32 32' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='2' cy='2' r='1.5' fill='%23fff'/%3E%3C/svg%3E\")", backgroundSize:'32px 32px' }} />
        <div className="container-app relative z-10 max-w-3xl mx-auto px-4">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
            <span className="text-[11px] sm:text-sm font-medium whitespace-nowrap">About KM Car Rentals</span>
          </div>
          <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-bold mb-5 leading-tight sm:whitespace-nowrap">
            <span className="block sm:inline">Driving Kolhapur</span>{' '}
            <span className="block sm:inline text-yellow-400">Since 2018</span>
          </h1>
          <p className="text-base sm:text-xl text-blue-100 max-w-xl mx-auto">
            We started with one simple idea — renting a car shouldn't be complicated. Today, we're Kolhapur's most trusted name in premium car rentals.
          </p>
        </div>
      </section>

      {/* ── Story ── */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container-app max-w-4xl mx-auto px-4">
          <div className="text-center mb-10 sm:mb-12">
            <p className="text-primary-600 font-semibold tracking-wide uppercase text-sm mb-2">Our Story</p>
            <h2 className="text-2xl sm:text-4xl font-bold text-surface-900">
              Built on trust, <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-800">driven by passion</span>
            </h2>
          </div>
          <div className="space-y-4 text-surface-600 text-sm sm:text-base leading-relaxed">
            <p>
              KM Car Rentals began in 2018 with a single hatchback and a big dream — to make car rentals in Kolhapur simple, transparent, and reliable. What started as a small local operation has grown into a fleet of over 500 premium vehicles, serving thousands of happy customers across the city and beyond.
            </p>
            <p>
              We believe every journey deserves a great car. Whether it's a quick city errand, an airport pickup, or a weekend getaway, our fleet of hatchbacks, sedans, SUVs, and luxury cars is ready to take you there — clean, serviced, and fully insured.
            </p>
            <p>
              Today, with 5 pickup points across Kolhapur and a dedicated 24/7 support team, we're proud to be the city's go-to choice for hassle-free car rentals.
            </p>
          </div>
        </div>
      </section>

      {/* ── Stats strip ── */}
      <section className="py-12 sm:py-16 bg-surface-50">
        <div className="container-app max-w-5xl mx-auto px-4">
          <div ref={statsRef} className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-6">
            {STATS.map(({ num, suffix, label }, i) => (
              <StatCard key={label} num={num} suffix={suffix} label={label} delay={i * 150} inView={statsInView} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container-app max-w-6xl mx-auto px-4">
          <div className="text-center mb-10 sm:mb-12">
            <p className="text-primary-600 font-semibold tracking-wide uppercase text-sm mb-2">What We Stand For</p>
            <h2 className="text-2xl sm:text-4xl font-bold text-surface-900">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-800">core values</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {VALUES.map(({ Icon, title, desc, bg, text }) => (
              <div key={title}
                className="bg-white rounded-2xl border border-surface-100 p-4 sm:p-5 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300">
                <div className={`w-10 h-10 sm:w-11 sm:h-11 ${bg} ${text} rounded-xl flex items-center justify-center mb-3`}>
                  <Icon size={20} />
                </div>
                <h3 className="font-display text-sm sm:text-base text-surface-900 mb-1.5">{title}</h3>
                <p className="text-surface-500 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 sm:py-20 bg-surface-50">
        <div className="container-app max-w-6xl mx-auto px-4">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary-600 to-primary-800 p-8 sm:p-12 text-white shadow-2xl text-center">
            <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/4 blur-3xl" />
            <div className="relative z-10">
              <Car size={36} className="mx-auto mb-4 text-yellow-400" />
              <h2 className="font-bold text-xl sm:text-3xl text-white mb-3">
                Ready to hit the road?
              </h2>
              <p className="text-blue-100 text-sm sm:text-base max-w-md mx-auto mb-7">
                Browse our fleet and book your perfect car in under 2 minutes.
              </p>
              <Link to="/cars"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white text-primary-600 font-semibold rounded-xl hover:bg-blue-50 transition-all text-sm sm:text-base shadow-lg">
                Browse Fleet <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}