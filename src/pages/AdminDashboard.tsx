import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getSession, getUsers, logout, type User, type Session } from '@/lib/auth'

export default function AdminDashboard() {
  const navigate = useNavigate()
  const [session, setSession] = useState<Session | null>(null)
  const [users, setUsers] = useState<User[]>([])

  useEffect(() => {
    const s = getSession()
    if (!s || s.role !== 'admin') { navigate('/'); return }
    setSession(s)
    setUsers(getUsers())
  }, [navigate])

  const handleLogout = () => { logout(); navigate('/') }

  if (!session) return null

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <nav className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center">
              <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <span className="font-bold text-primary">لوحة المشرف</span>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-2 text-sm text-slate-600 hover:text-red-600 font-medium cursor-pointer px-3 py-2 rounded-lg hover:bg-red-50 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            تسجيل الخروج
          </button>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-10">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-primary">مرحباً، المشرف {session.username}</h1>
          <p className="text-slate-500 text-sm mt-1">لوحة التحكم وإدارة المستخدمين</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {[
            {
              label: 'إجمالي المستخدمين',
              value: String(users.length),
              color: 'text-primary',
              icon: (
                <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                </svg>
              ),
              bg: 'bg-accent/10',
            },
            {
              label: 'آخر تسجيل',
              value: users.length > 0 ? users[users.length - 1].name : '-',
              color: 'text-primary',
              icon: (
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
              ),
              bg: 'bg-green-50',
            },
            {
              label: 'دور المسؤول',
              value: 'مدير النظام',
              color: 'text-primary',
              icon: (
                <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              ),
              bg: 'bg-amber-50',
            },
          ].map(card => (
            <div key={card.label} className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">{card.label}</p>
                  <p className={`text-3xl font-bold mt-1 ${card.color}`}>{card.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-xl ${card.bg} flex items-center justify-center`}>
                  {card.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-100">
            <h2 className="text-lg font-bold text-primary">قائمة المستخدمين المسجلين</h2>
            <p className="text-sm text-slate-500 mt-0.5">جميع المستخدمين المسجلين في المنصة</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-slate-100">
                  {['#', 'الاسم', 'اسم المستخدم', 'البريد الإلكتروني', 'تاريخ التسجيل'].map(h => (
                    <th key={h} className="text-start px-6 py-3 text-xs font-semibold text-slate-500 uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {users.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-10 text-slate-400 text-sm">لا يوجد مستخدمين مسجلين بعد</td>
                  </tr>
                ) : (
                  users.map((user, i) => (
                    <tr key={user.username} className="border-b border-slate-50 hover:bg-[#F8FAFC] transition-colors">
                      <td className="px-6 py-4 text-sm text-slate-500">{i + 1}</td>
                      <td className="px-6 py-4 text-sm font-medium text-slate-800">{user.name}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{user.username}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{user.email}</td>
                      <td className="px-6 py-4 text-sm text-slate-500">{new Date(user.registeredAt).toLocaleDateString('ar-SA')}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}
