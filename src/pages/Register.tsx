import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { registerUser } from '@/lib/auth'

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', username: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const update = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(prev => ({ ...prev, [field]: e.target.value }))

  const handleRegister = async () => {
    const { name, email, username, password, confirm } = form
    if (!name || !email || !username || !password || !confirm) {
      setError('يرجى ملء جميع الحقول')
      return
    }
    if (password !== confirm) {
      setError('كلمة المرور غير متطابقة')
      return
    }
    if (password.length < 4) {
      setError('كلمة المرور يجب أن تكون 4 أحرف على الأقل')
      return
    }
    if (username === 'taha') {
      setError('اسم المستخدم غير متاح')
      return
    }
    setLoading(true)
    setError('')
    await new Promise(r => setTimeout(r, 800))
    const result = registerUser({ name, email, username, password, registeredAt: new Date().toISOString() })
    if (result.success) {
      setSuccess(result.message + '! سيتم تحويلك...')
      setTimeout(() => navigate('/'), 1500)
    } else {
      setError(result.message)
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white shadow-lg mb-4">
            <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-primary">إنشاء حساب جديد</h1>
          <p className="text-slate-500 mt-1 text-sm">أدخل معلوماتك للتسجيل في المنصة</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="space-y-4">
            {(['name', 'email', 'username', 'password', 'confirm'] as const).map(field => (
              <div key={field}>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  {field === 'name' ? 'الاسم الكامل' :
                   field === 'email' ? 'البريد الإلكتروني' :
                   field === 'username' ? 'اسم المستخدم' :
                   field === 'password' ? 'كلمة المرور' : 'تأكيد كلمة المرور'}
                </label>
                <input
                  type={field === 'password' || field === 'confirm' ? 'password' : field === 'email' ? 'email' : 'text'}
                  value={form[field]}
                  onChange={update(field)}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-accent/30 focus:border-accent outline-none text-sm"
                  placeholder={field === 'name' ? 'أدخل اسمك الكامل' :
                    field === 'email' ? 'أدخل بريدك الإلكتروني' :
                    field === 'username' ? 'اختر اسم مستخدم' :
                    field === 'password' ? 'أدخل كلمة المرور' : 'أعد إدخال كلمة المرور'}
                  onKeyDown={e => e.key === 'Enter' && handleRegister()}
                />
              </div>
            ))}
            {error && <div className="text-red-600 text-sm text-center bg-red-50 p-3 rounded-lg">{error}</div>}
            {success && <div className="text-green-600 text-sm text-center bg-green-50 p-3 rounded-lg">{success}</div>}
            <button
              onClick={handleRegister}
              disabled={loading}
              className="w-full bg-accent text-white font-medium py-2.5 px-4 rounded-lg hover:bg-accent-600 transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
            >
              {loading ? (
                <>
                  <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  جارٍ إنشاء الحساب...
                </>
              ) : 'إنشاء الحساب'}
            </button>
          </div>
          <p className="text-center mt-6 text-sm text-slate-500">
            لديك حساب بالفعل؟
            <a href="/" className="text-accent font-medium hover:underline" onClick={e => { e.preventDefault(); navigate('/') }}> تسجيل الدخول</a>
          </p>
        </div>
      </div>
    </div>
  )
}
