const AUTH_KEY = 'arabic_portal_users'
const SESSION_KEY = 'arabic_portal_session'
const ADMIN_USERNAME = 'taha'
const ADMIN_PASSWORD = 'bensekhria'

export interface User {
  name: string
  email: string
  username: string
  password: string
  registeredAt: string
}

export interface Session {
  username: string
  name?: string
  email?: string
  role: 'user' | 'admin'
  loggedInAt: string
}

export function getUsers(): User[] {
  const data = localStorage.getItem(AUTH_KEY)
  return data ? JSON.parse(data) : []
}

export function registerUser(user: User): { success: boolean; message: string } {
  const users = getUsers()
  if (users.find(u => u.username === user.username)) {
    return { success: false, message: 'اسم المستخدم موجود مسبقاً' }
  }
  users.push(user)
  localStorage.setItem(AUTH_KEY, JSON.stringify(users))
  return { success: true, message: 'تم التسجيل بنجاح' }
}

export function login(username: string, password: string, isAdmin: boolean): { success: boolean; role?: 'user' | 'admin'; message?: string } {
  if (isAdmin) {
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      const session: Session = { username, role: 'admin', loggedInAt: new Date().toISOString() }
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(session))
      return { success: true, role: 'admin' }
    }
    return { success: false, message: 'اسم المستخدم أو كلمة المرور غير صحيحة' }
  }
  const users = getUsers()
  const user = users.find(u => u.username === username && u.password === password)
  if (user) {
    const session: Session = {
      username: user.username,
      name: user.name,
      email: user.email,
      role: 'user',
      loggedInAt: new Date().toISOString(),
    }
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session))
    return { success: true, role: 'user' }
  }
  return { success: false, message: 'اسم المستخدم أو كلمة المرور غير صحيحة' }
}

export function getSession(): Session | null {
  const data = sessionStorage.getItem(SESSION_KEY)
  return data ? JSON.parse(data) : null
}

export function logout() {
  sessionStorage.removeItem(SESSION_KEY)
}
