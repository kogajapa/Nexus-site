'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'
import { motion } from 'framer-motion'

import { ShinyButton } from '@/components/ui/buttons/shiny-button'
import { cn } from '@/lib/utils'

const menuItems = [
  { name: 'Recursos', href: '#link' },
  { name: 'Soluções', href: '#link' },
  { name: 'Preços', href: '#link' },
  { name: 'Sobre', href: '#link' },
]

export function HeroHeader() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)
  const [hasScrolled, setHasScrolled] = React.useState(false)

  React.useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className='relative'>
      <nav
        data-state={isMenuOpen && 'active'}
        className='fixed z-50 w-full px-2 group'
      >
        <div
          className={cn(
            'mx-auto mt-2 max-w-6xl px-6 transition-all duration-300 lg:px-12',
            hasScrolled &&
              'bg-black/50 max-w-4xl rounded-2xl border border-gray-700 backdrop-blur-lg lg:px-5'
          )}
        >
          <div className='relative flex flex-wrap items-center justify-between gap-6 py-3 lg:gap-0 lg:py-4'>
            <div className='flex w-full justify-between lg:w-auto'>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 4.2, duration: 0.6, ease: 'easeOut' }}
              >
                <Link
                  href='/'
                  aria-label='home'
                  className='flex items-center space-x-2'
                >
                  <Logo />
                </Link>
              </motion.div>

              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label={isMenuOpen ? 'Close Menu' : 'Open Menu'}
                className='relative z-20 -m-2.5 -mr-4 block cursor-pointer p-2.5 lg:hidden text-white'
              >
                <Menu className='in-data-[state=active]:rotate-180 group-data-[state=active]:scale-0 group-data-[state=active]:opacity-0 m-auto size-6 duration-200' />
                <X className='group-data-[state=active]:rotate-0 group-data-[state=active]:scale-100 group-data-[state=active]:opacity-100 absolute inset-0 m-auto size-6 -rotate-180 scale-0 opacity-0 duration-200' />
              </button>
            </div>

            <div className='absolute inset-0 m-auto hidden size-fit lg:block'>
              <motion.ul
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 4.4, duration: 0.8, ease: 'easeOut' }}
                className='flex gap-8 text-sm'
              >
                {menuItems.map((item, index) => {
                  // Calcular a distância do centro (itens do meio aparecem primeiro)
                  const totalItems = menuItems.length
                  const centerIndex = (totalItems - 1) / 2
                  const distanceFromCenter = Math.abs(index - centerIndex)

                  return (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{
                        delay: 4.6 + distanceFromCenter * 0.15,
                        duration: 0.6,
                        ease: 'easeOut',
                      }}
                    >
                      <Link
                        href={item.href}
                        className='text-gray-300 hover:text-white block duration-150'
                      >
                        <span>{item.name}</span>
                      </Link>
                    </motion.li>
                  )
                })}
              </motion.ul>
            </div>

            <div className='bg-gray-900 group-data-[state=active]:block lg:group-data-[state=active]:flex mb-6 hidden w-full flex-wrap items-center justify-end space-y-8 rounded-3xl border border-gray-700 p-6 shadow-2xl md:flex-nowrap lg:m-0 lg:flex lg:w-fit lg:gap-6 lg:space-y-0 lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none'>
              <div className='lg:hidden'>
                <ul className='space-y-6 text-base'>
                  {menuItems.map((item, index) => (
                    <li key={index}>
                      <Link
                        href={item.href}
                        className='text-gray-300 hover:text-white block duration-150'
                      >
                        <span>{item.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 5.0, duration: 0.6, ease: 'easeOut' }}
                className='flex w-full flex-col space-y-3 sm:flex-row sm:gap-3 sm:space-y-0 md:w-fit'
              >
                <ShinyButton
                  className={cn(
                    hasScrolled && 'lg:hidden',
                    'text-white dark:text-white'
                  )}
                  onClick={() => (window.location.href = '#')}
                >
                  Solicitar Demonstração
                </ShinyButton>
                <ShinyButton
                  className={cn(
                    hasScrolled ? 'lg:inline-flex' : 'hidden',
                    'text-white dark:text-white'
                  )}
                  onClick={() => (window.location.href = '#')}
                >
                  Solicitar Demonstração
                </ShinyButton>
              </motion.div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}

const Logo = ({ className }: { className?: string }) => {
  return (
    <Image
      src='/images/logos/logo-icon.png'
      alt='Logo'
      className={cn('h-6 w-auto md:h-7', className)}
      width={160}
      height={32}
      quality={95}
      priority
      style={{ objectFit: 'contain' }}
    />
  )
}
