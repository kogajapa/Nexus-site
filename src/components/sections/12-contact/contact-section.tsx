'use client'

import React from 'react'

import { AnimatedSectionHeader } from '@/components/ui/layout/animated-section-header'
import { ContactForm } from './contact-form'
import { ContactBenefits } from './contact-benefits'

export function ContactSection() {
  return (
    <section className='bg-black py-6 md:py-12'>
      <div className='mx-auto max-w-7xl px-6'>
        <AnimatedSectionHeader
          badge='DESPERTAR'
          title='Transforme Sua Realidade Empresarial'
          description='Entre em contato e descubra como a Lumiti.AI pode catalisar a revolução da sua jornada de crescimento, elevando sua empresa a dimensões inimagináveis.'
          className='contact-section-header'
        />

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-16 items-start'>
          <ContactBenefits />
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
