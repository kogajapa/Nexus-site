// Sistema de autenticação simples usando localStorage
export interface AdminSession {
  isAuthenticated: boolean
  user: {
    id: string
    name: string
    email: string
    role: string
  } | null
}

const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'admin123',
}

export const login = (username: string, password: string): boolean => {
  if (
    username === ADMIN_CREDENTIALS.username &&
    password === ADMIN_CREDENTIALS.password
  ) {
    const session: AdminSession = {
      isAuthenticated: true,
      user: {
        id: '1',
        name: 'Admin',
        email: 'admin@lumiti.com',
        role: 'admin',
      },
    }

    if (typeof window !== 'undefined') {
      localStorage.setItem('lumiti_admin_session', JSON.stringify(session))
    }

    return true
  }

  return false
}

export const logout = (): void => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('lumiti_admin_session')
  }
}

export const getSession = (): AdminSession => {
  if (typeof window === 'undefined') {
    return { isAuthenticated: false, user: null }
  }

  const stored = localStorage.getItem('lumiti_admin_session')
  if (stored) {
    try {
      return JSON.parse(stored)
    } catch {
      return { isAuthenticated: false, user: null }
    }
  }

  return { isAuthenticated: false, user: null }
}

export const isAuthenticated = (): boolean => {
  return getSession().isAuthenticated
}
