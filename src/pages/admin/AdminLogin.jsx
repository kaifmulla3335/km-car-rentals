import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Lock, Mail, Eye, EyeOff, ShieldCheck } from 'lucide-react'
import { useAdmin } from '../../context/AdminContext'

export default function AdminLogin() {
  const [form, setForm]       = useState({ email: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [error, setError]     = useState('')
  const [loading, setLoading] = useState(false)
  const { adminLogin }        = useAdmin()
  const navigate              = useNavigate()

  const set = (k, v) => { setForm(p => ({ ...p, [k]: v })); setError('') }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    const result = await adminLogin(form)
    setLoading(false)
    if (result.success) navigate('/admin/dashboard')
    else setError(result.error)
  }

  return (
    <>
      <Helmet><title>Admin Login — KM Car Rentals</title></Helmet>
      <div className="min-h-screen bg-surface-100 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Card */}
          <div className="bg-white rounded-2xl border border-surface-200 shadow-elegant p-8">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-14 h-14 bg-primary-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
                <ShieldCheck size={26} className="text-white" />
              </div>
              <h1 className="font-display text-2xl text-surface-900 mb-1">Admin Login</h1>
              <p className="text-sm text-surface-400">KM Car Rentals — Admin Panel</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="label-base">Email</label>
                <div className="relative">
                  <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-surface-400" />
                  <input type="email" className="input-base pl-10" placeholder="admin@kmrentals.in"
                    value={form.email} onChange={e => set('email', e.target.value)} required />
                </div>
              </div>
              <div>
                <label className="label-base">Password</label>
                <div className="relative">
                  <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-surface-400" />
                  <input type={showPass ? 'text' : 'password'} className="input-base pl-10 pr-10"
                    placeholder="••••••••" value={form.password} onChange={e => set('password', e.target.value)} required />
                  <button type="button" onClick={() => setShowPass(p => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400 hover:text-surface-600">
                    {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600">
                  {error}
                </div>
              )}

              <button type="submit" disabled={loading} className="btn-primary w-full py-3.5 disabled:opacity-70">
                {loading ? 'Signing in...' : 'Sign In as Admin'}
              </button>
            </form>

            {/* Demo hint */}
            <div className="mt-5 p-3 bg-primary-50 rounded-xl border border-primary-100">
              <p className="text-xs text-primary-700 font-medium mb-1">Demo credentials:</p>
              <p className="text-xs text-primary-600 font-mono">admin@kmrentals.in / admin123</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
