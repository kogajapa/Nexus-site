// Função para formatar mensagem de novo lead
export function formatLeadMessage(leadData: any): string {
  const isBusinessLead = leadData.type === 'business'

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
      message += `💭 *Expectativas:* ${leadData.expectations}\n`
  } else {
    message += `👤 *Nome:* ${leadData.name}\n`
    message += `📧 *Email:* ${leadData.email}\n`
    if (leadData.phone) message += `📱 *Telefone:* ${leadData.phone}\n`
    if (leadData.message) message += `💬 *Mensagem:* ${leadData.message}\n`
  }

  message += `\n⏰ *Data:* ${new Date(leadData.createdAt).toLocaleString('pt-BR')}\n`
  message += `\n🔗 Acesse o admin para responder`

  return message
}
