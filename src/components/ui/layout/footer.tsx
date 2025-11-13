'use client'

import React from 'react'
import Image from 'next/image'
import type { ReactNode } from 'react'
import {
  FacebookIcon,
  FrameIcon,
  InstagramIcon,
  LinkedinIcon,
  YoutubeIcon,
} from 'lucide-react'

import { cn } from '@/lib/utils'

interface FooterLink {
  title: string
  href: string
  icon?: React.ComponentType<{ className?: string }>
}

interface FooterSection {
  label: string
  links: FooterLink[]
}

const footerLinks: FooterSection[] = [
  {
    label: 'Product',
    links: [
      { title: 'Features', href: '#features' },
      { title: 'Pricing', href: '#pricing' },
      { title: 'Testimonials', href: '#testimonials' },
      { title: 'Integration', href: '/' },
    ],
  },
  {
    label: 'Empresa',
    links: [
      { title: 'Sobre Nós', href: '/about' },
      { title: 'Política de Privacidade', href: '/privacy' },
      { title: 'Termos de Serviço', href: '/terms' },
    ],
  },
  {
    label: 'Recursos',
    links: [
      { title: 'Blog', href: '/blog' },
      { title: 'Atualizações', href: '/changelog' },
      { title: 'Marca', href: '/brand' },
      { title: 'Ajuda', href: '/help' },
    ],
  },
  {
    label: 'Social Links',
    links: [
      { title: 'Facebook', href: '#', icon: FacebookIcon },
      { title: 'Instagram', href: '#', icon: InstagramIcon },
      { title: 'Youtube', href: '#', icon: YoutubeIcon },
      { title: 'LinkedIn', href: '#', icon: LinkedinIcon },
    ],
  },
]

interface FooterProps {
  variant?: 'default' | 'rounded'
  className?: string
}

export function Footer({ variant = 'default', className }: FooterProps) {
  const isRounded = variant === 'rounded'

  return (
    <footer
      className={cn(
        'relative w-full text-white px-6 py-12 lg:py-16',
        isRounded
          ? 'max-w-6xl mx-auto flex flex-col items-center justify-center rounded-t-4xl md:rounded-t-6xl border-t bg-[radial-gradient(35%_128px_at_50%_0%,theme(backgroundColor.white/8%),transparent)]'
          : 'bg-black border-t border-gray-800',
        className
      )}
    >
      <div
        className={cn(
          'w-full flex flex-col items-center justify-center',
          isRounded ? '' : 'max-w-6xl mx-auto'
        )}
      >
        <div className='bg-white/10 absolute top-0 right-1/2 left-1/2 h-px w-1/3 -translate-x-1/2 -translate-y-1/2 rounded-full blur' />

        <div className='grid w-full gap-8 xl:grid-cols-3 xl:gap-8'>
          <AnimatedContainer className='space-y-4'>
            {isRounded ? (
              <div className='flex items-center space-x-2'>
                <Image
                  src='/images/logos/logo-icon.png'
                  alt='Logo'
                  className='h-7 w-auto'
                  width={200}
                  height={40}
                  quality={95}
                  style={{ objectFit: 'contain' }}
                />
              </div>
            ) : (
              <>
                <FrameIcon className='size-8 text-slate-300' />
                <p className='text-slate-400 mt-8 text-sm md:mt-0'>
                  {new Date().getFullYear()} Asme. All rights reserved.
                </p>
              </>
            )}
          </AnimatedContainer>

          <div className='mt-10 grid grid-cols-2 gap-8 md:grid-cols-4 xl:col-span-2 xl:mt-0'>
            {footerLinks.map(section => (
              <AnimatedContainer key={section.label}>
                <div className='mb-10 md:mb-0'>
                  <h3
                    className={cn(
                      'font-medium mb-4',
                      isRounded
                        ? 'text-xs text-white font-semibold'
                        : 'text-sm text-slate-200'
                    )}
                  >
                    {section.label}
                  </h3>
                  <ul
                    className={cn(
                      'mt-4 space-y-2 text-sm',
                      isRounded ? '' : 'text-slate-400'
                    )}
                  >
                    {section.links.map(link => (
                      <li key={link.title}>
                        <a
                          href={link.href}
                          className={cn(
                            'hover:text-white inline-flex items-center transition-all duration-300',
                            isRounded ? 'text-gray-400' : ''
                          )}
                        >
                          {link.icon && <link.icon className='me-1 size-4' />}
                          {link.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedContainer>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

type ViewAnimationProps = {
  className?: string
  children: ReactNode
}

function AnimatedContainer({ className, children }: ViewAnimationProps) {
  return <div className={className}>{children}</div>
}
