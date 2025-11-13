'use client'

import React, { useState } from 'react'
import { Users, BookOpen, Award, GraduationCap } from 'lucide-react'

import { AnimatedSectionHeader } from '@/components/ui/layout/animated-section-header'
import { GlassCard } from '@/components/ui/cards/glass-card'
import { cn } from '@/lib/utils'

export function ProcessSection() {
  return (
    <section className='bg-black py-6 md:py-12'>
      <div className='mx-auto max-w-7xl px-6'>
        <AnimatedSectionHeader
          badge='ALQUIMIA DIGITAL'
          title='O Processo que Transforma Realidades'
          description='Tudo o que você precisa para colaborar, criar e transcender, unificado em uma experiência que desperta o extraordinário.'
          className='mb-16'
        />

        <ProcessStepsCard />
      </div>
    </section>
  )
}

function ProcessStepsCard() {
  const [activeStep, setActiveStep] = useState(1)

  const steps = [
    {
      id: 1,
      title: 'STEP 1',
      number: '01',
      subtitle: 'Dashboard de Alunos',
      description:
        'Visualize o progresso completo dos alunos com métricas em tempo real, acompanhamento de cursos e análise de performance individual.',
      metrics: [
        { label: 'Taxa de Conclusão', score: 87 },
        { label: 'Engajamento Médio', score: 92 },
        { label: 'Satisfação Alunos', score: 89 },
      ],
      students: '2.4K',
      courses: '156',
      dashboardData: {
        activeStudents: 2385,
        completedCourses: 1247,
        avgProgress: 73,
        weeklyEngagement: 85,
      },
    },
    {
      id: 2,
      title: 'STEP 2',
      number: '02',
      subtitle: 'Gestão de Cursos',
      description:
        'Administre todo o conteúdo educacional com ferramentas intuitivas para criação, edição e distribuição de cursos personalizados.',
      metrics: [
        { label: 'Cursos Ativos', score: 94 },
        { label: 'Avaliações Completadas', score: 88 },
        { label: 'Material Atualizado', score: 96 },
      ],
      students: '3.7K',
      courses: '234',
      dashboardData: {
        totalCourses: 234,
        avgRating: 4.7,
        certificationsIssued: 892,
        contentUpdates: 45,
      },
    },
    {
      id: 3,
      title: 'STEP 3',
      number: '03',
      subtitle: 'Relatórios e Analytics',
      description:
        'Obtenha insights profundos com relatórios detalhados sobre performance, engajamento e ROI educacional para otimização contínua.',
      metrics: [
        { label: 'Relatórios Gerados', score: 98 },
        { label: 'Insights de IA', score: 93 },
        { label: 'ROI Educacional', score: 91 },
      ],
      students: '5.1K',
      courses: '312',
      dashboardData: {
        reportsGenerated: 156,
        dataPoints: 50000,
        aiInsights: 247,
        roiImprovement: 34,
      },
    },
  ]

  const currentStep = steps.find(step => step.id === activeStep) || steps[0]

  return (
    <GlassCard glowColor='blue' className='w-full'>
      {/* Step Tabs */}
      <div className='grid grid-cols-3 gap-2 mb-8'>
        {steps.map(step => (
          <button
            key={step.id}
            onClick={() => setActiveStep(step.id)}
            className={cn(
              'px-4 py-3 rounded-lg text-xs font-medium transition-all duration-300 w-full relative overflow-hidden',
              activeStep === step.id
                ? 'bg-gradient-to-b from-gray-700 to-gray-800 text-white border border-gray-600 shadow-lg shadow-black/20 active:scale-[0.98]'
                : 'bg-gradient-to-b from-gray-800 to-gray-900 text-gray-400 border border-gray-700 hover:from-gray-700 hover:to-gray-800 hover:text-gray-300 hover:border-gray-600 shadow-md shadow-black/10 active:scale-[0.98]'
            )}
          >
            {step.title}
          </button>
        ))}
      </div>

      {/* Content Grid */}
      <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
        {/* Left Side - Dashboard */}
        <div className='space-y-6'>
          {/* Dashboard Header */}
          <div className='bg-gray-900/40 border border-gray-700/50 rounded-xl p-4 relative overflow-hidden'>
            <div className='absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-xl'></div>

            {/* Dashboard Title Bar */}
            <div className='flex items-center justify-between mb-4'>
              <div className='text-sm text-white font-medium'>
                Sistema Lumiti.AI
              </div>
              <div className='flex items-center gap-2'>
                <div className='w-2 h-2 bg-green-500 rounded-full animate-pulse'></div>
                <span className='text-xs text-gray-400'>Online</span>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className='grid grid-cols-2 gap-3'>
              <div className='bg-gray-800/30 rounded-lg p-3'>
                <div className='flex items-center gap-2 mb-1'>
                  <Users className='h-4 w-4 text-blue-400' />
                  <span className='text-xs text-gray-400'>Alunos Ativos</span>
                </div>
                <div className='text-lg font-bold text-white'>
                  {currentStep.dashboardData.activeStudents ||
                    currentStep.students}
                </div>
              </div>
              <div className='bg-gray-800/30 rounded-lg p-3'>
                <div className='flex items-center gap-2 mb-1'>
                  <BookOpen className='h-4 w-4 text-purple-400' />
                  <span className='text-xs text-gray-400'>Cursos</span>
                </div>
                <div className='text-lg font-bold text-white'>
                  {currentStep.courses}
                </div>
              </div>
            </div>
          </div>

          {/* Mini Chart Area */}
          <div className='bg-gray-900/40 border border-gray-700/50 rounded-xl p-4 h-32 relative overflow-hidden'>
            <div className='absolute inset-0 bg-gradient-to-r from-green-500/5 to-blue-500/5 rounded-xl'></div>

            <div className='text-xs text-gray-400 mb-3'>
              Progresso dos Alunos - Últimos 7 dias
            </div>

            {/* Progress Chart */}
            <div className='flex items-end gap-1 h-16'>
              {[65, 78, 82, 71, 89, 94, 87].map((value, index) => (
                <div
                  key={index}
                  className='flex-1 bg-gradient-to-t from-blue-500/60 to-blue-400/80 rounded-sm'
                  style={{ height: `${value}%` }}
                ></div>
              ))}
            </div>
          </div>

          {/* Key Metrics */}
          <div className='flex items-center gap-4 text-sm'>
            <div className='flex items-center gap-2'>
              <GraduationCap className='h-4 w-4 text-blue-500' />
              <span className='text-gray-400'>Alunos</span>
              <span className='text-white font-semibold'>
                {currentStep.students}
              </span>
            </div>
            <div className='flex items-center gap-2'>
              <Award className='h-4 w-4 text-purple-500' />
              <span className='text-gray-400'>Cursos</span>
              <span className='text-white font-semibold'>
                {currentStep.courses}
              </span>
            </div>
          </div>

          {/* Metrics */}
          <div className='space-y-3'>
            {currentStep.metrics.map((metric, index) => (
              <div key={index} className='flex items-center gap-3'>
                <div className='w-6 h-6 bg-gray-800/50 rounded-md flex items-center justify-center'>
                  <div className='w-2 h-2 bg-blue-400 rounded-full'></div>
                </div>
                <div className='flex-1'>
                  <div className='flex items-center justify-between mb-1'>
                    <span className='text-white text-sm font-medium'>
                      {metric.label}
                    </span>
                    <span className='text-blue-400 text-sm font-semibold'>
                      {metric.score}% Score
                    </span>
                  </div>
                  <div className='w-full bg-gray-800/50 rounded-full h-1.5'>
                    <div
                      className='bg-gradient-to-r from-blue-500 to-purple-500 h-1.5 rounded-full transition-all duration-700'
                      style={{ width: `${metric.score}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side - Content */}
        <div className='space-y-4'>
          <div className='text-4xl font-bold text-gray-600 mb-2'>
            {currentStep.number}
          </div>
          <h3 className='text-xl font-semibold text-white mb-3'>
            {currentStep.subtitle}
          </h3>
          <p className='text-gray-400 text-sm leading-relaxed'>
            {currentStep.description}
          </p>
        </div>
      </div>
    </GlassCard>
  )
}
