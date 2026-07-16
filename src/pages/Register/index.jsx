import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Mail, Lock, User, Phone, Eye, EyeOff, ArrowRight, UserPlus, AlertCircle, CheckCircle2 } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { validateRegisterForm } from '../../utils/validators'
import clsx from 'clsx'

export default function Register() {
  const [form, setForm]         = useState({ name: '', email: '', phone: '', password: '', confirm: '' })
  const [errors, setErrors]     = useState({})
  const [touched, setTouched]   = useState({})
  const [showPass, setShowPass] = useState(false)
  const [showConf, setShowConf] = useState(false)
  const [loading, setLoading]   = useState(false)
  const [serverErr, setServerErr] = useState('')
  const { register }            = useAuth()
  const navigate                = useNavigate()

  const set = (k, v) => {
    const newForm = { ...form, [k]: v }
    setForm(newForm)
    setServerErr('')
    if (touched[k]) {
      const { errors: errs } = validateRegisterForm(newForm)
      setErrors(p => ({ ...p, [k]: errs[k] || '' }))
      // Re-validate confirm if password changes
      if (k === 'password' && touched.confirm) {
        setErrors(p => ({ ...p, confirm: errs.confirm || '' }))
      }
    }
  }

  const handleBlur = (k) => {
    setTouched(p => ({ ...p, [k]: true }))
    const { errors: errs } = validateRegisterForm(form)
    setErrors(p => ({ ...p, [k]: errs[k] || '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const allTouched = { name: true, email: true, phone: true, password: true, confirm: true }
    setTouched(allTouched)
    const { valid, errors: errs } = validateRegisterForm(form)
    if (!valid) { setErrors(errs); return }
    setLoading(true); setServerErr('')
    const result = await register(form)
    setLoading(false)
    if (result.success) navigate('/')
    else setServerErr(result.error || 'Registration failed. Please try again.')
  }

  const isValid = (k) => touched[k] && !errors[k] && form[k]
  const hasErr  = (k) => touched[k] && errors[k]

  const inputClass = (k) => clsx('input-base pl-10 transition-all duration-200',
    hasErr(k)   ? 'border-red-400 focus:border-red-400 bg-red-50/50' :
    isValid(k)  ? 'border-emerald-400 focus:border-emerald-400' : ''
  )

  // Password strength
  const pwStrength = () => {
    const p = form.password
    if (!p) return null
    if (p.length < 6) return { label: 'Too short', color: 'bg-red-500', w: 'w-1/4' }
    if (p.length < 8 || !/\d/.test(p) || !/[A-Za-z]/.test(p)) return { label: 'Weak', color: 'bg-amber-500', w: 'w-2/4' }
    if (p.length < 12) return { label: 'Good', color: 'bg-primary-500', w: 'w-3/4' }
    return { label: 'Strong', color: 'bg-emerald-500', w: 'w-full' }
  }
  const strength = pwStrength()

  return (
    <>
      <Helmet><title>Register — KM Car Rentals</title></Helmet>
      <div className="min-h-screen flex flex-col md:flex-row">

        {/* Left panel */}
        <div className="hidden md:flex md:w-1/2 lg:w-[45%] relative flex-col justify-between p-10 lg:p-14 overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #1a3dbd 0%, #2563eb 45%, #1e40af 100%)' }}>
          <div className="absolute inset-0 opacity-[0.07]"
            style={{ backgroundImage:"url(\"data:image/svg+xml,%3Csvg width='32' height='32' viewBox='0 0 32 32' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='2' cy='2' r='1.5' fill='%23fff'/%3E%3C/svg%3E\")", backgroundSize:'32px 32px' }} />
          <div className="absolute top-1/4 -left-10 w-64 h-64 bg-blue-400/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-0 w-48 h-48 bg-indigo-600/20 rounded-full blur-3xl" />
          <div className="relative z-10 flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 bg-white/15 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/20">
                <span className="text-white font-bold text-sm">KM</span>
              </div>
              <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-yellow-400 rounded-full border-2 border-blue-600" />
            </div>
            <div>
              <p className="text-white font-display text-lg">Car Rentals</p>
              <p className="text-blue-200 text-[10px] uppercase tracking-widest">Kolhapur · Since 2018</p>
            </div>
          </div>
          <div className="relative z-10">
            <h2 className="font-display text-4xl lg:text-5xl text-white font-light leading-tight mb-5">
              Join <em className="text-yellow-400 not-italic">thousands</em><br/>of happy drivers.
            </h2>
            <p className="text-blue-200 text-base leading-relaxed mb-8 max-w-xs">
              Create your free account in seconds. Access bookings, wishlist, and exclusive offers.
            </p>
            {['Instant booking confirmation','Track all your rentals','Save favourite cars'].map(t => (
              <div key={t} className="flex items-center gap-3 mb-3">
                <div className="w-5 h-5 bg-white/15 rounded-full flex items-center justify-center text-yellow-400 text-xs font-bold flex-shrink-0">✓</div>
                <span className="text-blue-100 text-sm">{t}</span>
              </div>
            ))}
          </div>
          <p className="relative z-10 text-blue-300/60 text-xs">© {new Date().getFullYear()} KM Car Rentals</p>
        </div>

        {/* Right panel */}
        <div className="flex-1 flex flex-col items-center justify-center px-5 sm:px-8 py-10 bg-surface-50">
          {/* Mobile logo */}
          <div className="md:hidden w-full max-w-sm mb-8">
            <div className="flex items-center gap-2.5">
              <div className="relative w-9 h-9">
                <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-md">KM</div>
                <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-yellow-400 rounded-full border-2 border-white" />
              </div>
              <div>
                <p className="font-display text-lg text-surface-900">Car <span className="text-primary-500">Rentals</span></p>
                <p className="text-[9px] text-surface-400 uppercase tracking-widest">Kolhapur · Since 2018</p>
              </div>
            </div>
          </div>

          <div className="w-full max-w-sm bg-white rounded-3xl shadow-elegant border border-surface-100 p-6 sm:p-8">
            <div className="mb-6">
              <h1 className="font-display text-2xl sm:text-3xl text-surface-900 mb-1">Create account</h1>
              <p className="text-surface-400 text-sm">Start your journey today — it's free!</p>
            </div>

            {serverErr && (
              <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl mb-4">
                <AlertCircle size={15} className="text-red-500 flex-shrink-0" />
                <p className="text-sm text-red-600">{serverErr}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">

              {/* Name */}
              <div>
                <label className="label-base">Full Name</label>
                <div className="relative">
                  <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-surface-400 pointer-events-none" />
                  <input type="text" className={clsx(inputClass('name'), 'pr-10')}
                    placeholder="Rahul Sharma"
                    value={form.name} onChange={e => set('name', e.target.value)} onBlur={() => handleBlur('name')} />
                  {isValid('name') && <CheckCircle2 size={15} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-emerald-500 pointer-events-none" />}
                </div>
                {hasErr('name') && <p className="flex items-center gap-1.5 text-xs text-red-500 mt-1.5"><AlertCircle size={11} />{errors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="label-base">Email Address</label>
                <div className="relative">
                  <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-surface-400 pointer-events-none" />
                  <input type="email" className={clsx(inputClass('email'), 'pr-10')}
                    placeholder="rahul@email.com"
                    value={form.email} onChange={e => set('email', e.target.value)} onBlur={() => handleBlur('email')} />
                  {isValid('email') && <CheckCircle2 size={15} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-emerald-500 pointer-events-none" />}
                </div>
                {hasErr('email') && <p className="flex items-center gap-1.5 text-xs text-red-500 mt-1.5"><AlertCircle size={11} />{errors.email}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="label-base">Mobile Number <span className="text-surface-400 font-normal">(optional)</span></label>
                <div className="relative">
                  <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-surface-400 pointer-events-none" />
                  <input type="tel" className={clsx(inputClass('phone'), 'pr-10')}
                    placeholder="+91 98765 43210"
                    value={form.phone} onChange={e => set('phone', e.target.value)} onBlur={() => handleBlur('phone')} />
                  {isValid('phone') && form.phone && <CheckCircle2 size={15} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-emerald-500 pointer-events-none" />}
                </div>
                {hasErr('phone') && <p className="flex items-center gap-1.5 text-xs text-red-500 mt-1.5"><AlertCircle size={11} />{errors.phone}</p>}
              </div>

              {/* Password */}
              <div>
                <label className="label-base">Password</label>
                <div className="relative">
                  <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-surface-400 pointer-events-none" />
                  <input type={showPass ? 'text' : 'password'} className={clsx(inputClass('password'), 'pr-10')}
                    placeholder="••••••••"
                    value={form.password} onChange={e => set('password', e.target.value)} onBlur={() => handleBlur('password')} />
                  <button type="button" onClick={() => setShowPass(p => !p)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-surface-400 hover:text-surface-600">
                    {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
                {/* Strength bar */}
                {form.password && (
                  <div className="mt-2">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-[10px] text-surface-400">Password strength</p>
                      <p className={clsx('text-[10px] font-semibold',
                        strength?.label === 'Strong' ? 'text-emerald-500' :
                        strength?.label === 'Good' ? 'text-primary-500' :
                        strength?.label === 'Weak' ? 'text-amber-500' : 'text-red-500'
                      )}>{strength?.label}</p>
                    </div>
                    <div className="h-1 bg-surface-100 rounded-full overflow-hidden">
                      <div className={clsx('h-full rounded-full transition-all duration-300', strength?.color, strength?.w)} />
                    </div>
                  </div>
                )}
                {hasErr('password') && <p className="flex items-center gap-1.5 text-xs text-red-500 mt-1.5"><AlertCircle size={11} />{errors.password}</p>}
                {!hasErr('password') && (
                  <p className="text-[10px] text-surface-400 mt-1.5">Min 8 characters with at least 1 letter and 1 number</p>
                )}
              </div>

              {/* Confirm password */}
              <div>
                <label className="label-base">Confirm Password</label>
                <div className="relative">
                  <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-surface-400 pointer-events-none" />
                  <input type={showConf ? 'text' : 'password'} className={clsx(inputClass('confirm'), 'pr-10')}
                    placeholder="••••••••"
                    value={form.confirm} onChange={e => set('confirm', e.target.value)} onBlur={() => handleBlur('confirm')} />
                  <button type="button" onClick={() => setShowConf(p => !p)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-surface-400 hover:text-surface-600">
                    {showConf ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
                {hasErr('confirm') && <p className="flex items-center gap-1.5 text-xs text-red-500 mt-1.5"><AlertCircle size={11} />{errors.confirm}</p>}
                {isValid('confirm') && form.confirm && (
                  <p className="flex items-center gap-1.5 text-xs text-emerald-500 mt-1.5"><CheckCircle2 size={11} />Passwords match</p>
                )}
              </div>

              <button type="submit" disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-primary-500 hover:bg-primary-600 text-white text-sm font-bold transition-all active:scale-[0.98] disabled:opacity-70 shadow-sm shadow-primary-500/30 mt-2">
                {loading
                  ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Creating account...</>
                  : <><UserPlus size={16} /> Create Account</>}
              </button>
            </form>

            <p className="text-center text-sm text-surface-400 mt-5">
              Already have an account?{' '}
              <Link to="/login" className="text-primary-500 font-semibold hover:text-primary-600">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  )
}