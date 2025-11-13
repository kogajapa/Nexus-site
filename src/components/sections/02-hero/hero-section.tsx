'use client'

import React from 'react'

import { HeroHeader } from '@/components/ui/layout/hero-header'
import { HeroMain } from './hero-main'
import { LampSection } from '@/components/sections/14-lamp/lamp-section'
import { ResourcesSection } from '@/components/sections/03-resources/resources-section'
import { ThreeCardsSection } from '@/components/sections/05-three-cards/three-cards-section'
import { ProcessSection } from '@/components/sections/11-process/process-section'
import { IntegrationSection } from '@/components/sections/04-integration/integration-section'
import { ToolsIntegrationSection } from '@/components/sections/09-tools-integration/tools-integration-section'
import { FAQSection } from '@/components/sections/10-faq/faq-section'
import { VideoSection } from '@/components/sections/15-video/video-section'
import { ContactSection } from '@/components/sections/12-contact/contact-section'
import { Footer } from '@/components/sections/13-footer/footer'
import { LazySection } from '@/components/ui/lazy-section'

export function HeroSection() {
  return (
    <>
      <HeroHeader />

      <main className='overflow-hidden bg-black text-white'>
        <div
          aria-hidden
          className='z-[2] absolute inset-0 pointer-events-none isolate opacity-50 contain-strict hidden lg:block'
        >
          <div className='w-[35rem] h-[80rem] -translate-y-[350px] absolute left-0 top-0 -rotate-45 rounded-full bg-[radial-gradient(68.54%_68.72%_at_55.02%_31.46%,hsla(0,0%,15%,.08)_0,hsla(0,0%,45%,.02)_50%,hsla(0,0%,55%,0)_80%)]' />
          <div className='h-[80rem] absolute left-0 top-0 w-56 -rotate-45 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,hsla(0,0%,15%,.06)_0,hsla(0,0%,55%,.02)_80%,transparent_100%)] [translate:5%_-50%]' />
          <div className='h-[80rem] -translate-y-[350px] absolute left-0 top-0 w-56 -rotate-45 bg-[radial-gradient(50%_50%_at_50%_50%,hsla(0,0%,15%,.04)_0,hsla(0,0%,55%,.02)_80%,transparent_100%)]' />
        </div>

        <HeroMain />

        <LazySection>
          <LampSection />
        </LazySection>

        <LazySection>
          <ResourcesSection />
        </LazySection>

        <LazySection>
          <ThreeCardsSection />
        </LazySection>

        <LazySection>
          <ProcessSection />
        </LazySection>

        <LazySection>
          <IntegrationSection />
        </LazySection>

        <LazySection>
          <ToolsIntegrationSection />
        </LazySection>

        <LazySection>
          <VideoSection />
        </LazySection>

        <LazySection>
          <FAQSection />
        </LazySection>

        <ContactSection />

        <Footer />
      </main>
    </>
  )
}
