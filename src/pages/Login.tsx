import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '@/lib/auth'
import { Hero } from '@/components/ui/animated-hero'

export default function Login() {
  const navigate = useNavigate()
  const [isAdmin, setIsAdmin] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async () => {
    if (!username || !password) {
      setError('يرجى ملء جميع الحقول')
      return
    }
    setLoading(true)
    setError('')
    await new Promise(r => setTimeout(r, 800))
    const result = login(username, password, isAdmin)
    if (result.success) {
      navigate(result.role === 'admin' ? '/admin' : '/dashboard')
    } else {
      setError(result.message!)
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Hero
        onRegisterClick={() => navigate('/register')}
        onLoginClick={() => document.getElementById('login-form')?.scrollIntoView({ behavior: 'smooth' })}
      />
      <div id="login-form" className="pb-20">
        <div className="max-w-md mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex border-b border-slate-200 mb-6">
              <button
                className={`flex-1 pb-3 text-center text-sm font-medium cursor-pointer ${!isAdmin ? 'text-accent border-b-2 border-accent' : 'text-slate-400'}`}
                onClick={() => { setIsAdmin(false); setError('') }}
              >
                مستخدم
              </button>
              <button
                className={`flex-1 pb-3 text-center text-sm font-medium cursor-pointer ${isAdmin ? 'text-accent border-b-2 border-accent' : 'text-slate-400'}`}
                onClick={() => { setIsAdmin(true); setError('') }}
              >
                مدير
              </button>
            </div>
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">اسم المستخدم</label>
                <input
                  type="text"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-accent/30 focus:border-accent outline-none text-sm"
                  placeholder="أدخل اسم المستخدم"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">كلمة المرور</label>
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-accent/30 focus:border-accent outline-none text-sm"
                  placeholder="أدخل كلمة المرور"
                  onKeyDown={e => e.key === 'Enter' && handleLogin()}
                />
              </div>
              {error && <div className="text-red-600 text-sm text-center bg-red-50 p-3 rounded-lg">{error}</div>}
              <button
                onClick={handleLogin}
                disabled={loading}
                className="w-full bg-accent text-white font-medium py-2.5 px-4 rounded-lg hover:bg-accent-600 transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    جارٍ تسجيل الدخول...
                  </>
                ) : 'تسجيل الدخول'}
              </button>
            </div>
            {!isAdmin && (
              <p className="text-center mt-6 text-sm text-slate-500">
                ليس لديك حساب؟
                <a href="/register" className="text-accent font-medium hover:underline me-1" onClick={e => { e.preventDefault(); navigate('/register') }}> سجل الآن</a>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
