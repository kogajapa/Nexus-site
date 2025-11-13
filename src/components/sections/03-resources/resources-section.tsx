'use client'

import React from 'react'

import { AnimatedSectionHeader } from '@/components/ui/layout/animated-section-header'
import { GlassCard } from '@/components/ui/cards/glass-card'

export function ResourcesSection() {
  return (
    <section
      className='resources-section bg-black pt-12 md:pt-20 pb-6 md:pb-12 relative overflow-hidden border-0'
      style={{ border: 'none', borderTop: 'none' }}
    >
      <div className='mx-auto max-w-7xl px-6 relative z-10'>
        <AnimatedSectionHeader
          badge='RECURSOS'
          title='Recursos que Fazem a Diferença'
          description='Descubra um ecossistema completo de ferramentas projetadas para maximizar sua produtividade'
        />

        {/* Glass Cards Grid */}
        <div className='max-w-7xl mx-auto mt-16'>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
            {/* Card 1 - Automate repetitive tasks */}
            <div className='lg:col-span-1'>
              <GlassCard
                glowColor='blue'
                spotlightPosition='top-left'
                spotlightSize='md'
                className='h-80'
              >
                <div className='flex flex-col justify-between h-full'>
                  {/* Icons list */}
                  <div className='space-y-4'>
                    <div className='flex items-center justify-between'>
                      <div className='flex items-center space-x-3'>
                        <div className='w-5 h-5 bg-gray-400 rounded'></div>
                        <span className='text-gray-300 text-sm'>
                          Post em redes sociais
                        </span>
                      </div>
                      <div className='w-5 h-5 bg-green-400 rounded'></div>
                    </div>
                    <div className='flex items-center justify-between'>
                      <div className='flex items-center space-x-3'>
                        <div className='w-5 h-5 bg-gray-400 rounded-full'></div>
                        <span className='text-gray-300 text-sm'>
                          Rastreamento de funcionários
                        </span>
                      </div>
                      <div className='w-5 h-5 bg-blue-400 rounded-full'></div>
                    </div>
                    <div className='flex items-center justify-between'>
                      <div className='flex items-center space-x-3'>
                        <div className='w-5 h-5 bg-gray-400 rounded-full'></div>
                        <span className='text-gray-300 text-sm'>
                          Lembrete de pagamento
                        </span>
                      </div>
                      <div className='w-5 h-5 bg-green-400 rounded'></div>
                    </div>
                    <div className='flex items-center justify-between'>
                      <div className='flex items-center space-x-3'>
                        <div className='w-5 h-5 bg-gray-400 rounded-full'></div>
                        <span className='text-gray-300 text-sm'>
                          Gestão de metas
                        </span>
                      </div>
                      <div className='w-5 h-5 bg-blue-400 rounded-full'></div>
                    </div>
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className='text-white text-xl font-semibold mb-2'>
                      Automatize tarefas repetitivas
                    </h3>
                    <p className='text-gray-400 text-sm'>
                      Ajudamos você a otimizar operações internas automatizando
                      fluxos de trabalho manuais
                    </p>
                  </div>
                </div>
              </GlassCard>
            </div>

            {/* Card 2 - Automated Workflows */}
            <div className='lg:col-span-2'>
              <GlassCard
                glowColor='purple'
                spotlightPosition='top-right'
                spotlightSize='lg'
                className='h-80'
              >
                <div className='flex flex-col justify-between h-full'>
                  {/* Central icon */}
                  <div className='flex-1 flex items-center justify-center'>
                    <div className='relative'>
                      <div className='w-24 h-24 rounded-full border border-white/20 flex items-center justify-center'>
                        <div className='w-8 h-8 bg-white/60'></div>
                      </div>
                      {/* Surrounding icons */}
                      <div className='absolute -top-4 -left-4 w-8 h-8 bg-gray-400/60 rounded'></div>
                      <div className='absolute -top-4 -right-4 w-8 h-8 bg-gray-400/60 rounded'></div>
                      <div className='absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-gray-400/60 rounded'></div>
                      <div className='absolute top-1/2 -left-8 transform -translate-y-1/2 w-8 h-8 bg-gray-400/60 rounded'></div>
                      <div className='absolute top-1/2 -right-8 transform -translate-y-1/2 w-8 h-8 bg-gray-400/60 rounded'></div>
                    </div>
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className='text-white text-xl font-semibold mb-2'>
                      Fluxos de Trabalho Automatizados
                    </h3>
                    <p className='text-gray-400 text-sm'>
                      Aumente a eficiência entre equipes com automação
                      inteligente. Construa fluxos de trabalho inteligentes que
                      automatizam processos de múltiplas etapas entre
                      ferramentas e plataformas
                    </p>
                  </div>
                </div>
              </GlassCard>
            </div>

            {/* Card 3 - Real-Time Intelligence */}
            <div className='lg:col-span-1'>
              <GlassCard
                glowColor='green'
                spotlightPosition='bottom-left'
                spotlightSize='md'
                className='h-80'
              >
                <div className='flex flex-col justify-between h-full'>
                  {/* Search interface mockup */}
                  <div className='space-y-4'>
                    <div className='bg-gray-800/50 rounded-lg p-3'>
                      <div className='flex items-center space-x-2'>
                        <div className='w-4 h-4 bg-gray-400 rounded'></div>
                        <span className='text-gray-300 text-xs'>
                          Pesquise qualquer coisa...
                        </span>
                        <div className='ml-auto bg-blue-500 text-white text-xs px-2 py-1 rounded'>
                          Pesquisar
                        </div>
                      </div>
                    </div>
                    <div className='space-y-2'>
                      <div className='flex items-center space-x-2'>
                        <div className='w-4 h-4 bg-gray-400 rounded-full'></div>
                        <span className='text-gray-300 text-xs'>
                          Indústria de Software & Apps
                        </span>
                        <div className='ml-auto w-4 h-2 bg-gray-400'></div>
                      </div>
                      <div className='flex items-center space-x-2'>
                        <div className='w-4 h-4 bg-gray-400 rounded-full'></div>
                        <span className='text-gray-300 text-xs'>
                          Indústria de Design UX & UI
                        </span>
                        <div className='ml-auto w-4 h-2 bg-gray-400'></div>
                      </div>
                      <div className='flex items-center space-x-2'>
                        <div className='w-4 h-4 bg-gray-400 rounded-full'></div>
                        <span className='text-gray-300 text-xs'>
                          Cliente de Alta Conversão
                        </span>
                        <div className='ml-auto w-4 h-2 bg-gray-400'></div>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className='text-white text-xl font-semibold mb-2'>
                      Inteligência em Tempo Real
                    </h3>
                    <p className='text-gray-400 text-sm'>
                      Tome decisões mais inteligentes com insights de dados ao
                      vivo. Acesse dados em tempo real
                    </p>
                  </div>
                </div>
              </GlassCard>
            </div>

            {/* Card 4 - Custom AI Agent development */}
            <div className='lg:col-span-1'>
              <GlassCard
                glowColor='blue'
                spotlightPosition='top-right'
                spotlightSize='md'
                className='h-80'
              >
                <div className='flex flex-col justify-between h-full'>
                  {/* Code editor mockup */}
                  <div className='bg-gray-900/50 rounded-lg p-4 space-y-2'>
                    <div className='flex items-center space-x-2 text-xs'>
                      <div className='flex space-x-1'>
                        <div className='w-2 h-2 bg-red-400 rounded-full'></div>
                        <div className='w-2 h-2 bg-yellow-400 rounded-full'></div>
                        <div className='w-2 h-2 bg-green-400 rounded-full'></div>
                      </div>
                      <span className='text-gray-400'>Código</span>
                    </div>
                    <div className='space-y-1 text-xs font-mono'>
                      <div className='text-gray-300'>
                        1{' '}
                        <span className='text-blue-400'>
                          self.activation_limit
                        </span>{' '}
                        =
                      </div>
                      <div className='text-gray-300'>
                        2{' '}
                        <span className='text-green-400'>activation_limit</span>
                      </div>
                      <div className='text-gray-300'>
                        3{' '}
                        <span className='text-blue-400'>self.current_mode</span>{' '}
                        ={' '}
                        <span className='text-yellow-400'>
                          &quot;idle&quot;
                        </span>
                      </div>
                      <div className='text-gray-300'>4</div>
                      <div className='text-gray-300'>
                        5 <span className='text-purple-400'>def</span>{' '}
                        <span className='text-blue-400'>evaluate_task</span>(
                        <span className='text-orange-400'>
                          self, workload_value
                        </span>
                        ):
                      </div>
                      <div className='text-gray-500'>6 # workload_value</div>
                    </div>
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className='text-white text-xl font-semibold mb-2'>
                      Desenvolvimento de Agentes de IA Personalizados
                    </h3>
                    <p className='text-gray-400 text-sm'>
                      Desenvolvemos agentes de IA personalizados que se integram
                      perfeitamente com suas ferramentas
                    </p>
                  </div>
                </div>
              </GlassCard>
            </div>

            {/* Card 5 - AI Strategy Consulting */}
            <div className='lg:col-span-1'>
              <GlassCard
                glowColor='purple'
                spotlightPosition='bottom-right'
                spotlightSize='md'
                className='h-80'
              >
                <div className='flex flex-col justify-between h-full'>
                  {/* Chart mockup */}
                  <div className='flex-1 flex items-center justify-center'>
                    <div className='relative'>
                      <div className='w-20 h-20 rounded-full border border-white/20 flex items-center justify-center'>
                        <div className='text-white text-2xl'>📊</div>
                      </div>
                      <div className='absolute -top-2 -right-2 w-8 h-8 bg-blue-400/60 rounded-full'></div>
                      <div className='absolute -bottom-2 -left-2 w-6 h-6 bg-green-400/60 rounded-full'></div>
                      <div className='absolute top-1/2 -right-6 transform -translate-y-1/2 w-4 h-8 bg-gray-400/40'></div>
                    </div>
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className='text-white text-xl font-semibold mb-2'>
                      Consultoria em Estratégia de IA
                    </h3>
                    <p className='text-gray-400 text-sm'>
                      Obtenha orientação especializada para implementar soluções
                      de IA que impulsionam o crescimento dos negócios
                    </p>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
