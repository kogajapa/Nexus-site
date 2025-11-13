'use client'

import { usePathname } from 'next/navigation'
import { User } from 'lucide-react'
import { getSession } from '@/lib/simple-auth'

const pageNames: Record<string, string> = {
  '/admin': 'Dashboard',
  '/admin/forms': 'Formulários de Contato',
  '/admin/settings': 'Configurações do Sistema',
}

export function AdminHeader() {
  const session = getSession()
  const pathname = usePathname()
  const currentPageName = pageNames[pathname] || 'Painel Administrativo'

  return (
    <div className='sticky top-0 z-40 flex h-16 shrink-0 items-center border-b border-zinc-800 bg-black px-6'>
      {/* Page title */}
      <div className='flex flex-1 items-center'>
        <h1 className='text-lg font-medium text-white'>{currentPageName}</h1>
      </div>

      {/* Right side */}
      <div className='flex items-center gap-x-4'>
        {/* User info */}
        <div className='flex items-center gap-x-3'>
          <div className='text-right'>
            <p className='text-sm font-medium text-white'>
              {session?.user?.name || 'Admin'}
            </p>
            <p className='text-xs text-zinc-500'>
              {new Date().toLocaleDateString('pt-BR')}
            </p>
          </div>
          <div className='w-8 h-8 bg-zinc-800 rounded-full flex items-center justify-center'>
            <User className='w-4 h-4 text-zinc-400' />
          </div>
        </div>
      </div>
    </div>
  )
}
