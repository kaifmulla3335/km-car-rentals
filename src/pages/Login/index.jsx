import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Mail, Lock, Eye, EyeOff, ShieldCheck, User, ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useAdmin } from '../../context/AdminContext'
import { validateLoginForm } from '../../utils/validators'
import clsx from 'clsx'

export default function Login() {
  const [mode, setMode]           = useState('user')
  const [form, setForm]           = useState({ email: '', password: '' })
  const [errors, setErrors]       = useState({})
  const [touched, setTouched]     = useState({})
  const [showPass, setShowPass]   = useState(false)
  const [loading, setLoading]     = useState(false)
  const [serverErr, setServerErr] = useState('')
  const { login }                 = useAuth()
  const { adminLogin }            = useAdmin()
  const navigate                  = useNavigate()
  const location                  = useLocation()
  const from = location.state?.from?.pathname || '/'

  const set = (k, v) => {
    setForm(p => ({ ...p, [k]: v }))
    setServerErr('')
    if (touched[k]) {
      const { errors: errs } = validateLoginForm({ ...form, [k]: v })
      setErrors(p => ({ ...p, [k]: errs[k] || '' }))
    }
  }

  const handleBlur = (k) => {
    setTouched(p => ({ ...p, [k]: true }))
    const { errors: errs } = validateLoginForm(form)
    setErrors(p => ({ ...p, [k]: errs[k] || '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setTouched({ email: true, password: true })
    if (mode === 'user') {
      const { valid, errors: errs } = validateLoginForm(form)
      if (!valid) { setErrors(errs); return }
    }
    setLoading(true); setServerErr('')
    if (mode === 'admin') {
      const result = await adminLogin(form)
      setLoading(false)
      if (result.success) navigate('/admin/dashboard')
      else setServerErr(result.error || 'Invalid admin credentials')
    } else {
      const result = await login(form)
      setLoading(false)
      if (result.success) navigate(from, { replace: true })
      else setServerErr(result.error || 'Invalid email or password')
    }
  }

  const inputClass = (k) => clsx('input-base pl-10 transition-all duration-200',
    errors[k] && touched[k]   ? 'border-red-400 focus:border-red-400 focus:ring-red-400/20 bg-red-50/50' :
    touched[k] && !errors[k] && form[k] ? 'border-emerald-400 focus:border-emerald-400' : ''
  )

  return (
    <>
      <Helmet><title>Login — KM Car Rentals</title></Helmet>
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
              Your journey<br/>starts <em className="text-yellow-400 not-italic">here.</em>
            </h2>
            <p className="text-blue-200 text-base leading-relaxed mb-8 max-w-xs">
              Premium cars, instant booking, zero hassle. Kolhapur's most trusted rental since 2018.
            </p>
            {['Free cancellation up to 24 hours','No hidden charges, ever','AI-powered car recommendations'].map(t => (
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
              <h1 className="font-display text-2xl sm:text-3xl text-surface-900 mb-1">Welcome back</h1>
              <p className="text-surface-400 text-sm">Sign in to continue</p>
            </div>

            {/* Toggle */}
            <div className="flex gap-1 p-1 bg-surface-100 rounded-2xl mb-5">
              {[{id:'user',Icon:User,label:'User Login'},{id:'admin',Icon:ShieldCheck,label:'Admin Login'}].map(({id,Icon,label}) => (
                <button key={id} onClick={() => { setMode(id); setErrors({}); setTouched({}); setServerErr('') }}
                  className={clsx('flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200',
                    mode === id
                      ? id === 'admin' ? 'bg-surface-800 text-white shadow-sm' : 'bg-white text-primary-600 shadow-sm'
                      : 'text-surface-500 hover:text-surface-700')}>
                  <Icon size={14} />{label}
                </button>
              ))}
            </div>

            {/* Server error */}
            {serverErr && (
              <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl mb-4">
                <AlertCircle size={15} className="text-red-500 flex-shrink-0" />
                <p className="text-sm text-red-600">{serverErr}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Email */}
              <div>
                <label className="label-base">Email address</label>
                <div className="relative">
                  <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-surface-400 pointer-events-none" />
                  <input type="email" className={clsx(inputClass('email'), 'pr-10')}
                    placeholder={mode === 'admin' ? 'admin@kmrentals.in' : 'you@email.com'}
                    value={form.email} onChange={e => set('email', e.target.value)} onBlur={() => handleBlur('email')} />
                  {touched.email && !errors.email && form.email && (
                    <CheckCircle2 size={15} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-emerald-500 pointer-events-none" />
                  )}
                </div>
                {touched.email && errors.email && (
                  <p className="flex items-center gap-1.5 text-xs text-red-500 mt-1.5"><AlertCircle size={11} />{errors.email}</p>
                )}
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
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-surface-400 hover:text-surface-600 transition-colors">
                    {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
                {touched.password && errors.password && (
                  <p className="flex items-center gap-1.5 text-xs text-red-500 mt-1.5"><AlertCircle size={11} />{errors.password}</p>
                )}
              </div>

              <button type="submit" disabled={loading}
                className={clsx('w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl text-sm font-bold transition-all active:scale-[0.98] disabled:opacity-70 shadow-sm mt-2',
                  mode === 'admin' ? 'bg-surface-900 hover:bg-surface-800 text-white' : 'bg-primary-500 hover:bg-primary-600 text-white shadow-primary-500/30')}>
                {loading
                  ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Signing in...</>
                  : mode === 'admin' ? <><ShieldCheck size={16} /> Admin Sign In</> : <>Sign In <ArrowRight size={16} /></>}
              </button>
            </form>

            {mode === 'user' && (
              <p className="text-center text-sm text-surface-400 mt-5">
                Don't have an account?{' '}
                <Link to="/register" className="text-primary-500 font-semibold hover:text-primary-600">Register free</Link>
              </p>
            )}
            {mode === 'admin' && (
              <div className="mt-4 p-3 bg-surface-50 rounded-xl border border-surface-200">
                <p className="text-xs text-surface-500 font-medium mb-1">Demo credentials</p>
                <p className="text-xs font-mono text-surface-600">admin@kmrentals.in / admin123</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}