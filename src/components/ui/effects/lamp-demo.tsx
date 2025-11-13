'use client'
import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export function LampDemo() {
  return (
    <LampContainer>
      <motion.div
        initial={{ opacity: 0.5, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.3,
          duration: 0.8,
          ease: 'easeInOut',
        }}
        className='mt-4 text-center max-w-4xl mx-auto'
      >
        {/* Badge superior */}
        <div className='flex items-center justify-center mb-8'>
          <div className='flex items-center gap-2 text-xs text-white uppercase tracking-wider'>
            ANALISAMOS SEUS DADOS
          </div>
        </div>

        {/* Citação principal com efeito de fade-in por palavra */}
        <blockquote className='text-gray-300 text-lg md:text-xl lg:text-2xl leading-relaxed font-light mb-8'>
          &quot;
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6, ease: 'easeOut' }}
          >
            Descobrimos{' '}
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6, ease: 'easeOut' }}
          >
            o{' '}
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6, ease: 'easeOut' }}
          >
            que{' '}
          </motion.span>
          <motion.em
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6, ease: 'easeOut' }}
            className='italic text-white'
          >
            automatizar
          </motion.em>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.6, ease: 'easeOut' }}
          >
            ,{' '}
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1.0, duration: 0.6, ease: 'easeOut' }}
          >
            quem{' '}
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.6, ease: 'easeOut' }}
          >
            são{' '}
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6, ease: 'easeOut' }}
          >
            seus{' '}
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1.3, duration: 0.6, ease: 'easeOut' }}
          >
            usuários{' '}
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.6, ease: 'easeOut' }}
          >
            e{' '}
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.6, ease: 'easeOut' }}
          >
            como{' '}
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 0.6, ease: 'easeOut' }}
          >
            a{' '}
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1.7, duration: 0.6, ease: 'easeOut' }}
          >
            IA{' '}
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 0.6, ease: 'easeOut' }}
          >
            pode{' '}
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1.9, duration: 0.6, ease: 'easeOut' }}
          >
            otimizar{' '}
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 2.0, duration: 0.6, ease: 'easeOut' }}
          >
            seu{' '}
          </motion.span>
          <motion.em
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 2.1, duration: 0.6, ease: 'easeOut' }}
            className='italic text-white'
          >
            fluxo de trabalho
          </motion.em>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 2.2, duration: 0.6, ease: 'easeOut' }}
          >
            .{' '}
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 2.3, duration: 0.6, ease: 'easeOut' }}
          >
            A{' '}
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 2.4, duration: 0.6, ease: 'easeOut' }}
          >
            melhor{' '}
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 2.5, duration: 0.6, ease: 'easeOut' }}
          >
            parte{' '}
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 2.6, duration: 0.6, ease: 'easeOut' }}
          >
            é{' '}
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 2.7, duration: 0.6, ease: 'easeOut' }}
          >
            que{' '}
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 2.8, duration: 0.6, ease: 'easeOut' }}
          >
            também{' '}
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 2.9, duration: 0.6, ease: 'easeOut' }}
          >
            construímos{' '}
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 3.0, duration: 0.6, ease: 'easeOut' }}
          >
            e{' '}
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 3.1, duration: 0.6, ease: 'easeOut' }}
          >
            lançamos{' '}
          </motion.span>
          <motion.em
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 3.2, duration: 0.6, ease: 'easeOut' }}
            className='italic text-white'
          >
            soluções reais
          </motion.em>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 3.3, duration: 0.6, ease: 'easeOut' }}
          >
            .&quot;
          </motion.span>
        </blockquote>

        {/* Autor com fade-in após a citação */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 3.8, duration: 0.8, ease: 'easeOut' }}
          className='flex items-center justify-center gap-3'
        >
          <div className='w-10 h-10 rounded-full overflow-hidden bg-gray-600'>
            <Image
              src='/assets/CE.png'
              alt='Carlos Eduardo'
              className='w-full h-full object-cover'
              width={40}
              height={40}
            />
          </div>
          <div className='text-left'>
            <div className='text-white text-sm font-medium'>Carlos Eduardo</div>
            <div className='text-gray-400 text-xs'>
              Co-founder & AI Strategy Lead
            </div>
          </div>
        </motion.div>
      </motion.div>
    </LampContainer>
  )
}

export const LampContainer = ({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) => {
  return (
    <div
      className={cn(
        'relative flex h-[40vh] flex-col items-center justify-center overflow-hidden bg-black w-full rounded-md z-0 pb-0',
        className
      )}
      style={{
        border: 'none !important',
        borderWidth: '0 !important',
        outline: 'none !important',
      }}
    >
      {/* GridBeam effect para toda a seção */}
      <div className='absolute inset-0 pointer-events-none opacity-100 z-1 overflow-hidden'>
        <CustomGridBeam variant={0}>
          <div />
        </CustomGridBeam>
      </div>
      <div className='relative flex w-full flex-1 scale-y-125 items-center justify-center isolate z-5 translate-y-20'>
        <motion.div
          initial={{ opacity: 0.2, width: '15rem' }}
          whileInView={{ opacity: 0.3, width: '30rem' }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: 'easeInOut',
          }}
          style={{
            backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))`,
          }}
          className='absolute inset-auto right-1/2 h-56 overflow-visible w-[30rem] bg-gradient-conic from-cyan-500 via-transparent to-transparent text-white [--conic-position:from_70deg_at_center_top]'
        >
          <div className='absolute  w-[100%] left-0 bg-black h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]' />
        </motion.div>
        <motion.div
          initial={{ opacity: 0.2, width: '15rem' }}
          whileInView={{ opacity: 0.3, width: '30rem' }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: 'easeInOut',
          }}
          style={{
            backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))`,
          }}
          className='absolute inset-auto left-1/2 h-56 w-[30rem] bg-gradient-conic from-transparent via-transparent to-cyan-500 text-white [--conic-position:from_290deg_at_center_top]'
        >
          <div className='absolute  w-[100%] right-0 bg-black h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]' />
        </motion.div>
        <div className='absolute top-1/2 h-48 w-full translate-y-12 scale-x-150 bg-black blur-2xl'></div>
        <div className='absolute top-1/2 z-50 h-48 w-full bg-transparent opacity-5 backdrop-blur-md'></div>
        <div className='absolute inset-auto z-50 h-48 w-[40rem] -translate-y-1/2 rounded-full bg-cyan-500 opacity-[0.015] blur-3xl'></div>
        <motion.div
          initial={{ width: '8rem' }}
          whileInView={{ width: '16rem' }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: 'easeInOut',
          }}
          className='absolute inset-auto z-30 h-48 w-80 -translate-y-[6rem] rounded-full bg-cyan-400 opacity-[0.01] blur-2xl'
        ></motion.div>
        <motion.div
          initial={{ width: '15rem' }}
          whileInView={{ width: '30rem' }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: 'easeInOut',
          }}
          className='absolute inset-auto z-50 h-0.5 w-[30rem] -translate-y-[7rem] bg-cyan-400 '
        ></motion.div>

        <div className='absolute inset-auto z-40 h-44 w-full -translate-y-[12.5rem] bg-black '></div>
      </div>

      <div className='relative z-20 flex -translate-y-20 flex-col items-center px-5 pb-0'>
        {children}
      </div>
    </div>
  )
}

// CustomGridBeam com variações dos beams
const CustomGridBeam: React.FC<{
  children: React.ReactNode
  variant: number
}> = ({ children, variant }) => {
  const beamVariants = [
    // Variação 0 - Canto superior esquerdo
    {
      position: 'top-0 left-0 ml-4 mt-4',
      colors: ['#18CCFC', '#6344F5', '#AE48FF'],
      delay: 1.5,
    },
    // Variação 1 - Canto superior direito
    {
      position: 'top-0 right-0 mr-4 mt-4',
      colors: ['#AE48FF', '#6344F5', '#18CCFC'],
      delay: 2.2,
    },
    // Variação 2 - Centro esquerda
    {
      position: 'left-0 top-1/2 ml-4 -translate-y-1/2',
      colors: ['#6344F5', '#18CCFC', '#AE48FF'],
      delay: 1.8,
    },
    // Variação 3 - Canto inferior direito
    {
      position: 'bottom-0 right-0 mr-4 mb-4',
      colors: ['#18CCFC', '#AE48FF', '#6344F5'],
      delay: 2.5,
    },
    // Variação 4 - Centro superior
    {
      position: 'top-0 left-1/2 -translate-x-1/2 mt-4',
      colors: ['#AE48FF', '#18CCFC', '#6344F5'],
      delay: 2.0,
    },
  ]

  const currentVariant = beamVariants[variant % beamVariants.length]

  return (
    <div className='absolute inset-0 w-full h-full'>
      <motion.div
        className='absolute inset-0 w-full h-full'
        initial={{
          opacity: 0,
        }}
        whileInView={{
          opacity: 0.6,
        }}
        transition={{
          duration: 5.0,
          ease: 'easeInOut',
          delay: 3.5,
        }}
        viewport={{ once: true, amount: 0.2 }}
        style={{
          backgroundImage: `
            linear-gradient(to bottom, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.9) 25%, rgba(0, 0, 0, 0.5) 45%, rgba(0, 0, 0, 0) 65%, rgba(0, 0, 0, 0.3) 80%, rgba(0, 0, 0, 0.8) 90%, rgba(0, 0, 0, 1) 100%),
            linear-gradient(rgba(255, 255, 255, 0.35) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.35) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 20px 20px, 20px 20px',
        }}
      />

      {/* Múltiplos Beams animados */}
      {/* Beam 1 - Principal */}
      <motion.svg
        width='120'
        height='48'
        viewBox='0 0 120 48'
        fill='none'
        xmlns='http://www.w3.org/2000/svg'
        className={cn(
          'absolute pointer-events-none transform scale-50',
          currentVariant.position
        )}
        initial={{ opacity: 0, scale: 0.3 }}
        animate={{ opacity: 1, scale: 0.5 }}
        transition={{
          duration: 0.8,
          delay: currentVariant.delay,
          ease: [0.25, 0.46, 0.45, 0.94],
        }}
      >
        <path
          d='M24 .5h24M0 .5h24m24 24h24m-1 0h24m-1 24h24M48.5 24V0m48 48V24'
          stroke={`url(#grad-${variant}-1)`}
          strokeWidth={1.5}
        />
        <defs>
          <motion.linearGradient
            id={`grad-${variant}-1`}
            initial={{
              x1: '20%',
              x2: '30%',
              y1: '120%',
              y2: '140%',
            }}
            animate={{
              x1: ['20%', '70%', '20%'],
              x2: ['30%', '80%', '30%'],
              y1: ['120%', '-20%', '120%'],
              y2: ['140%', '0%', '140%'],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'linear',
              delay: currentVariant.delay + 0.8,
            }}
          >
            <stop stopColor={currentVariant.colors[0]} stopOpacity='0' />
            <stop stopColor={currentVariant.colors[0]} />
            <stop offset='0.5' stopColor={currentVariant.colors[1]} />
            <stop
              offset='1'
              stopColor={currentVariant.colors[2]}
              stopOpacity='0'
            />
          </motion.linearGradient>
        </defs>
      </motion.svg>

      {/* Beam 2 - Secundário */}
      <motion.svg
        width='100'
        height='40'
        viewBox='0 0 100 40'
        fill='none'
        xmlns='http://www.w3.org/2000/svg'
        className={cn(
          'absolute pointer-events-none transform scale-40',
          variant % 2 === 0
            ? 'bottom-0 right-0 mr-6 mb-6'
            : 'top-0 left-0 ml-6 mt-6'
        )}
        initial={{ opacity: 0, scale: 0.2 }}
        animate={{ opacity: 1, scale: 0.4 }}
        transition={{
          duration: 0.8,
          delay: currentVariant.delay + 1.5,
          ease: [0.25, 0.46, 0.45, 0.94],
        }}
      >
        <path
          d='M20 .5h20M0 .5h20m20 20h20m-1 0h20m-1 20h20M40.5 20V0m40 40V20'
          stroke={`url(#grad-${variant}-2)`}
          strokeWidth={1.2}
        />
        <defs>
          <motion.linearGradient
            id={`grad-${variant}-2`}
            initial={{
              x1: '80%',
              x2: '90%',
              y1: '-30%',
              y2: '-10%',
            }}
            animate={{
              x1: ['80%', '10%', '80%'],
              x2: ['90%', '20%', '90%'],
              y1: ['-30%', '130%', '-30%'],
              y2: ['-10%', '150%', '-10%'],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'linear',
              delay: currentVariant.delay + 2.3,
            }}
          >
            <stop stopColor={currentVariant.colors[2]} stopOpacity='0' />
            <stop stopColor={currentVariant.colors[2]} />
            <stop offset='0.5' stopColor={currentVariant.colors[0]} />
            <stop
              offset='1'
              stopColor={currentVariant.colors[1]}
              stopOpacity='0'
            />
          </motion.linearGradient>
        </defs>
      </motion.svg>

      {/* Beam 3 - Terceiro */}
      <motion.svg
        width='80'
        height='32'
        viewBox='0 0 80 32'
        fill='none'
        xmlns='http://www.w3.org/2000/svg'
        className={cn(
          'absolute pointer-events-none transform scale-35',
          variant % 2 === 0
            ? 'top-1/2 right-0 mr-2 -translate-y-1/2'
            : 'top-1/2 left-0 ml-2 -translate-y-1/2'
        )}
        initial={{ opacity: 0, scale: 0.1 }}
        animate={{ opacity: 1, scale: 0.35 }}
        transition={{
          duration: 0.8,
          delay: currentVariant.delay + 3,
          ease: [0.25, 0.46, 0.45, 0.94],
        }}
      >
        <path
          d='M16 .5h16M0 .5h16m16 16h16m-1 0h16m-1 16h16M32.5 16V0m32 32V16'
          stroke={`url(#grad-${variant}-3)`}
          strokeWidth={1}
        />
        <defs>
          <motion.linearGradient
            id={`grad-${variant}-3`}
            initial={{
              x1: '50%',
              x2: '60%',
              y1: '50%',
              y2: '70%',
            }}
            animate={{
              x1: ['50%', '10%', '90%', '50%'],
              x2: ['60%', '20%', '100%', '60%'],
              y1: ['50%', '-40%', '140%', '50%'],
              y2: ['70%', '-20%', '160%', '70%'],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: 'linear',
              delay: currentVariant.delay + 3.8,
            }}
          >
            <stop stopColor={currentVariant.colors[1]} stopOpacity='0' />
            <stop stopColor={currentVariant.colors[1]} />
            <stop offset='0.5' stopColor={currentVariant.colors[2]} />
            <stop
              offset='1'
              stopColor={currentVariant.colors[0]}
              stopOpacity='0'
            />
          </motion.linearGradient>
        </defs>
      </motion.svg>

      <div className='relative z-10 w-full h-full'>{children}</div>
    </div>
  )
}
