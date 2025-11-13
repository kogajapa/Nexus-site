'use client'
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { CleanOrb } from '@/components/ui/effects/clean-orb'
import { RainbowButton } from '@/components/ui/buttons/rainbow-button'
import { ContainerScroll } from '@/components/ui/layout/container-scroll'

export function HeroMain() {
  return (
    <>
      <main className='overflow-hidden bg-black text-white'>
        <section className='relative'>
          <div className='relative pt-24 md:pt-36 pb-16 md:pb-24 z-10'>
            <div className='absolute top-[45%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none w-full flex justify-center items-center'>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.5, scale: 1 }}
                transition={{ delay: 0.1, duration: 1.0, ease: 'easeOut' }}
                className='w-[1000px] h-[1000px] pointer-events-auto relative transition-all duration-300'
              >
                <CleanOrb />
              </motion.div>
            </div>

            <div className='mx-auto max-w-7xl px-6 relative z-15 pointer-events-none'>
              <div className='flex flex-col justify-center items-center text-center pt-24 pb-10'>
                <h2 className='text-xs sm:text-sm font-mono font-light text-slate-300 uppercase tracking-[0.2em] opacity-80 mb-8'>
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2, duration: 0.6, ease: 'easeOut' }}
                    className='inline-block'
                  >
                    O&nbsp;
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.35, duration: 0.6, ease: 'easeOut' }}
                    className='inline-block'
                  >
                    despertar&nbsp;
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5, duration: 0.6, ease: 'easeOut' }}
                    className='inline-block'
                  >
                    começa.
                  </motion.span>
                </h2>

                <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extralight leading-tight tracking-tight text-slate-50 max-w-5xl mb-6'>
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.7, duration: 0.6, ease: 'easeOut' }}
                    className='inline-block'
                  >
                    Desperte
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.8, duration: 0.6, ease: 'easeOut' }}
                    className='inline-block'
                  >
                    &nbsp;sua
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.9, duration: 0.6, ease: 'easeOut' }}
                    className='inline-block'
                  >
                    &nbsp;jornada,
                  </motion.span>
                </h1>

                <p className='text-lg sm:text-xl md:text-2xl lg:text-3xl font-thin text-slate-300 leading-relaxed tracking-wide max-w-4xl relative'>
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2.1, duration: 0.6, ease: 'easeOut' }}
                    className='inline-block'
                  >
                    onde
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2.2, duration: 0.6, ease: 'easeOut' }}
                    className='inline-block'
                  >
                    &nbsp;consciência
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2.3, duration: 0.6, ease: 'easeOut' }}
                    className='inline-block'
                  >
                    &nbsp;e
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2.4, duration: 0.6, ease: 'easeOut' }}
                    className='inline-block'
                  >
                    &nbsp;tecnologia
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2.5, duration: 0.6, ease: 'easeOut' }}
                    className='inline-block'
                  >
                    &nbsp;transcendem
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2.6, duration: 0.6, ease: 'easeOut' }}
                    className='inline-block'
                  >
                    &nbsp;limites
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2.7, duration: 0.6, ease: 'easeOut' }}
                    className='inline-block'
                  >
                    &nbsp;para
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2.8, duration: 0.6, ease: 'easeOut' }}
                    className='inline-block'
                  >
                    &nbsp;manifestar
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2.9, duration: 0.6, ease: 'easeOut' }}
                    className='inline-block'
                  >
                    &nbsp;o
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 3.0, duration: 0.6, ease: 'easeOut' }}
                    className='inline-block'
                  >
                    &nbsp;extraordinário.
                  </motion.span>
                </p>

                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '30%' }}
                  transition={{ delay: 3.5, duration: 1.5, ease: 'easeOut' }}
                  className='relative mt-3 mx-auto h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent'
                />

                <motion.div
                  className='mt-16 pointer-events-auto'
                  initial={{ opacity: 0, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, filter: 'blur(0px)' }}
                  transition={{ delay: 6.2, duration: 0.8 }}
                >
                  <RainbowButton>
                    <Link href='#link' className='text-nowrap'>
                      Começar Agora
                    </Link>
                  </RainbowButton>
                </motion.div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 80, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{
                delay: 5.2,
                duration: 1.2,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className='-mt-8 relative z-30'
            >
              <ContainerScroll titleComponent={<></>}>
                <Image
                  className='w-full h-full object-cover rounded-xl'
                  src='https://tailark.com//_next/image?url=%2Fmail2.png&w=3840&q=75'
                  alt='app screen'
                  width={2700}
                  height={1440}
                  priority
                />
              </ContainerScroll>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  )
}
