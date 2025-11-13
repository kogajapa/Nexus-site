'use client'

import React from 'react'

import { AnimatedSectionHeader } from '@/components/ui/layout/animated-section-header'
import DatabaseWithRestApi from './database-with-rest-api'

export function IntegrationSection() {
  return (
    <section className='bg-black py-6 md:py-12'>
      <div className='mx-auto max-w-7xl px-6'>
        <div>
          <AnimatedSectionHeader
            badge='SIMBIOSE DIGITAL'
            title='Conectar e Transcender'
            description='Nossa arquitetura desperta conexões harmoniosas entre sistemas e APIs, criando uma sinfonia tecnológica que eleva o extraordinário.'
          />

          <div className='flex justify-center'>
            <DatabaseWithRestApi
              className='max-w-2xl'
              title='Sistema Integrado'
              badgeTexts={{
                first: 'Base de Dados',
                second: 'REST API',
                third: 'Frontend',
                fourth: 'Backend',
              }}
              buttonTexts={{
                first: 'Conectar',
                second: 'Integrar',
              }}
              lightColor='#3b82f6'
            />
          </div>
        </div>
      </div>
    </section>
  )
}
