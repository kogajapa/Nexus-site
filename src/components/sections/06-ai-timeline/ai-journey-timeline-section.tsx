'use client'

import React from 'react'
import {
  Search,
  Lightbulb,
  Code,
  Puzzle,
  GraduationCap,
  BarChart3,
  TrendingUp,
} from 'lucide-react'

import { AnimatedSectionHeader } from '@/components/ui/layout/animated-section-header'
import { BGPattern } from '@/components/ui/bg-pattern'

export function AIJourneyTimelineSection() {
  const timelineData = [
    {
      id: 1,
      title: 'Despertar da Consciência',
      date: 'Semana 1',
      content:
        'Mergulhamos na essência dos seus processos, revelando oportunidades ocultas onde a IA pode florescer. Mapeamos não apenas fluxos, mas o DNA do seu potencial inexplorado.',
      category: 'Revelação',
      icon: Search,
      relatedIds: [2, 3],
      status: 'completed' as const,
      energy: 95,
    },
    {
      id: 2,
      title: 'Arquitetura dos Sonhos',
      date: 'Semana 2-3',
      content:
        'Criamos a blueprint da sua transformação digital. Cada modelo, cada integração é pensada como uma sinfonia que harmoniza tecnologia e propósito.',
      category: 'Criação',
      icon: Lightbulb,
      relatedIds: [1, 4],
      status: 'completed' as const,
      energy: 88,
    },
    {
      id: 3,
      title: 'Materialização do Futuro',
      date: 'Semana 4-8',
      content:
        'Transformamos visão em realidade. Cada linha de código é imbuída de inteligência que aprende, adapta-se e evolui com a singularidade do seu negócio.',
      category: 'Manifestação',
      icon: Code,
      relatedIds: [1, 5],
      status: 'in-progress' as const,
      energy: 92,
    },
    {
      id: 4,
      title: 'Simbiose Sistêmica',
      date: 'Semana 6-10',
      content:
        'Integramos a IA ao coração dos seus sistemas existentes. Criamos uma dança harmoniosa entre o antigo e o novo, onde cada interface é uma ponte para o extraordinário.',
      category: 'Unificação',
      icon: Puzzle,
      relatedIds: [2, 6],
      status: 'in-progress' as const,
      energy: 85,
    },
    {
      id: 5,
      title: 'Iluminação Coletiva',
      date: 'Semana 9-11',
      content:
        'Capacitamos sua equipe a transcender limitações. Cada treinamento é uma jornada de descoberta, onde conhecimento técnico encontra sabedoria prática.',
      category: 'Elevação',
      icon: GraduationCap,
      relatedIds: [3, 7],
      status: 'pending' as const,
      energy: 78,
    },
    {
      id: 6,
      title: 'Vigilância Sábia',
      date: 'Contínuo',
      content:
        'Monitoramos não apenas métricas, mas a pulsação da sua transformação. Otimizamos algoritmos como um jardineiro cultiva flores - com paciência, precisão e amor.',
      category: 'Contemplação',
      icon: BarChart3,
      relatedIds: [4, 7],
      status: 'pending' as const,
      energy: 90,
    },
    {
      id: 7,
      title: 'Transcendência Infinita',
      date: 'Eterno',
      content:
        'Expandimos as fronteiras do possível. Cada nova funcionalidade é um degrau na escada da evolução, onde sua empresa não apenas cresce, mas se reinventa constantemente.',
      category: 'Infinitude',
      icon: TrendingUp,
      relatedIds: [5, 6],
      status: 'pending' as const,
      energy: 96,
    },
  ]

  return (
    <section className='bg-black py-6 md:py-12 relative overflow-hidden'>
      {/* Background Pattern */}
      <BGPattern
        variant='grid'
        size={20}
        fill='rgba(255, 255, 255, 0.06)'
        mask='fade-edges'
        className='opacity-50 z-1'
      />

      <div
        className='mx-auto max-w-7xl px-6 relative z-20'
        style={{ pointerEvents: 'none' }}
      >
        <div style={{ pointerEvents: 'auto' }}>
          <AnimatedSectionHeader
            badge='JORNADA DA CONSCIÊNCIA'
            title='Sua Metamorfose Digital'
            description='Explore interativamente como catalisamos a evolução da sua empresa, desde o despertar inicial até a transcendência contínua'
            className='mb-16'
          />
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto'>
          {timelineData.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.id}
                className='bg-white/5 border border-white/10 rounded-lg p-6 hover:bg-white/10 transition-colors'
              >
                <div className='flex items-center gap-3 mb-4'>
                  <div className='w-10 h-10 rounded-full bg-white/10 flex items-center justify-center'>
                    <Icon size={20} className='text-white' />
                  </div>
                  <div>
                    <h3 className='text-white font-medium'>{item.title}</h3>
                    <span className='text-xs text-gray-400'>{item.date}</span>
                  </div>
                </div>
                <p className='text-sm text-gray-400 leading-relaxed'>
                  {item.content}
                </p>
                <div className='mt-4 pt-4 border-t border-white/10'>
                  <div className='flex justify-between items-center text-xs'>
                    <span className='text-gray-500'>{item.category}</span>
                    <span className='text-white font-mono'>{item.energy}%</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
