'use client'

import { useEffect, useState } from 'react'
import { ContactForm, calculateLeadPriority } from '@/lib/storage'
import { useToast } from '@/contexts/toast-context'
import {
  Trash2,
  Mail,
  Phone,
  Calendar,
  User,
  Search,
  Filter,
  Download,
  RefreshCw,
  MessageSquare,
  Clock,
  ExternalLink,
  Star,
  Building,
  DollarSign,
  Users,
  CheckCircle,
  AlertCircle,
  MessageCircle,
} from 'lucide-react'

export default function AdminForms() {
  const [contacts, setContacts] = useState<ContactForm[]>([])
  const [filteredContacts, setFilteredContacts] = useState<ContactForm[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterBy, setFilterBy] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('all')
  const { toast } = useToast()

  useEffect(() => {
    loadContacts()
  }, [])

  useEffect(() => {
    filterContacts()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contacts, searchTerm, filterBy, statusFilter, priorityFilter])

  const loadContacts = () => {
    setLoading(true)
    const stored = localStorage.getItem('lumiti_contacts')
    const contactsData = stored ? JSON.parse(stored) : []

    // Calcular prioridade e adicionar status padrão se não existir
    const processedContacts = contactsData.map((contact: ContactForm) => ({
      ...contact,
      priority: contact.priority || calculateLeadPriority(contact),
      status: contact.status || 'new',
    }))

    // Salvar de volta com as prioridades calculadas
    localStorage.setItem('lumiti_contacts', JSON.stringify(processedContacts))

    const sortedContacts = processedContacts.sort(
      (a: ContactForm, b: ContactForm) => {
        // Primeiro por prioridade (maior primeiro), depois por data (mais recente primeiro)
        if (a.priority !== b.priority) {
          return (b.priority || 0) - (a.priority || 0)
        }
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      }
    )

    setContacts(sortedContacts)
    setLoading(false)
  }

  const filterContacts = () => {
    let filtered = [...contacts]

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        contact =>
          (contact.name &&
            contact.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
          (contact.fullName &&
            contact.fullName
              .toLowerCase()
              .includes(searchTerm.toLowerCase())) ||
          contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (contact.message &&
            contact.message.toLowerCase().includes(searchTerm.toLowerCase())) ||
          (contact.expectations &&
            contact.expectations
              .toLowerCase()
              .includes(searchTerm.toLowerCase())) ||
          (contact.company &&
            contact.company.toLowerCase().includes(searchTerm.toLowerCase())) ||
          (contact.phone && contact.phone.includes(searchTerm))
      )
    }

    // Filter by date
    if (filterBy !== 'all') {
      const now = new Date()
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
      const thisWeek = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
      const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1)

      filtered = filtered.filter(contact => {
        const contactDate = new Date(contact.createdAt)
        switch (filterBy) {
          case 'today':
            return contactDate >= today
          case 'week':
            return contactDate >= thisWeek
          case 'month':
            return contactDate >= thisMonth
          default:
            return true
        }
      })
    }

    // Filter by status
    if (statusFilter !== 'all') {
      filtered = filtered.filter(contact => contact.status === statusFilter)
    }

    // Filter by priority
    if (priorityFilter !== 'all') {
      const priority = parseInt(priorityFilter)
      filtered = filtered.filter(contact => (contact.priority || 0) >= priority)
    }

    setFilteredContacts(filtered)
  }

  const updateLeadStatus = (id: string, status: ContactForm['status']) => {
    try {
      const stored = localStorage.getItem('lumiti_contacts')
      const contactsData = stored ? JSON.parse(stored) : []
      const updatedContacts = contactsData.map((contact: ContactForm) =>
        contact.id === id ? { ...contact, status } : contact
      )
      localStorage.setItem('lumiti_contacts', JSON.stringify(updatedContacts))
      loadContacts()
      toast.success(
        'Status atualizado',
        'Status do lead foi atualizado com sucesso'
      )
    } catch (error) {
      toast.error('Erro', 'Não foi possível atualizar o status')
    }
  }

  const openWhatsApp = (contact: ContactForm) => {
    const name = contact.fullName || contact.name || 'Cliente'
    const company = contact.company ? ` da ${contact.company}` : ''
    const message = `Olá ${name}! Sou da equipe Lumiti.ai. Vi que você preencheu nosso formulário de contato${company} e gostaria de conversar sobre como podemos ajudar com soluções digitais inovadoras. Quando seria um bom momento para conversarmos?`

    // Número do WhatsApp da empresa (substitua pelo número real)
    const whatsappNumber = '5511999999999'
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`

    window.open(whatsappUrl, '_blank')

    // Marcar como contatado
    updateLeadStatus(contact.id, 'contacted')
  }

  const deleteContact = async (id: string, name: string) => {
    if (!confirm(`Tem certeza que deseja excluir o contato de ${name}?`)) {
      return
    }

    try {
      // Excluir diretamente do localStorage
      const stored = localStorage.getItem('lumiti_contacts')
      const contactsData = stored ? JSON.parse(stored) : []
      const updatedContacts = contactsData.filter(
        (contact: ContactForm) => contact.id !== id
      )
      localStorage.setItem('lumiti_contacts', JSON.stringify(updatedContacts))

      loadContacts()
      toast.success(
        'Contato excluído',
        `Contato de ${name} foi removido com sucesso`
      )
    } catch (error) {
      toast.error('Erro ao excluir', 'Não foi possível excluir o contato')
    }
  }

  const exportContacts = () => {
    const csvContent = [
      [
        'Nome',
        'Email',
        'Telefone',
        'Empresa',
        'Tamanho da Empresa',
        'Receita Anual',
        'Tipo',
        'Mensagem/Expectativas',
        'Data',
      ],
      ...filteredContacts.map(contact => [
        contact.fullName || contact.name || '',
        contact.email,
        contact.phone || '',
        contact.company || '',
        contact.companySize || '',
        contact.annualRevenue || '',
        contact.type === 'business' ? 'Negócios' : 'Simples',
        (contact.expectations || contact.message || '').replace(/\n/g, ' '),
        formatDate(contact.createdAt),
      ]),
    ]
      .map(row => row.map(field => `"${field}"`).join(','))
      .join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute(
      'download',
      `contatos_lumiti_${new Date().toISOString().split('T')[0]}.csv`
    )
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    toast.success('Exportação concluída', 'Arquivo CSV baixado com sucesso')
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  // Separar contatos por status
  const newLeads = filteredContacts.filter(c => c.status === 'new')
  const contactedLeads = filteredContacts.filter(c => c.status !== 'new')

  if (loading) {
    return (
      <div className='flex items-center justify-center min-h-64'>
        <div className='admin-loading'>
          <RefreshCw className='h-8 w-8 text-blue-600 animate-spin' />
        </div>
      </div>
    )
  }

  return (
    <div className='space-y-6'>
      {/* Header */}
      <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4'>
        <div>
          <h1 className='text-2xl font-semibold text-white'>
            Formulários de Contato
          </h1>
          <p className='text-zinc-400 mt-1'>
            Gerencie todos os contatos recebidos
          </p>
        </div>
        <div className='flex items-center gap-3'>
          <button
            onClick={loadContacts}
            className='admin-button-dark px-3 py-2 rounded-md text-sm flex items-center gap-2'
          >
            <RefreshCw className='h-4 w-4' />
            Atualizar
          </button>
          {filteredContacts.length > 0 && (
            <button
              onClick={exportContacts}
              className='admin-button-primary-dark px-3 py-2 rounded-md text-sm flex items-center gap-2'
            >
              <Download className='h-4 w-4' />
              Exportar CSV
            </button>
          )}
        </div>
      </div>

      {/* Stats Cards */}
      <div className='grid grid-cols-1 md:grid-cols-5 gap-4'>
        <div className='admin-card-dark rounded-lg p-4'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-zinc-400'>Total</p>
              <p className='text-2xl font-bold text-white'>{contacts.length}</p>
            </div>
            <MessageSquare className='h-6 w-6 text-zinc-500' />
          </div>
        </div>

        <div className='admin-card-dark rounded-lg p-4'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-zinc-400'>Novos</p>
              <p className='text-2xl font-bold text-blue-400'>
                {newLeads.length}
              </p>
            </div>
            <AlertCircle className='h-6 w-6 text-blue-500' />
          </div>
        </div>

        <div className='admin-card-dark rounded-lg p-4'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-zinc-400'>Contatados</p>
              <p className='text-2xl font-bold text-green-400'>
                {contactedLeads.length}
              </p>
            </div>
            <CheckCircle className='h-6 w-6 text-green-500' />
          </div>
        </div>

        <div className='admin-card-dark rounded-lg p-4'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-zinc-400'>Alta Prioridade</p>
              <p className='text-2xl font-bold text-yellow-400'>
                {contacts.filter(c => (c.priority || 0) >= 4).length}
              </p>
            </div>
            <Star className='h-6 w-6 text-yellow-500' />
          </div>
        </div>

        <div className='admin-card-dark rounded-lg p-4'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-zinc-400'>Hoje</p>
              <p className='text-2xl font-bold text-white'>
                {
                  contacts.filter(c => {
                    const today = new Date()
                    const contactDate = new Date(c.createdAt)
                    return contactDate.toDateString() === today.toDateString()
                  }).length
                }
              </p>
            </div>
            <Clock className='h-6 w-6 text-zinc-500' />
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className='admin-card-dark rounded-lg p-4'>
        <div className='flex flex-col sm:flex-row gap-4'>
          <div className='flex-1 relative'>
            <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-zinc-500' />
            <input
              type='text'
              placeholder='Buscar por nome, email ou mensagem...'
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className='admin-input-dark w-full pl-10 pr-4 py-2 rounded-md text-sm'
            />
          </div>
          <div className='flex items-center gap-2 flex-wrap'>
            <Filter className='h-4 w-4 text-zinc-500' />
            <select
              value={filterBy}
              onChange={e => setFilterBy(e.target.value)}
              className='admin-input-dark px-3 py-2 rounded-md text-sm'
            >
              <option value='all'>Todos os períodos</option>
              <option value='today'>Hoje</option>
              <option value='week'>Esta semana</option>
              <option value='month'>Este mês</option>
            </select>

            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className='admin-input-dark px-3 py-2 rounded-md text-sm'
            >
              <option value='all'>Todos os status</option>
              <option value='new'>Novos</option>
              <option value='contacted'>Contatados</option>
            </select>

            <select
              value={priorityFilter}
              onChange={e => setPriorityFilter(e.target.value)}
              className='admin-input-dark px-3 py-2 rounded-md text-sm'
            >
              <option value='all'>Todas as prioridades</option>
              <option value='5'>5 estrelas</option>
              <option value='4'>4+ estrelas</option>
              <option value='3'>3+ estrelas</option>
              <option value='2'>2+ estrelas</option>
              <option value='1'>1+ estrela</option>
            </select>
          </div>
        </div>
        {(searchTerm ||
          filterBy !== 'all' ||
          statusFilter !== 'all' ||
          priorityFilter !== 'all') && (
          <div className='mt-3 text-sm text-zinc-400'>
            Mostrando {filteredContacts.length} de {contacts.length} contatos
            {searchTerm && ` • Busca: "${searchTerm}"`}
            {filterBy !== 'all' && ` • Período: ${filterBy}`}
            {statusFilter !== 'all' &&
              ` • Status: ${statusFilter === 'new' ? 'Novos' : statusFilter === 'contacted' ? 'Contatados' : 'Novos'}`}
            {priorityFilter !== 'all' &&
              ` • Prioridade: ${priorityFilter}+ estrelas`}
          </div>
        )}
      </div>

      {/* Leads por Status */}
      {filteredContacts.length === 0 ? (
        <div className='admin-card-dark rounded-lg p-12 text-center'>
          <div className='w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-4'>
            <Mail className='h-6 w-6 text-zinc-500' />
          </div>
          <h3 className='text-lg font-medium text-white mb-2'>
            {contacts.length === 0
              ? 'Nenhum contato encontrado'
              : 'Nenhum resultado encontrado'}
          </h3>
          <p className='text-zinc-400 text-center max-w-md mx-auto mb-4'>
            {contacts.length === 0
              ? 'Quando alguém preencher o formulário de contato do site, os dados aparecerão aqui.'
              : 'Tente ajustar os filtros ou termo de busca para encontrar o que procura.'}
          </p>
          {contacts.length === 0 && (
            <button
              onClick={() => window.open('/', '_blank')}
              className='admin-button-primary-dark px-4 py-2 rounded-md text-sm inline-flex items-center gap-2'
            >
              <ExternalLink className='h-4 w-4' />
              Testar Formulário
            </button>
          )}
        </div>
      ) : (
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
          {/* Coluna: Novos Leads */}
          <div className='space-y-4'>
            <div className='flex items-center gap-3 mb-4'>
              <div className='w-3 h-3 bg-blue-500 rounded-full'></div>
              <h2 className='text-xl font-semibold text-white'>Novos Leads</h2>
              <span className='px-2 py-1 text-xs bg-blue-500/20 text-blue-400 rounded-full'>
                {newLeads.length}
              </span>
            </div>

            {newLeads.length === 0 ? (
              <div className='admin-card-dark rounded-lg p-8 text-center'>
                <AlertCircle className='h-8 w-8 text-zinc-500 mx-auto mb-3' />
                <p className='text-zinc-400'>Nenhum lead novo encontrado</p>
              </div>
            ) : (
              <div className='space-y-3'>
                {newLeads.map(contact => (
                  <LeadCard
                    key={contact.id}
                    contact={contact}
                    onWhatsApp={openWhatsApp}
                    onDelete={deleteContact}
                    onStatusChange={updateLeadStatus}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Coluna: Leads Contatados */}
          <div className='space-y-4'>
            <div className='flex items-center gap-3 mb-4'>
              <div className='w-3 h-3 bg-green-500 rounded-full'></div>
              <h2 className='text-xl font-semibold text-white'>
                Leads Contatados
              </h2>
              <span className='px-2 py-1 text-xs bg-green-500/20 text-green-400 rounded-full'>
                {contactedLeads.length}
              </span>
            </div>

            {contactedLeads.length === 0 ? (
              <div className='admin-card-dark rounded-lg p-8 text-center'>
                <CheckCircle className='h-8 w-8 text-zinc-500 mx-auto mb-3' />
                <p className='text-zinc-400'>Nenhum lead contatado ainda</p>
              </div>
            ) : (
              <div className='space-y-3'>
                {contactedLeads.map(contact => (
                  <LeadCard
                    key={contact.id}
                    contact={contact}
                    onWhatsApp={openWhatsApp}
                    onDelete={deleteContact}
                    onStatusChange={updateLeadStatus}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

// Componente LeadCard compacto
interface LeadCardProps {
  contact: ContactForm
  onWhatsApp: (contact: ContactForm) => void
  onDelete: (id: string, name: string) => void
  onStatusChange: (id: string, status: ContactForm['status']) => void
}

function LeadCard({
  contact,
  onWhatsApp,
  onDelete,
  onStatusChange,
}: LeadCardProps) {
  const name = contact.fullName || contact.name || 'Sem nome'
  const priority = contact.priority || 0

  const renderStars = (priority: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-3 w-3 ${
          i < priority ? 'text-yellow-400 fill-yellow-400' : 'text-zinc-600'
        }`}
      />
    ))
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30'
      case 'contacted':
        return 'bg-green-500/20 text-green-400 border-green-500/30'
      default:
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30'
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'new':
        return 'Novo'
      case 'contacted':
        return 'Contatado'
      default:
        return 'Novo'
    }
  }

  const getRevenueLabel = (revenue: string) => {
    switch (revenue) {
      case 'ate-1m':
        return 'Até $1M'
      case '1m-5m':
        return '$1M - $5M'
      case '5m-20m':
        return '$5M - $20M'
      case '20m-50m':
        return '$20M - $50M'
      case '50m+':
        return 'Mais de $50M'
      default:
        return 'Não informado'
    }
  }

  return (
    <div className='admin-card-dark rounded-lg p-4 hover:bg-zinc-800/50 transition-colors'>
      {/* Header do Card */}
      <div className='flex items-start justify-between mb-3'>
        <div className='flex items-center gap-3 flex-1'>
          <div className='w-8 h-8 bg-zinc-700 rounded-full flex items-center justify-center flex-shrink-0'>
            <User className='h-4 w-4 text-zinc-400' />
          </div>
          <div className='flex-1 min-w-0'>
            <div className='flex items-center gap-2 mb-1'>
              <h3 className='font-medium text-white text-sm truncate'>
                {name}
              </h3>
              {contact.type === 'business' && (
                <Building className='h-3 w-3 text-zinc-500 flex-shrink-0' />
              )}
            </div>
            <div className='flex items-center gap-1 mb-1'>
              {renderStars(priority)}
              <span className='text-xs text-zinc-500 ml-1'>({priority}/5)</span>
            </div>
          </div>
        </div>

        {/* Ações */}
        <div className='flex items-center gap-1'>
          <button
            onClick={() => onWhatsApp(contact)}
            className='p-1.5 text-green-400 hover:text-green-300 hover:bg-green-500/10 rounded transition-colors'
            title='Enviar mensagem no WhatsApp'
          >
            <MessageCircle className='h-4 w-4' />
          </button>
          <button
            onClick={() => onDelete(contact.id, name)}
            className='p-1.5 text-zinc-500 hover:text-red-400 hover:bg-red-500/10 rounded transition-colors'
            title='Excluir contato'
          >
            <Trash2 className='h-3 w-3' />
          </button>
        </div>
      </div>

      {/* Informações de Contato */}
      <div className='space-y-2 mb-3'>
        <div className='flex items-center gap-2 text-xs text-zinc-400'>
          <Mail className='h-3 w-3 flex-shrink-0' />
          <a
            href={`mailto:${contact.email}`}
            className='hover:text-white transition-colors truncate'
          >
            {contact.email}
          </a>
        </div>

        {contact.phone && (
          <div className='flex items-center gap-2 text-xs text-zinc-400'>
            <Phone className='h-3 w-3 flex-shrink-0' />
            <a
              href={`tel:${contact.phone}`}
              className='hover:text-white transition-colors'
            >
              {contact.phone}
            </a>
          </div>
        )}

        {contact.company && (
          <div className='flex items-center gap-2 text-xs text-zinc-400'>
            <Building className='h-3 w-3 flex-shrink-0' />
            <span className='truncate'>{contact.company}</span>
          </div>
        )}
      </div>

      {/* Informações de Negócio */}
      {contact.type === 'business' &&
        (contact.companySize || contact.annualRevenue) && (
          <div className='grid grid-cols-2 gap-2 mb-3'>
            {contact.companySize && (
              <div className='bg-zinc-800/50 rounded p-2'>
                <div className='flex items-center gap-1 mb-1'>
                  <Users className='h-3 w-3 text-zinc-500' />
                  <span className='text-xs text-zinc-500'>Funcionários</span>
                </div>
                <p className='text-xs text-zinc-300'>{contact.companySize}</p>
              </div>
            )}
            {contact.annualRevenue && (
              <div className='bg-zinc-800/50 rounded p-2'>
                <div className='flex items-center gap-1 mb-1'>
                  <DollarSign className='h-3 w-3 text-zinc-500' />
                  <span className='text-xs text-zinc-500'>Receita</span>
                </div>
                <p className='text-xs text-zinc-300'>
                  {getRevenueLabel(contact.annualRevenue)}
                </p>
              </div>
            )}
          </div>
        )}

      {/* Status e Data */}
      <div className='flex items-center justify-between'>
        <select
          value={contact.status || 'new'}
          onChange={e =>
            onStatusChange(contact.id, e.target.value as ContactForm['status'])
          }
          className={`text-xs px-2 py-1 rounded border ${getStatusColor(contact.status || 'new')} bg-transparent`}
        >
          <option value='new'>Novo</option>
          <option value='contacted'>Contatado</option>
        </select>

        <div className='flex items-center gap-1 text-xs text-zinc-500'>
          <Calendar className='h-3 w-3' />
          <span>{new Date(contact.createdAt).toLocaleDateString('pt-BR')}</span>
        </div>
      </div>

      {/* Mensagem/Expectativas (colapsível) */}
      {(contact.expectations || contact.message) && (
        <details className='mt-3'>
          <summary className='text-xs text-zinc-400 cursor-pointer hover:text-zinc-300 flex items-center gap-1'>
            <MessageSquare className='h-3 w-3' />
            {contact.type === 'business' ? 'Expectativas' : 'Mensagem'}
          </summary>
          <div className='mt-2 p-2 bg-zinc-800/50 rounded text-xs text-zinc-300 leading-relaxed'>
            {(contact.expectations || contact.message || '').substring(0, 200)}
            {(contact.expectations || contact.message || '').length > 200 &&
              '...'}
          </div>
        </details>
      )}
    </div>
  )
}
