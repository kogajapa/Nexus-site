'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  MessageSquare,
  Settings,
  LogOut,
  Shield,
  User,
  Phone,
} from 'lucide-react'
import { logout, getSession } from '@/lib/simple-auth'
import { useRouter } from 'next/navigation'

const navigation = [
  {
    name: 'Dashboard',
    href: '/admin',
    icon: LayoutDashboard,
    description: 'Visão geral do sistema',
  },
  {
    name: 'Formulários',
    href: '/admin/forms',
    icon: MessageSquare,
    description: 'Contatos recebidos',
  },
  {
    name: 'WhatsApp',
    href: '/admin/whatsapp',
    icon: Phone,
    description: 'Notificações automáticas',
  },
  {
    name: 'Configurações',
    href: '/admin/settings',
    icon: Settings,
    description: 'Meta tags e configurações',
  },
]

export function AdminSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const session = getSession()

  const handleLogout = () => {
    logout()
    router.push('/admin/login')
  }

  return (
    <div className='hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col'>
      <div className='flex grow flex-col admin-sidebar-dark'>
        {/* Header */}
        <div className='flex h-16 shrink-0 items-center px-6 border-b border-zinc-800'>
          <div className='flex items-center space-x-3'>
            <div className='w-8 h-8 bg-white rounded-md flex items-center justify-center'>
              <Shield className='w-5 h-5 text-black' />
            </div>
            <div>
              <h1 className='text-white text-lg font-semibold'>Lumiti</h1>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className='flex-1 px-6 py-6'>
          <ul className='space-y-1'>
            {navigation.map(item => {
              const isActive = pathname === item.href
              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className={cn(
                      'group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors',
                      isActive
                        ? 'bg-white text-black'
                        : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                    )}
                  >
                    <item.icon className='mr-3 h-5 w-5' />
                    {item.name}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* User Info */}
        <div className='px-6 py-4 border-t border-zinc-800'>
          <div className='flex items-center space-x-3 mb-4'>
            <div className='w-8 h-8 bg-zinc-800 rounded-full flex items-center justify-center'>
              <User className='w-4 h-4 text-zinc-400' />
            </div>
            <div className='flex-1 min-w-0'>
              <p className='text-white text-sm font-medium truncate'>
                {session?.user?.name || 'Admin'}
              </p>
              <p className='text-zinc-500 text-xs truncate'>Online</p>
            </div>
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className='flex w-full items-center px-3 py-2 text-sm font-medium text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-md transition-colors'
          >
            <LogOut className='mr-3 h-4 w-4' />
            Sair
          </button>
        </div>
      </div>
    </div>
  )
}
