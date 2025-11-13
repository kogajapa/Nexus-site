'use client'

import { useRouter, usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { AdminSidebar } from '@/components/admin/admin-sidebar'
import { AdminHeader } from '@/components/admin/admin-header'
import { getSession, AdminSession } from '@/lib/simple-auth'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [session, setSession] = useState<AdminSession | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const checkAuth = () => {
      const currentSession = getSession()
      setSession(currentSession)
      setLoading(false)

      if (!currentSession.isAuthenticated && pathname !== '/admin/login') {
        router.push('/admin/login')
      }
    }

    checkAuth()
  }, [router, pathname])

  if (loading) {
    return (
      <div className='min-h-screen flex items-center justify-center'>
        <div className='animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600'></div>
      </div>
    )
  }

  if (!session?.isAuthenticated && pathname !== '/admin/login') {
    return null
  }

  if (pathname === '/admin/login') {
    return children
  }

  return (
    <div className='min-h-screen bg-black admin-dark'>
      <AdminSidebar />
      <div className='lg:pl-72'>
        <AdminHeader />
        <main className='py-8'>
          <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
