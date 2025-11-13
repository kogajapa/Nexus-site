'use client'

import React from 'react'
import { GlassCard } from '@/components/ui/cards/glass-card'
import { AnimatedSectionHeader } from '@/components/ui/layout/animated-section-header'
import {
  Zap,
  Shield,
  Brain,
  BarChart3,
  Lock,
  Cpu,
  TrendingUp,
  Activity,
  Settings,
  FileText,
} from 'lucide-react'

export function ThreeCardsSection() {
  return (
    <section className='bg-black relative overflow-hidden py-12'>
      <div className='mx-auto max-w-7xl px-6 relative z-10'>
        <AnimatedSectionHeader
          badge='PILARES DA EVOLUÇÃO'
          title='Fundamentos da Transformação Digital'
          description='Explore os três pilares que sustentam a revolução da sua empresa, elevando-a a dimensões de excelência antes inimagináveis'
          className='mb-16'
        />

        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 items-stretch'>
          {/* Card 1 - Performance */}
          <div className='flex'>
            <GlassCard
              glowColor='blue'
              spotlightPosition='top-left'
              spotlightSize='md'
              className='w-full h-full'
            >
              <div className='flex flex-col space-y-6 h-full justify-between min-h-[400px] p-2'>
                {/* Icon and Title */}
                <div className='text-center'>
                  <div className='w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4'>
                    <Zap className='h-8 w-8 text-blue-400' />
                  </div>
                  <h3 className='text-xl font-bold text-white mb-3'>
                    Performance
                  </h3>
                  <p className='text-gray-300 text-sm leading-relaxed'>
                    Lightning-fast processing that transforms your business
                    operations with unmatched speed and efficiency.
                  </p>
                </div>

                {/* Mock System Interface */}
                <div className='bg-gray-900/40 border border-gray-700/50 rounded-lg p-3 space-y-3'>
                  <div className='flex items-center justify-between text-xs'>
                    <span className='text-gray-400'>
                      Sistema de Performance
                    </span>
                    <div className='w-2 h-2 bg-green-500 rounded-full animate-pulse'></div>
                  </div>

                  {/* Performance Metrics */}
                  <div className='space-y-2'>
                    <div className='flex items-center justify-between'>
                      <div className='flex items-center gap-2'>
                        <Activity className='h-3 w-3 text-blue-400' />
                        <span className='text-xs text-gray-300'>CPU Usage</span>
                      </div>
                      <span className='text-xs text-blue-400 font-mono'>
                        23%
                      </span>
                    </div>
                    <div className='w-full bg-gray-800 rounded-full h-1'>
                      <div
                        className='bg-blue-500 h-1 rounded-full'
                        style={{ width: '23%' }}
                      ></div>
                    </div>

                    <div className='flex items-center justify-between'>
                      <div className='flex items-center gap-2'>
                        <TrendingUp className='h-3 w-3 text-green-400' />
                        <span className='text-xs text-gray-300'>
                          Throughput
                        </span>
                      </div>
                      <span className='text-xs text-green-400 font-mono'>
                        2.8k/s
                      </span>
                    </div>
                    <div className='w-full bg-gray-800 rounded-full h-1'>
                      <div
                        className='bg-green-500 h-1 rounded-full'
                        style={{ width: '87%' }}
                      ></div>
                    </div>
                  </div>

                  {/* Mini Chart */}
                  <div className='flex items-end justify-between h-8 gap-1'>
                    {[40, 65, 45, 80, 70, 90, 85, 95].map((height, index) => (
                      <div
                        key={index}
                        className='flex-1 bg-gradient-to-t from-blue-500/60 to-blue-400/80 rounded-sm'
                        style={{ height: `${height}%` }}
                      ></div>
                    ))}
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Card 2 - Security */}
          <div className='flex'>
            <GlassCard
              glowColor='green'
              spotlightPosition='top-left'
              spotlightSize='md'
              className='w-full h-full'
            >
              <div className='flex flex-col space-y-6 h-full justify-between min-h-[400px] p-2'>
                {/* Icon and Title */}
                <div className='text-center'>
                  <div className='w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4'>
                    <Shield className='h-8 w-8 text-green-400' />
                  </div>
                  <h3 className='text-xl font-bold text-white mb-3'>
                    Security
                  </h3>
                  <p className='text-gray-300 text-sm leading-relaxed'>
                    Enterprise-grade security that protects your most valuable
                    data with advanced encryption and monitoring systems.
                  </p>
                </div>

                {/* Mock Security Interface */}
                <div className='bg-gray-900/40 border border-gray-700/50 rounded-lg p-3 space-y-3'>
                  <div className='flex items-center justify-between text-xs'>
                    <span className='text-gray-400'>Centro de Segurança</span>
                    <div className='flex items-center gap-1'>
                      <Lock className='h-3 w-3 text-green-400' />
                      <span className='text-green-400'>Seguro</span>
                    </div>
                  </div>

                  {/* Security Status */}
                  <div className='space-y-2'>
                    <div className='flex items-center justify-between text-xs'>
                      <span className='text-gray-300'>Firewall</span>
                      <span className='text-green-400'>✓ Ativo</span>
                    </div>
                    <div className='flex items-center justify-between text-xs'>
                      <span className='text-gray-300'>Criptografia</span>
                      <span className='text-green-400'>✓ AES-256</span>
                    </div>
                    <div className='flex items-center justify-between text-xs'>
                      <span className='text-gray-300'>Autenticação</span>
                      <span className='text-green-400'>✓ 2FA</span>
                    </div>
                  </div>

                  {/* Security Score */}
                  <div className='bg-gray-800/50 rounded-lg p-2'>
                    <div className='flex items-center justify-between mb-1'>
                      <span className='text-xs text-gray-300'>
                        Score de Segurança
                      </span>
                      <span className='text-xs text-green-400 font-bold'>
                        98/100
                      </span>
                    </div>
                    <div className='w-full bg-gray-700 rounded-full h-2'>
                      <div
                        className='bg-gradient-to-r from-green-500 to-green-400 h-2 rounded-full'
                        style={{ width: '98%' }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Card 3 - AI Power */}
          <div className='flex'>
            <GlassCard
              glowColor='purple'
              spotlightPosition='top-left'
              spotlightSize='md'
              className='w-full h-full'
            >
              <div className='flex flex-col space-y-6 h-full justify-between min-h-[400px] p-2'>
                {/* Icon and Title */}
                <div className='text-center'>
                  <div className='w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4'>
                    <Brain className='h-8 w-8 text-purple-400' />
                  </div>
                  <h3 className='text-xl font-bold text-white mb-3'>
                    AI Intelligence
                  </h3>
                  <p className='text-gray-300 text-sm leading-relaxed'>
                    Advanced artificial intelligence that continuously learns
                    and adapts to deliver intelligent automation solutions.
                  </p>
                </div>

                {/* Mock AI Interface */}
                <div className='bg-gray-900/40 border border-gray-700/50 rounded-lg p-3 space-y-3'>
                  <div className='flex items-center justify-between text-xs'>
                    <span className='text-gray-400'>Neural Network</span>
                    <div className='flex items-center gap-1'>
                      <Cpu className='h-3 w-3 text-purple-400' />
                      <span className='text-purple-400'>Ativo</span>
                    </div>
                  </div>

                  {/* AI Metrics */}
                  <div className='space-y-2'>
                    <div className='flex items-center justify-between'>
                      <div className='flex items-center gap-2'>
                        <div className='w-2 h-2 bg-purple-500 rounded-full animate-pulse'></div>
                        <span className='text-xs text-gray-300'>
                          Learning Rate
                        </span>
                      </div>
                      <span className='text-xs text-purple-400 font-mono'>
                        94.7%
                      </span>
                    </div>

                    <div className='flex items-center justify-between'>
                      <div className='flex items-center gap-2'>
                        <div className='w-2 h-2 bg-blue-500 rounded-full animate-pulse'></div>
                        <span className='text-xs text-gray-300'>
                          Predictions
                        </span>
                      </div>
                      <span className='text-xs text-blue-400 font-mono'>
                        1,247
                      </span>
                    </div>

                    <div className='flex items-center justify-between'>
                      <div className='flex items-center gap-2'>
                        <div className='w-2 h-2 bg-green-500 rounded-full animate-pulse'></div>
                        <span className='text-xs text-gray-300'>Accuracy</span>
                      </div>
                      <span className='text-xs text-green-400 font-mono'>
                        99.2%
                      </span>
                    </div>
                  </div>

                  {/* AI Activity */}
                  <div className='bg-gray-800/50 rounded-lg p-2'>
                    <div className='text-xs text-gray-300 mb-2'>
                      Última Análise
                    </div>
                    <div className='text-xs text-purple-300'>
                      &quot;Detectado padrão de comportamento otimizado em 89%
                      dos usuários&quot;
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>

        {/* Segunda linha de cards */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-6 items-stretch mt-8'>
          {/* Card 4 - Analytics & Reports */}
          <div className='flex'>
            <GlassCard
              glowColor='orange'
              spotlightPosition='top-left'
              spotlightSize='md'
              className='w-full h-full'
            >
              <div className='flex flex-col space-y-6 h-full justify-between min-h-[400px] p-2'>
                {/* Icon and Title */}
                <div className='text-center'>
                  <div className='w-16 h-16 bg-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-4'>
                    <BarChart3 className='h-8 w-8 text-orange-400' />
                  </div>
                  <h3 className='text-xl font-bold text-white mb-3'>
                    Analytics e Relatórios
                  </h3>
                  <p className='text-gray-300 text-sm leading-relaxed'>
                    Dashboard de analytics abrangente com insights em tempo
                    real, relatórios personalizados e ferramentas de
                    visualização de dados.
                  </p>
                </div>

                {/* Mock Analytics Interface */}
                <div className='bg-gray-900/40 border border-gray-700/50 rounded-lg p-3 space-y-3'>
                  <div className='flex items-center justify-between text-xs'>
                    <span className='text-gray-400'>
                      Dashboard de Analytics
                    </span>
                    <div className='flex items-center gap-1'>
                      <div className='w-2 h-2 bg-orange-500 rounded-full animate-pulse'></div>
                      <span className='text-orange-400'>Ao Vivo</span>
                    </div>
                  </div>

                  {/* Analytics Metrics */}
                  <div className='grid grid-cols-2 gap-2'>
                    <div className='bg-gray-800/50 rounded-lg p-2'>
                      <div className='text-xs text-gray-400 mb-1'>
                        Total Users
                      </div>
                      <div className='text-sm font-bold text-white'>47,832</div>
                      <div className='text-xs text-green-400'>+12.5%</div>
                    </div>
                    <div className='bg-gray-800/50 rounded-lg p-2'>
                      <div className='text-xs text-gray-400 mb-1'>
                        Conversion
                      </div>
                      <div className='text-sm font-bold text-white'>23.8%</div>
                      <div className='text-xs text-orange-400'>+2.1%</div>
                    </div>
                  </div>

                  {/* Mini Bar Chart */}
                  <div className='space-y-1'>
                    <div className='text-xs text-gray-400'>
                      Relatórios Gerados Hoje
                    </div>
                    <div className='flex items-end gap-1 h-6'>
                      {[30, 45, 65, 40, 80, 55, 70].map((height, index) => (
                        <div
                          key={index}
                          className='flex-1 bg-gradient-to-t from-orange-500/60 to-orange-400/80 rounded-sm'
                          style={{ height: `${height}%` }}
                        ></div>
                      ))}
                    </div>
                  </div>

                  {/* Recent Report */}
                  <div className='bg-gray-800/30 rounded-lg p-2'>
                    <div className='flex items-center gap-2'>
                      <FileText className='h-3 w-3 text-orange-400' />
                      <span className='text-xs text-gray-300'>
                        Último relatório:
                      </span>
                    </div>
                    <div className='text-xs text-orange-300 mt-1'>
                      &quot;Análise de Performance Q4 2024&quot;
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Card 5 - Workflow Automation */}
          <div className='flex'>
            <GlassCard
              glowColor='cyan'
              spotlightPosition='top-left'
              spotlightSize='md'
              className='w-full h-full'
            >
              <div className='flex flex-col space-y-6 h-full justify-between min-h-[400px] p-2'>
                {/* Icon and Title */}
                <div className='text-center'>
                  <div className='w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-4'>
                    <Settings className='h-8 w-8 text-cyan-400' />
                  </div>
                  <h3 className='text-xl font-bold text-white mb-3'>
                    Automação de Fluxo de Trabalho
                  </h3>
                  <p className='text-gray-300 text-sm leading-relaxed'>
                    Automação inteligente de fluxo de trabalho que otimiza
                    processos, reduz tarefas manuais e aumenta a produtividade
                    da equipe.
                  </p>
                </div>

                {/* Mock Workflow Interface */}
                <div className='bg-gray-900/40 border border-gray-700/50 rounded-lg p-3 space-y-3'>
                  <div className='flex items-center justify-between text-xs'>
                    <span className='text-gray-400'>Centro de Automação</span>
                    <div className='flex items-center gap-1'>
                      <Settings className='h-3 w-3 text-cyan-400 animate-spin' />
                      <span className='text-cyan-400'>Executando</span>
                    </div>
                  </div>

                  {/* Active Workflows */}
                  <div className='space-y-2'>
                    <div className='bg-gray-800/50 rounded-lg p-2'>
                      <div className='flex items-center justify-between mb-1'>
                        <div className='flex items-center gap-2'>
                          <div className='w-2 h-2 bg-green-500 rounded-full'></div>
                          <span className='text-xs text-gray-300'>
                            Email Marketing
                          </span>
                        </div>
                        <span className='text-xs text-green-400'>Ativo</span>
                      </div>
                      <div className='text-xs text-gray-400'>
                        1,247 emails processados hoje
                      </div>
                    </div>

                    <div className='bg-gray-800/50 rounded-lg p-2'>
                      <div className='flex items-center justify-between mb-1'>
                        <div className='flex items-center gap-2'>
                          <div className='w-2 h-2 bg-blue-500 rounded-full'></div>
                          <span className='text-xs text-gray-300'>
                            Data Sync
                          </span>
                        </div>
                        <span className='text-xs text-blue-400'>Sync</span>
                      </div>
                      <div className='text-xs text-gray-400'>
                        Última sync: 2 min atrás
                      </div>
                    </div>

                    <div className='bg-gray-800/50 rounded-lg p-2'>
                      <div className='flex items-center justify-between mb-1'>
                        <div className='flex items-center gap-2'>
                          <div className='w-2 h-2 bg-purple-500 rounded-full'></div>
                          <span className='text-xs text-gray-300'>
                            Lead Nurturing
                          </span>
                        </div>
                        <span className='text-xs text-purple-400'>Queue</span>
                      </div>
                      <div className='text-xs text-gray-400'>
                        89 leads em processamento
                      </div>
                    </div>
                  </div>

                  {/* Efficiency Metric */}
                  <div className='bg-gray-800/30 rounded-lg p-2'>
                    <div className='flex items-center justify-between mb-1'>
                      <span className='text-xs text-gray-300'>
                        Eficiência da Automação
                      </span>
                      <span className='text-xs text-cyan-400 font-bold'>
                        96.4%
                      </span>
                    </div>
                    <div className='w-full bg-gray-700 rounded-full h-1'>
                      <div
                        className='bg-gradient-to-r from-cyan-500 to-cyan-400 h-1 rounded-full'
                        style={{ width: '96.4%' }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>

        {/* Seção de Ecossistema Conectado */}
        <div className='mt-20 text-center'>
          <div>
            <h3 className='text-2xl md:text-3xl font-light mb-4 bg-gradient-to-r from-white/80 via-white/60 to-white/30 bg-clip-text text-transparent'>
              Ecossistema Integrado
            </h3>
            <p className='text-gray-400/70 text-lg max-w-2xl mx-auto mb-12 leading-relaxed'>
              Conectamos suas ferramentas favoritas em uma sinfonia tecnológica,
              onde cada aplicação dança em harmonia para elevar sua
              produtividade ao infinito.
            </p>
          </div>

          <div className='mt-8'>
            <p className='text-sm text-gray-500 italic'>
              Inteligência Artificial · Automação Inteligente · Conexões
              Perfeitas
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
