'use client'

import React, { useState } from 'react'
import { Send } from 'lucide-react'
import { sendLeadNotification } from '@/lib/whatsapp'

import { Button } from '@/components/ui/button'
import { GlassCard } from '@/components/ui/cards/glass-card'

interface FormData {
  fullName: string
  email: string
  phone: string
  company: string
  companySize: string
  annualRevenue: string
  expectations: string
}

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    companySize: '',
    annualRevenue: '',
    expectations: '',
  })

  const formatPhone = (value: string) => {
    // Remove all non-numeric characters
    const cleaned = value.replace(/\D/g, '')

    // Apply Brazilian mobile format: (11) 99999-9999
    if (cleaned.length <= 11) {
      if (cleaned.length <= 2) {
        return cleaned
      } else if (cleaned.length <= 7) {
        return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2)}`
      } else {
        return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 7)}-${cleaned.slice(7)}`
      }
    }

    // If more than 11 digits, truncate
    const truncated = cleaned.slice(0, 11)
    return `(${truncated.slice(0, 2)}) ${truncated.slice(2, 7)}-${truncated.slice(7)}`
  }

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target

    if (name === 'phone') {
      setFormData({
        ...formData,
        [name]: formatPhone(value),
      })
    } else {
      setFormData({
        ...formData,
        [name]: value,
      })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Salvar no localStorage para aparecer na área administrativa
    try {
      const contact = {
        id: Date.now().toString(),
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        company: formData.company,
        companySize: formData.companySize,
        annualRevenue: formData.annualRevenue,
        expectations: formData.expectations,
        createdAt: new Date().toISOString(),
        type: 'business' as const, // Para diferenciar dos outros formulários
      }

      // Obter contatos existentes
      const existingContacts = JSON.parse(
        localStorage.getItem('lumiti_contacts') || '[]'
      )

      // Adicionar novo contato
      existingContacts.push(contact)

      // Salvar de volta no localStorage
      localStorage.setItem('lumiti_contacts', JSON.stringify(existingContacts))

      // 🚨 ENVIAR NOTIFICAÇÃO WHATSAPP
      try {
        await sendLeadNotification(contact)
      } catch (whatsappError) {
        console.error('❌ Erro ao enviar notificação WhatsApp:', whatsappError)
        // Não interromper o fluxo se o WhatsApp falhar
      }

      // Limpar formulário
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        company: '',
        companySize: '',
        annualRevenue: '',
        expectations: '',
      })

      // Mostrar mensagem simples de confirmação
      const modal = document.createElement('div')
      modal.className =
        'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'
      modal.innerHTML = `
        <div class="bg-white rounded-lg p-6 max-w-md mx-4 text-center">
          <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg class="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
            </svg>
          </div>
          <h3 class="text-lg font-semibold text-gray-900 mb-2">Mensagem Enviada!</h3>
          <p class="text-gray-600 mb-6">Obrigado pelo seu interesse, ${formData.fullName}! Nossa equipe analisará sua solicitação e entrará em contato em breve.</p>
          <button onclick="this.parentElement.parentElement.remove()" class="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg transition-colors">
            Fechar
          </button>
        </div>
      `
      document.body.appendChild(modal)
    } catch (error) {
      console.error('Erro ao salvar contato:', error)
      alert('❌ Erro ao enviar mensagem. Tente novamente.')
    }
  }

  return (
    <div className='relative order-1 lg:order-2'>
      <GlassCard glowColor='blue' className='w-full h-auto'>
        <div className='relative rounded-2xl md:rounded-3xl p-4 md:p-6 lg:p-8 xl:p-10 overflow-hidden bg-transparent'>
          <div className='absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-300/20 to-blue-500/10 rounded-t-3xl'></div>

          <form onSubmit={handleSubmit} className='space-y-4 md:space-y-6'>
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 lg:gap-6'>
              {/* Nome Completo */}
              <FormField
                id='fullName'
                label='Nome Completo *'
                type='text'
                value={formData.fullName}
                onChange={handleChange}
                placeholder='Digite seu nome completo'
                required
                colSpan='sm:col-span-2 md:col-span-1'
              />

              {/* Email */}
              <FormField
                id='email'
                label='E-mail *'
                type='email'
                value={formData.email}
                onChange={handleChange}
                placeholder='Digite seu e-mail'
                required
                colSpan='sm:col-span-2 md:col-span-1'
              />

              {/* Telefone */}
              <FormField
                id='phone'
                label='Telefone *'
                type='tel'
                value={formData.phone}
                onChange={handleChange}
                placeholder='(11) 99999-9999'
                required
                colSpan='sm:col-span-2 md:col-span-1'
                pattern='\(\d{2}\) \d{5}-\d{4}'
                inputMode='tel'
                maxLength={15}
              />

              {/* Empresa */}
              <FormField
                id='company'
                label='Empresa *'
                type='text'
                value={formData.company}
                onChange={handleChange}
                placeholder='Digite o nome da sua empresa'
                required
                colSpan='sm:col-span-2 md:col-span-1'
              />

              {/* Tamanho da Empresa */}
              <FormSelect
                id='companySize'
                label='Tamanho da Empresa *'
                value={formData.companySize}
                onChange={handleChange}
                required
                colSpan='sm:col-span-2 md:col-span-1'
                options={[
                  { value: '', label: 'Selecione o tamanho' },
                  { value: '1-10', label: '1-10 funcionários' },
                  { value: '11-50', label: '11-50 funcionários' },
                  { value: '51-200', label: '51-200 funcionários' },
                  { value: '201-500', label: '201-500 funcionários' },
                  { value: '500+', label: 'Mais de 500 funcionários' },
                ]}
              />

              {/* Faturamento Anual */}
              <FormSelect
                id='annualRevenue'
                label='Faturamento Anual *'
                value={formData.annualRevenue}
                onChange={handleChange}
                required
                colSpan='sm:col-span-2 md:col-span-1'
                options={[
                  { value: '', label: 'Selecione a faixa' },
                  { value: 'ate-1m', label: 'Até R$ 1 milhão' },
                  { value: '1m-5m', label: 'R$ 1 milhão - R$ 5 milhões' },
                  { value: '5m-20m', label: 'R$ 5 milhões - R$ 20 milhões' },
                  { value: '20m-50m', label: 'R$ 20 milhões - R$ 50 milhões' },
                  { value: '50m+', label: 'Mais de R$ 50 milhões' },
                ]}
              />
            </div>

            {/* Expectativas */}
            <FormTextArea
              id='expectations'
              label='Expectativas sobre a Lumiti.ai *'
              value={formData.expectations}
              onChange={handleChange}
              placeholder='Descreva suas expectativas e como nossa plataforma pode ajudar sua empresa...'
              required
              rows={4}
            />

            {/* Botão de Envio */}
            <div className='pt-2 md:pt-4'>
              <Button
                type='submit'
                className='w-full bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center gap-2 py-3 md:py-4 text-base font-semibold'
              >
                <Send className='h-4 w-4 md:h-5 md:w-5' />
                <span>Enviar Mensagem</span>
              </Button>
            </div>
          </form>
        </div>
      </GlassCard>
    </div>
  )
}

// Form Field Components
interface FormFieldProps {
  id: string
  label: string
  type: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  placeholder?: string
  required?: boolean
  colSpan?: string
  pattern?: string
  inputMode?:
    | 'search'
    | 'email'
    | 'text'
    | 'none'
    | 'tel'
    | 'url'
    | 'numeric'
    | 'decimal'
  maxLength?: number
}

function FormField({
  id,
  label,
  type,
  value,
  onChange,
  placeholder,
  required,
  colSpan,
  pattern,
  inputMode,
  maxLength,
}: FormFieldProps) {
  return (
    <div className={`group ${colSpan || ''}`}>
      <label
        htmlFor={id}
        className='block text-sm font-medium text-gray-200 mb-2 group-focus-within:text-white transition-colors'
      >
        {label}
      </label>
      <input
        type={type}
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        required={required}
        pattern={pattern}
        inputMode={inputMode}
        maxLength={maxLength}
        className='w-full px-3 py-2 md:px-4 md:py-3 bg-blue-500/[0.02] border border-blue-300/10 rounded-lg md:rounded-xl text-white text-sm md:text-base placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400/20 focus:border-blue-300/20 transition-all duration-300 backdrop-blur-sm shadow-sm shadow-blue-500/5'
        placeholder={placeholder}
      />
    </div>
  )
}

interface FormSelectProps {
  id: string
  label: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void
  required?: boolean
  colSpan?: string
  options: { value: string; label: string }[]
}

function FormSelect({
  id,
  label,
  value,
  onChange,
  required,
  colSpan,
  options,
}: FormSelectProps) {
  return (
    <div className={`group ${colSpan || ''}`}>
      <label
        htmlFor={id}
        className='block text-sm font-medium text-gray-200 mb-2 group-focus-within:text-white transition-colors whitespace-nowrap'
      >
        {label}
      </label>
      <select
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        required={required}
        className='w-full px-3 py-2 md:px-4 md:py-3 bg-blue-500/[0.02] border border-blue-300/10 rounded-lg md:rounded-xl text-white text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-blue-400/20 focus:border-blue-300/20 transition-all duration-300 backdrop-blur-sm shadow-sm shadow-blue-500/5'
      >
        {options.map(option => (
          <option
            key={option.value}
            value={option.value}
            className='bg-gray-800'
          >
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}

interface FormTextAreaProps {
  id: string
  label: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
  placeholder?: string
  required?: boolean
  rows?: number
}

function FormTextArea({
  id,
  label,
  value,
  onChange,
  placeholder,
  required,
  rows,
}: FormTextAreaProps) {
  return (
    <div className='group'>
      <label
        htmlFor={id}
        className='block text-sm font-medium text-gray-200 mb-2 group-focus-within:text-white transition-colors whitespace-nowrap'
      >
        {label}
      </label>
      <textarea
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        required={required}
        rows={rows}
        className='w-full px-3 py-2 md:px-4 md:py-3 bg-blue-500/[0.02] border border-blue-300/10 rounded-lg md:rounded-xl text-white text-sm md:text-base placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400/20 focus:border-blue-300/20 transition-all duration-300 backdrop-blur-sm shadow-sm shadow-blue-500/5 resize-none'
        placeholder={placeholder}
      />
    </div>
  )
}
