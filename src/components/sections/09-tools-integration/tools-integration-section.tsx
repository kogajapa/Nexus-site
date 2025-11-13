'use client'

import React from 'react'
import Image from 'next/image'

import { AnimatedSectionHeader } from '@/components/ui/layout/animated-section-header'
import { TestimonialCard } from '@/components/ui/cards/testimonial-card'
import { GlassCard } from '@/components/ui/cards/glass-card'

export function ToolsIntegrationSection() {
  const logos = [
    { src: '/assets/logo1.png', alt: 'Logo 1' },
    { src: '/assets/logo2.png', alt: 'Logo 2' },
    { src: '/assets/logo3.png', alt: 'Logo 3' },
    { src: '/assets/logo4.png', alt: 'Logo 4' },
    { src: '/assets/logo5.png', alt: 'Logo 5' },
    { src: '/assets/logo6.png', alt: 'Logo 6' },
    { src: '/assets/logo7.png', alt: 'Logo 7' },
  ]

  return (
    <section className='bg-black py-6 md:py-12'>
      <div className='mx-auto max-w-7xl px-6'>
        <AnimatedSectionHeader
          badge='SINERGIA UNIVERSAL'
          title='Harmonia Entre Mundos Digitais'
          description='Transcenda as barreiras tecnológicas criando uma sinfonia perfeita entre todas as ferramentas que moldam seu universo produtivo.'
          className='mb-16'
        />

        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 max-w-5xl mx-auto -mt-8'>
          <GlassCard glowColor='blue' className='w-full h-full'>
            <TestimonialCard
              className='bg-transparent border-none shadow-none max-w-none'
              author={{
                name: 'Carlos Silva',
                handle: '@carlossilva',
                avatar:
                  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
              }}
              text='A integração com nossas ferramentas favoritas foi perfeita. Não precisamos mudar nosso fluxo de trabalho, apenas melhoramos nossa produtividade.'
            />
          </GlassCard>
          <GlassCard glowColor='purple' className='w-full h-full'>
            <TestimonialCard
              className='bg-transparent border-none shadow-none max-w-none'
              author={{
                name: 'Ana Costa',
                handle: '@anacosta',
                avatar:
                  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
              }}
              text='Implementação rápida e intuitiva. Em poucos minutos estava conectada a todas as plataformas que usamos diariamente.'
            />
          </GlassCard>
          <GlassCard glowColor='green' className='w-full h-full'>
            <TestimonialCard
              className='bg-transparent border-none shadow-none max-w-none'
              author={{
                name: 'João Santos',
                handle: '@joaosantos',
                avatar:
                  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
              }}
              text='A sincronização automática entre todas as ferramentas tornou nosso desenvolvimento muito mais eficiente e organizado.'
            />
          </GlassCard>
        </div>

        <div className='mt-12'>
          <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8 max-w-4xl mx-auto'>
            {logos.map(logo => (
              <div
                key={logo.alt}
                className='flex items-center justify-center text-sm text-gray-400'
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  className='h-16 w-auto object-contain'
                  width={240}
                  height={120}
                  quality={95}
                  loading='lazy'
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
