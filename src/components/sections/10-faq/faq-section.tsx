'use client'

import React, { useState } from 'react'
import { ChevronUp, ChevronDown, HelpCircle } from 'lucide-react'

import { AnimatedSectionHeader } from '@/components/ui/layout/animated-section-header'
import { Button } from '@/components/ui/button'
import { GlassCard } from '@/components/ui/cards/glass-card'

export function FAQSection() {
  return (
    <section className='bg-black py-6 md:py-12'>
      <div className='mx-auto max-w-7xl px-6'>
        <AnimatedSectionHeader
          badge="FAQ'S"
          title='Perguntas Frequentes'
          description='Encontre respostas rápidas para as dúvidas mais comuns de suporte'
          className='mb-16'
        />

        <div className='grid grid-cols-1 lg:grid-cols-12 gap-8'>
          {/* Left Side - Still Have Questions Card */}
          <div className='lg:col-span-4'>
            <GlassCard
              glowColor='blue'
              className='h-full'
            >
              <div className='h-full flex flex-col items-center justify-center text-center'>
                <div className='w-16 h-16 bg-gray-800/50 rounded-full flex items-center justify-center mb-6'>
                  <HelpCircle className='h-8 w-8 text-gray-400' />
                </div>
                <h3 className='text-2xl font-semibold text-white mb-4'>
                  Ainda Tem Dúvidas?
                </h3>
                <p className='text-gray-400 mb-6 leading-relaxed'>
                  Ainda tem dúvidas? Sinta-se à vontade para entrar em contato
                  conosco hoje mesmo!
                </p>
                <Button
                  variant='outline'
                  className='bg-gray-800/50 border-gray-700 text-white hover:bg-gray-700/50'
                >
                  <span className='mr-2'>📧</span>
                  Fazer uma Pergunta
                </Button>
              </div>
            </GlassCard>
          </div>

          {/* Right Side - FAQ Items */}
          <div className='lg:col-span-8'>
            <div className='space-y-3'>
              <SimpleFAQItem
                question='Que tipos de processos vocês podem automatizar?'
                answer='Podemos automatizar uma ampla gama de processos empresariais, incluindo entrada de dados, processamento de faturas, fluxos de atendimento ao cliente, geração de relatórios e integração entre diferentes sistemas de software.'
              />
              <SimpleFAQItem
                question='Preciso de conhecimento técnico para usar o serviço de vocês?'
                answer='Nenhum conhecimento técnico é necessário. Nossa plataforma foi projetada para ser amigável ao usuário, com interfaces intuitivas de arrastar e soltar e modelos pré-construídos que qualquer pessoa pode usar.'
              />
              <SimpleFAQItem
                question='Vocês podem integrar com nossas ferramentas existentes?'
                answer='Sim, oferecemos suporte a integrações com centenas de ferramentas empresariais populares, incluindo CRMs, ERPs, plataformas de comunicação e APIs personalizadas.'
              />
              <SimpleFAQItem
                question='Quanto tempo leva a implementação?'
                answer='A implementação normalmente leva de 2 a 4 semanas, dependendo da complexidade dos seus processos. Automações simples podem ser configuradas em apenas alguns dias.'
              />
              <SimpleFAQItem
                question='A IA de vocês é segura e está em conformidade?'
                answer='Sim, mantemos segurança de nível empresarial com conformidade SOC 2, criptografia de ponta a ponta e auditorias de segurança regulares. Também estamos em conformidade com a LGPD.'
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function SimpleFAQItem({
  question,
  answer,
}: {
  question: string
  answer: string
}) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className='border border-gray-700/50 rounded-xl bg-gray-900/30 backdrop-blur-sm overflow-hidden transition-all duration-300 hover:border-gray-600/50'>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className='w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-800/30 transition-all duration-200 group'
      >
        <h3 className='text-lg font-medium text-white group-hover:text-gray-100 pr-4'>
          {question}
        </h3>
        <div className='flex-shrink-0'>
          {isOpen ? (
            <ChevronUp className='h-5 w-5 text-gray-400 group-hover:text-gray-300 transition-colors' />
          ) : (
            <ChevronDown className='h-5 w-5 text-gray-400 group-hover:text-gray-300 transition-colors' />
          )}
        </div>
      </button>
      {isOpen && (
        <div className='px-6 pb-4 border-t border-gray-700/30'>
          <div className='pt-4'>
            <p className='text-gray-300 leading-relaxed'>{answer}</p>
          </div>
        </div>
      )}
    </div>
  )
}
