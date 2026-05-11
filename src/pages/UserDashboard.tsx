import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getSession, logout, type Session } from '@/lib/auth'

export default function UserDashboard() {
  const navigate = useNavigate()
  const [session, setSession] = useState<Session | null>(null)

  useEffect(() => {
    const s = getSession()
    if (!s || s.role !== 'user') { navigate('/'); return }
    setSession(s)
  }, [navigate])

  const handleLogout = () => { logout(); navigate('/') }

  if (!session) return null

  const init = session.name?.charAt(0) || '?'
  const date = new Date(session.loggedInAt).toLocaleDateString('ar-SA')

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <nav className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center">
              <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <span className="font-bold text-primary">بوابة المستخدم</span>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-2 text-sm text-slate-600 hover:text-red-600 font-medium cursor-pointer px-3 py-2 rounded-lg hover:bg-red-50 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            تسجيل الخروج
          </button>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 py-10">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
              <span className="text-2xl font-bold text-accent">{init}</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-primary">مرحباً، {session.name}</h1>
              <p className="text-slate-500 text-sm">{session.email}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-[#F8FAFC] rounded-xl p-5 border border-slate-100">
              <div className="text-2xl font-bold text-primary">✓</div>
              <p className="text-sm text-slate-500 mt-1">حساب نشط</p>
            </div>
            <div className="bg-[#F8FAFC] rounded-xl p-5 border border-slate-100">
              <div className="text-2xl font-bold text-primary">{date}</div>
              <p className="text-sm text-slate-500 mt-1">آخر دخول</p>
            </div>
            <div className="bg-[#F8FAFC] rounded-xl p-5 border border-slate-100">
              <div className="text-2xl font-bold text-accent">مستخدم</div>
              <p className="text-sm text-slate-500 mt-1">نوع الحساب</p>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-6">
            <h2 className="text-lg font-bold text-primary mb-4">معلومات الحساب</h2>
            <div className="space-y-3">
              {[
                { label: 'اسم المستخدم', value: session.username },
                { label: 'البريد الإلكتروني', value: session.email },
                { label: 'الاسم الكامل', value: session.name },
              ].map(item => (
                <div key={item.label} className="flex justify-between py-2 border-b border-slate-50">
                  <span className="text-slate-500 text-sm">{item.label}</span>
                  <span className="text-slate-800 font-medium text-sm">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
