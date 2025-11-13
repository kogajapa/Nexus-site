// Sistema de armazenamento simples usando localStorage
// Em produção, substitua por banco de dados

export interface ContactForm {
  id: string
  name?: string // Para formulário simples
  fullName?: string // Para formulário de negócios
  email: string
  phone?: string
  message?: string // Para formulário simples
  company?: string // Para formulário de negócios
  companySize?: string
  annualRevenue?: string
  expectations?: string // Para formulário de negócios
  createdAt: string
  type?: 'simple' | 'business' // Para diferenciar os tipos
  viewed?: boolean // Se foi visualizado
  viewedAt?: string // Quando foi visualizado
  priority?: number // Peso do lead (1-5 estrelas)
  status?: 'new' | 'contacted' | 'qualified' | 'closed' // Status do lead
  notes?: string // Notas internas
}

export interface MetaTag {
  id: string
  name: string
  content: string
  type: 'meta' | 'script'
  enabled: boolean
}

export interface AdminSettings {
  metaTags: MetaTag[]
  siteTitle: string
  siteDescription: string
  siteKeywords: string
  siteAuthor: string
  siteLogo: string
  favicon: string
  googleAnalyticsId: string
  facebookPixelId: string
  hotjarId: string
  customCSS: string
  customJS: string
  maintenanceMode: boolean
  maintenanceMessage: string
  contactEmail: string
  socialLinks: {
    facebook: string
    twitter: string
    instagram: string
    linkedin: string
    youtube: string
  }
  seoSettings: {
    enableSitemap: boolean
    enableRobots: boolean
    robotsContent: string
  }
}

// Função para obter configurações padrão
export const getDefaultSettings = (): AdminSettings => {
  return {
    metaTags: [],
    siteTitle: 'Lumiti',
    siteDescription: 'Transforme sua empresa com soluções digitais inovadoras',
    siteKeywords: 'lumiti, soluções digitais, tecnologia, inovação',
    siteAuthor: 'Lumiti Team',
    siteLogo: '',
    favicon: '',
    googleAnalyticsId: '',
    facebookPixelId: '',
    hotjarId: '',
    customCSS: '',
    customJS: '',
    maintenanceMode: false,
    maintenanceMessage: 'Site em manutenção. Voltaremos em breve!',
    contactEmail: 'contato@lumiti.com',
    socialLinks: {
      facebook: '',
      twitter: '',
      instagram: '',
      linkedin: '',
      youtube: '',
    },
    seoSettings: {
      enableSitemap: true,
      enableRobots: true,
      robotsContent: 'User-agent: *\nDisallow: /admin\nAllow: /',
    },
  }
}

// Funções para gerenciar formulários de contato
export const saveContactForm = (
  formData: Omit<ContactForm, 'id' | 'createdAt'>
) => {
  if (typeof window === 'undefined') return

  const contacts = getContactForms()
  const newContact: ContactForm = {
    ...formData,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  }

  contacts.push(newContact)
  localStorage.setItem('lumiti_contacts', JSON.stringify(contacts))
  return newContact
}

export const getContactForms = (): ContactForm[] => {
  if (typeof window === 'undefined') return []

  const stored = localStorage.getItem('lumiti_contacts')
  return stored ? JSON.parse(stored) : []
}

export const deleteContactForm = (id: string) => {
  if (typeof window === 'undefined') return

  const contacts = getContactForms().filter(contact => contact.id !== id)
  localStorage.setItem('lumiti_contacts', JSON.stringify(contacts))
}

// Funções para gerenciar configurações
export const getAdminSettings = (): AdminSettings => {
  if (typeof window === 'undefined') {
    // Durante o build, retornar configurações padrão
    return getDefaultSettings()
  }

  const defaultSettings: AdminSettings = {
    metaTags: [],
    siteTitle: 'Lumiti',
    siteDescription: 'Transforme sua empresa com soluções digitais inovadoras',
    siteKeywords: 'lumiti, soluções digitais, tecnologia, inovação',
    siteAuthor: 'Lumiti Team',
    siteLogo: '',
    favicon: '',
    googleAnalyticsId: '',
    facebookPixelId: '',
    hotjarId: '',
    customCSS: '',
    customJS: '',
    maintenanceMode: false,
    maintenanceMessage: 'Site em manutenção. Voltaremos em breve!',
    contactEmail: 'contato@lumiti.com',
    socialLinks: {
      facebook: '',
      twitter: '',
      instagram: '',
      linkedin: '',
      youtube: '',
    },
    seoSettings: {
      enableSitemap: true,
      enableRobots: true,
      robotsContent: 'User-agent: *\nDisallow: /admin\nAllow: /',
    },
  }

  if (typeof window === 'undefined') {
    return defaultSettings
  }

  const stored = localStorage.getItem('lumiti_admin_settings')
  if (stored) {
    const parsedSettings = JSON.parse(stored)
    // Merge com configurações padrão para garantir que todas as propriedades existam
    return { ...defaultSettings, ...parsedSettings }
  }

  return defaultSettings
}

export const saveAdminSettings = (settings: AdminSettings) => {
  if (typeof window === 'undefined') return

  localStorage.setItem('lumiti_admin_settings', JSON.stringify(settings))
}

export const addMetaTag = (metaTag: Omit<MetaTag, 'id'>) => {
  const settings = getAdminSettings()
  const newMetaTag: MetaTag = {
    ...metaTag,
    id: Date.now().toString(),
  }

  settings.metaTags.push(newMetaTag)
  saveAdminSettings(settings)
  return newMetaTag
}

export const updateMetaTag = (id: string, updates: Partial<MetaTag>) => {
  const settings = getAdminSettings()
  const index = settings.metaTags.findIndex(tag => tag.id === id)

  if (index !== -1) {
    settings.metaTags[index] = { ...settings.metaTags[index], ...updates }
    saveAdminSettings(settings)
  }
}

export const deleteMetaTag = (id: string) => {
  const settings = getAdminSettings()
  settings.metaTags = settings.metaTags.filter(tag => tag.id !== id)
  saveAdminSettings(settings)
}

// Funções para gerenciar leads
export const calculateLeadPriority = (contact: ContactForm): number => {
  let priority = 1

  // Peso baseado na receita anual
  if (contact.annualRevenue) {
    switch (contact.annualRevenue) {
      case '50m+':
        priority += 4
        break
      case '20m-50m':
        priority += 3
        break
      case '5m-20m':
        priority += 2
        break
      case '1m-5m':
        priority += 1
        break
      default:
        priority += 0
    }
  }

  // Peso baseado no tamanho da empresa
  if (contact.companySize) {
    switch (contact.companySize) {
      case '500+':
        priority += 3
        break
      case '201-500':
        priority += 2
        break
      case '51-200':
        priority += 1
        break
      case '11-50':
        priority += 0.5
        break
      default:
        priority += 0
    }
  }

  // Garantir que a prioridade esteja entre 1 e 5
  return Math.min(Math.max(Math.round(priority), 1), 5)
}

export const updateContactStatus = (
  id: string,
  updates: Partial<ContactForm>
) => {
  if (typeof window === 'undefined') return

  const contacts = getContactForms()
  const index = contacts.findIndex(contact => contact.id === id)

  if (index !== -1) {
    contacts[index] = { ...contacts[index], ...updates }
    localStorage.setItem('lumiti_contacts', JSON.stringify(contacts))
  }
}

export const markAsViewed = (id: string) => {
  updateContactStatus(id, {
    viewed: true,
    viewedAt: new Date().toISOString(),
    status: 'contacted',
  })
}

export const getLeadsByStatus = () => {
  const contacts = getContactForms()
  return {
    new: contacts.filter(c => !c.viewed && c.status !== 'contacted'),
    contacted: contacts.filter(c => c.viewed || c.status === 'contacted'),
    qualified: contacts.filter(c => c.status === 'qualified'),
    closed: contacts.filter(c => c.status === 'closed'),
  }
}
