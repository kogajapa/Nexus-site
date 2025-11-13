import { ContactForm } from './storage'

// Configurações padrão do WhatsApp
export interface WhatsAppSettings {
  enabled: boolean
  notificationNumber: string
  customMessage?: string
  notifyOnNewLead: boolean
  notifyOnBusinessLead: boolean
  notifyOnSimpleLead: boolean
}

// Função para obter configurações do WhatsApp
export const getWhatsAppSettings = (): WhatsAppSettings => {
  if (typeof window === 'undefined') {
    return {
      enabled: false,
      notificationNumber: '',
      notifyOnNewLead: true,
      notifyOnBusinessLead: true,
      notifyOnSimpleLead: true,
    }
  }

  const stored = localStorage.getItem('lumiti_whatsapp_settings')
  const defaultSettings: WhatsAppSettings = {
    enabled: false,
    notificationNumber: '',
    notifyOnNewLead: true,
    notifyOnBusinessLead: true,
    notifyOnSimpleLead: true,
  }

  if (stored) {
    try {
      return { ...defaultSettings, ...JSON.parse(stored) }
    } catch {
      return defaultSettings
    }
  }

  return defaultSettings
}

// Função para salvar configurações do WhatsApp
export const saveWhatsAppSettings = (settings: WhatsAppSettings) => {
  if (typeof window === 'undefined') return
  localStorage.setItem('lumiti_whatsapp_settings', JSON.stringify(settings))
}

// Função para formatar mensagem personalizada
export const formatCustomMessage = (
  leadData: ContactForm,
  customTemplate?: string
): string => {
  const isBusinessLead = leadData.type === 'business'

  // Se há template customizado, usar ele
  if (customTemplate) {
    return customTemplate
      .replace('{nome}', leadData.fullName || leadData.name || 'N/A')
      .replace('{email}', leadData.email)
      .replace('{telefone}', leadData.phone || 'N/A')
      .replace('{empresa}', leadData.company || 'N/A')
      .replace('{data}', new Date(leadData.createdAt).toLocaleString('pt-BR'))
      .replace('{tipo}', isBusinessLead ? 'Negócios' : 'Simples')
  }

  // Mensagem padrão
  let message = `🚨 *NOVO LEAD RECEBIDO!*\n\n`

  if (isBusinessLead) {
    message += `👤 *Nome:* ${leadData.fullName}\n`
    message += `📧 *Email:* ${leadData.email}\n`
    if (leadData.phone) message += `📱 *Telefone:* ${leadData.phone}\n`
    if (leadData.company) message += `🏢 *Empresa:* ${leadData.company}\n`
    if (leadData.companySize)
      message += `👥 *Tamanho:* ${leadData.companySize}\n`
    if (leadData.annualRevenue)
      message += `💰 *Receita:* ${leadData.annualRevenue}\n`
    if (leadData.expectations)
      message += `💭 *Expectativas:* ${leadData.expectations.substring(0, 100)}${leadData.expectations.length > 100 ? '...' : ''}\n`
  } else {
    message += `👤 *Nome:* ${leadData.name}\n`
    message += `📧 *Email:* ${leadData.email}\n`
    if (leadData.phone) message += `📱 *Telefone:* ${leadData.phone}\n`
    if (leadData.message)
      message += `💬 *Mensagem:* ${leadData.message.substring(0, 150)}${leadData.message.length > 150 ? '...' : ''}\n`
  }

  message += `\n⏰ *Data:* ${new Date(leadData.createdAt).toLocaleString('pt-BR')}\n`
  message += `\n🔗 Acesse o admin para responder`

  return message
}

// Função principal para enviar notificação WhatsApp
export const sendLeadNotification = async (
  leadData: ContactForm
): Promise<boolean> => {
  try {
    const settings = getWhatsAppSettings()

    // Verificar se as notificações estão habilitadas
    if (!settings.enabled || !settings.notificationNumber) {
      return false
    }

    // Verificar se deve notificar este tipo de lead
    const isBusinessLead = leadData.type === 'business'
    if (isBusinessLead && !settings.notifyOnBusinessLead) {
      return false
    }
    if (!isBusinessLead && !settings.notifyOnSimpleLead) {
      return false
    }

    // Formatar mensagem
    const message = formatCustomMessage(leadData, settings.customMessage)

    // Enviar via API
    const response = await fetch('/api/whatsapp', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        to: settings.notificationNumber,
        message,
        leadData,
      }),
    })

    const result = await response.json()

    if (result.success) {
      return true
    } else {
      console.error('❌ Erro ao enviar notificação WhatsApp:', result.error)
      return false
    }
  } catch (error) {
    console.error('❌ Erro ao enviar notificação WhatsApp:', error)
    return false
  }
}

// Função para testar envio de WhatsApp
export const testWhatsAppConnection = async (): Promise<{
  success: boolean
  message: string
}> => {
  try {
    const response = await fetch('/api/whatsapp', {
      method: 'GET',
    })

    const result = await response.json()

    return {
      success: result.status === 'connected',
      message: result.message,
    }
  } catch (error) {
    return {
      success: false,
      message:
        'Erro ao testar conexão: ' +
        (error instanceof Error ? error.message : 'Erro desconhecido'),
    }
  }
}

// Função para enviar mensagem de teste
export const sendTestMessage = async (
  phoneNumber: string
): Promise<{ success: boolean; message: string }> => {
  try {
    const testMessage = `🧪 *TESTE DE NOTIFICAÇÃO*\n\nEsta é uma mensagem de teste do sistema Lumiti.\n\n⏰ ${new Date().toLocaleString('pt-BR')}\n\n✅ Se você recebeu esta mensagem, as notificações estão funcionando!`

    const response = await fetch('/api/whatsapp', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        to: phoneNumber,
        message: testMessage,
      }),
    })

    const result = await response.json()

    return {
      success: result.success,
      message: result.message,
    }
  } catch (error) {
    return {
      success: false,
      message:
        'Erro ao enviar teste: ' +
        (error instanceof Error ? error.message : 'Erro desconhecido'),
    }
  }
}
