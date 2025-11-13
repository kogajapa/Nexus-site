'use client'

import { useEffect, useState } from 'react'
import { getSession } from '@/lib/simple-auth'
import {
  Users,
  User,
  TrendingUp,
  Calendar,
  Mail,
  ExternalLink,
  RefreshCw,
  BarChart3,
} from 'lucide-react'
import { ContactForm } from '@/lib/storage'

export default function AdminDashboard() {
  const session = getSession()
  const [stats, setStats] = useState({
    totalContacts: 0,
    todayContacts: 0,
    thisWeekContacts: 0,
    thisMonthContacts: 0,
    contactsWithPhone: 0,
    businessContacts: 0,
    recentContacts: [] as ContactForm[],
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadStats()
  }, [])

  const loadStats = () => {
    setLoading(true)
    const contacts: ContactForm[] = JSON.parse(
      localStorage.getItem('lumiti_contacts') || '[]'
    )

    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const thisWeek = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
    const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1)

    const todayContacts = contacts.filter(
      contact => new Date(contact.createdAt) >= today
    ).length

    const thisWeekContacts = contacts.filter(
      contact => new Date(contact.createdAt) >= thisWeek
    ).length

    const thisMonthContacts = contacts.filter(
      contact => new Date(contact.createdAt) >= thisMonth
    ).length

    const contactsWithPhone = contacts.filter(
      contact => contact.phone && contact.phone.trim()
    ).length

    const businessContacts = contacts.filter(
      contact => contact.type === 'business'
    ).length

    const recentContacts = contacts
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
      .slice(0, 5)

    setStats({
      totalContacts: contacts.length,
      todayContacts,
      thisWeekContacts,
      thisMonthContacts,
      contactsWithPhone,
      businessContacts,
      recentContacts,
    })
    setLoading(false)
  }

  const statCards = [
    {
      title: 'Total de Contatos',
      value: stats.totalContacts,
      description: 'Todos os contatos recebidos',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      change: '+12%',
      changeType: 'positive' as const,
    },
    {
      title: 'Contatos Hoje',
      value: stats.todayContacts,
      description: 'Contatos recebidos hoje',
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      change: '+5%',
      changeType: 'positive' as const,
    },
    {
      title: 'Esta Semana',
      value: stats.thisWeekContacts,
      description: 'Contatos dos últimos 7 dias',
      icon: Calendar,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      change: '+8%',
      changeType: 'positive' as const,
    },
    {
      title: 'Contatos de Negócios',
      value: stats.businessContacts,
      description: 'Formulários empresariais',
      icon: BarChart3,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      change: `${stats.totalContacts > 0 ? Math.round((stats.businessContacts / stats.totalContacts) * 100) : 0}%`,
      changeType: 'neutral' as const,
    },
  ]

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const getTimeAgo = (dateString: string) => {
    const now = new Date()
    const date = new Date(dateString)
    const diffInMinutes = Math.floor(
      (now.getTime() - date.getTime()) / (1000 * 60)
    )

    if (diffInMinutes < 1) return 'Agora mesmo'
    if (diffInMinutes < 60) return `${diffInMinutes}min atrás`

    const diffInHours = Math.floor(diffInMinutes / 60)
    if (diffInHours < 24) return `${diffInHours}h atrás`

    const diffInDays = Math.floor(diffInHours / 24)
    return `${diffInDays}d atrás`
  }

  if (loading) {
    return (
      <div className='flex items-center justify-center min-h-64'>
        <RefreshCw className='h-8 w-8 text-blue-600 animate-spin' />
      </div>
    )
  }

  return (
    <div className='space-y-8'>
      {/* Welcome Header */}
      <div className='border border-zinc-800 rounded-lg p-6'>
        <div className='flex items-center justify-between'>
          <div>
            <h1 className='text-2xl font-semibold text-white mb-2'>
              Bem-vindo, {session?.user?.name || 'Admin'}
            </h1>
            <p className='text-zinc-400'>Resumo da atividade do sistema</p>
          </div>
          <div className='text-right'>
            <div className='text-2xl font-bold text-white'>
              {new Date().getDate()}
            </div>
            <div className='text-sm text-zinc-500'>
              {new Date().toLocaleDateString('pt-BR', { month: 'short' })}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        {statCards.map(stat => (
          <div key={stat.title} className='admin-card-dark rounded-lg p-4'>
            <div className='flex items-center justify-between mb-3'>
              <stat.icon className='h-5 w-5 text-zinc-400' />
              <span className='text-xs text-zinc-500'>{stat.change}</span>
            </div>
            <div className='text-2xl font-bold text-white mb-1'>
              {stat.value}
            </div>
            <p className='text-sm text-zinc-400'>{stat.title}</p>
          </div>
        ))}
      </div>

      {/* Recent Contacts */}
      <div className='admin-card-dark rounded-lg p-6'>
        <div className='flex items-center justify-between mb-6'>
          <div>
            <h2 className='text-lg font-semibold text-white'>
              Contatos Recentes
            </h2>
            <p className='text-sm text-zinc-400'>Últimos contatos recebidos</p>
          </div>
          <button
            onClick={loadStats}
            className='admin-button-dark px-3 py-2 rounded-md text-sm'
          >
            <RefreshCw className='h-4 w-4 mr-2 inline' />
            Atualizar
          </button>
        </div>

        {stats.recentContacts.length === 0 ? (
          <div className='text-center py-12'>
            <Mail className='h-8 w-8 text-zinc-600 mx-auto mb-3' />
            <p className='text-zinc-500 text-sm'>Nenhum contato recente</p>
            <a
              href='/'
              target='_blank'
              className='admin-button-primary-dark px-4 py-2 rounded-md text-sm mt-3 inline-flex items-center'
            >
              <ExternalLink className='h-4 w-4 mr-2' />
              Testar Formulário
            </a>
          </div>
        ) : (
          <div className='space-y-3'>
            {stats.recentContacts.map(contact => (
              <div
                key={contact.id}
                className='flex items-start space-x-3 p-3 bg-zinc-900 rounded-lg hover:bg-zinc-800 transition-colors'
              >
                <div className='w-8 h-8 bg-zinc-700 rounded-full flex items-center justify-center flex-shrink-0'>
                  <User className='h-4 w-4 text-zinc-400' />
                </div>
                <div className='flex-1 min-w-0'>
                  <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-2'>
                      <p className='text-sm font-medium text-white truncate'>
                        {contact.fullName || contact.name}
                      </p>
                      {contact.type === 'business' && (
                        <span className='px-2 py-1 text-xs bg-zinc-700 text-zinc-300 rounded-full'>
                          Negócios
                        </span>
                      )}
                    </div>
                    <span className='text-xs text-zinc-500'>
                      {getTimeAgo(contact.createdAt)}
                    </span>
                  </div>
                  <p className='text-sm text-zinc-400 truncate'>
                    {contact.email}
                  </p>
                  {contact.company && (
                    <p className='text-xs text-zinc-500 mt-1'>
                      {contact.company}
                    </p>
                  )}
                </div>
              </div>
            ))}
            <a
              href='/admin/forms'
              className='admin-button-dark w-full px-4 py-2 rounded-md text-sm text-center block mt-4'
            >
              Ver Todos os Contatos
            </a>
          </div>
        )}
      </div>
    </div>
  )
}
