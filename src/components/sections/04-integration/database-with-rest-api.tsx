'use client'

import React from 'react'
import Image from 'next/image'
import { Folder, HeartHandshakeIcon, SparklesIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface DatabaseWithRestApiProps {
  className?: string
  badgeTexts?: {
    first: string
    second: string
    third: string
    fourth: string
  }
  buttonTexts?: {
    first: string
    second: string
  }
  title?: string
  lightColor?: string
}

const DatabaseWithRestApi = ({
  className,
  badgeTexts,
  buttonTexts,
  title,
  lightColor,
}: DatabaseWithRestApiProps) => {
  return (
    <div
      className={cn(
        'relative flex h-[350px] w-full max-w-[500px] flex-col items-center',
        className
      )}
      style={{
        filter:
          'drop-shadow(0 0 20px rgba(255, 255, 255, 0.1)) drop-shadow(0 0 40px rgba(59, 130, 246, 0.15))',
      }}
    >
      {/* SVG Paths  */}
      <svg
        className='h-full sm:w-full text-muted'
        width='100%'
        height='100%'
        viewBox='0 0 200 100'
      >
        <defs>
          <filter id='glow' x='-20%' y='-20%' width='140%' height='140%'>
            <feGaussianBlur stdDeviation='3' result='coloredBlur' />
            <feMerge>
              <feMergeNode in='coloredBlur' />
              <feMergeNode in='SourceGraphic' />
            </feMerge>
          </filter>
        </defs>
        <g
          stroke='#6b7280'
          fill='none'
          strokeWidth='0.2'
          strokeDasharray='100 100'
          pathLength='100'
        >
          <path d='M 31 10 v 15 q 0 5 5 5 h 59 q 5 0 5 5 v 10' />
          <path d='M 77 10 v 10 q 0 5 5 5 h 13 q 5 0 5 5 v 10' />
          <path d='M 124 10 v 10 q 0 5 -5 5 h -14 q -5 0 -5 5 v 10' />
          <path d='M 170 10 v 15 q 0 5 -5 5 h -60 q -5 0 -5 5 v 10' />
          {/* Animation For Path Starting */}
          <animate
            attributeName='stroke-dashoffset'
            from='100'
            to='0'
            dur='1s'
            fill='freeze'
            calcMode='spline'
            keySplines='0.25,0.1,0.5,1'
            keyTimes='0; 1'
          />
        </g>
        {/* Blue Lights */}
        <g mask='url(#db-mask-1)'>
          <circle
            className='database db-light-1'
            cx='0'
            cy='0'
            r='12'
            fill='url(#db-blue-grad)'
          />
        </g>
        <g mask='url(#db-mask-2)'>
          <circle
            className='database db-light-2'
            cx='0'
            cy='0'
            r='12'
            fill='url(#db-blue-grad)'
          />
        </g>
        <g mask='url(#db-mask-3)'>
          <circle
            className='database db-light-3'
            cx='0'
            cy='0'
            r='12'
            fill='url(#db-blue-grad)'
          />
        </g>
        <g mask='url(#db-mask-4)'>
          <circle
            className='database db-light-4'
            cx='0'
            cy='0'
            r='12'
            fill='url(#db-blue-grad)'
          />
        </g>
        {/* Buttons */}
        <g stroke='#6b7280' fill='none' strokeWidth='0.2'>
          {/* First Button */}
          <g filter='url(#glow)'>
            <rect
              fill='black'
              stroke='rgba(255, 255, 255, 0.2)'
              strokeWidth='0.5'
              x='8'
              y='5'
              width='38'
              height='10'
              rx='5'
              style={{ backdropFilter: 'blur(10px)' }}
            ></rect>
            <DatabaseIcon x='11' y='7.5'></DatabaseIcon>
            <text
              x='27'
              y='12'
              fill='white'
              stroke='none'
              fontSize='3.5'
              fontWeight='500'
              textAnchor='middle'
            >
              {badgeTexts?.first || 'GET'}
            </text>
          </g>
          {/* Second Button */}
          <g filter='url(#glow)'>
            <rect
              fill='black'
              stroke='rgba(255, 255, 255, 0.2)'
              strokeWidth='0.5'
              x='50'
              y='5'
              width='40'
              height='10'
              rx='5'
              style={{ backdropFilter: 'blur(10px)' }}
            ></rect>
            <DatabaseIcon x='53' y='7.5'></DatabaseIcon>
            <text
              x='70'
              y='12'
              fill='white'
              stroke='none'
              fontSize='3.5'
              fontWeight='500'
              textAnchor='middle'
            >
              {badgeTexts?.second || 'POST'}
            </text>
          </g>
          {/* Third Button */}
          <g filter='url(#glow)'>
            <rect
              fill='black'
              stroke='rgba(255, 255, 255, 0.2)'
              strokeWidth='0.5'
              x='94'
              y='5'
              width='40'
              height='10'
              rx='5'
              style={{ backdropFilter: 'blur(10px)' }}
            ></rect>
            <DatabaseIcon x='97' y='7.5'></DatabaseIcon>
            <text
              x='114'
              y='12'
              fill='white'
              stroke='none'
              fontSize='3.5'
              fontWeight='500'
              textAnchor='middle'
            >
              {badgeTexts?.third || 'PUT'}
            </text>
          </g>
          {/* Fourth Button */}
          <g filter='url(#glow)'>
            <rect
              fill='black'
              stroke='rgba(255, 255, 255, 0.2)'
              strokeWidth='0.5'
              x='138'
              y='5'
              width='40'
              height='10'
              rx='5'
              style={{ backdropFilter: 'blur(10px)' }}
            ></rect>
            <DatabaseIcon x='141' y='7.5'></DatabaseIcon>
            <text
              x='158'
              y='12'
              fill='white'
              stroke='none'
              fontSize='3.5'
              fontWeight='500'
              textAnchor='middle'
            >
              {badgeTexts?.fourth || 'DELETE'}
            </text>
          </g>
        </g>
        <defs>
          {/* 1 -  user list */}
          <mask id='db-mask-1'>
            <path
              d='M 31 10 v 15 q 0 5 5 5 h 59 q 5 0 5 5 v 10'
              strokeWidth='0.3'
              stroke='white'
            />
          </mask>
          {/* 2 - task list */}
          <mask id='db-mask-2'>
            <path
              d='M 77 10 v 10 q 0 5 5 5 h 13 q 5 0 5 5 v 10'
              strokeWidth='0.3'
              stroke='white'
            />
          </mask>
          {/* 3 - backlogs */}
          <mask id='db-mask-3'>
            <path
              d='M 124 10 v 10 q 0 5 -5 5 h -14 q -5 0 -5 5 v 10'
              strokeWidth='0.3'
              stroke='white'
            />
          </mask>
          {/* 4 - misc */}
          <mask id='db-mask-4'>
            <path
              d='M 170 10 v 15 q 0 5 -5 5 h -60 q -5 0 -5 5 v 10'
              strokeWidth='0.3'
              stroke='white'
            />
          </mask>
          {/* Blue Grad */}
          <radialGradient id='db-blue-grad' fx='1'>
            <stop offset='0%' stopColor={lightColor || '#00A6F5'} />
            <stop offset='100%' stopColor='transparent' />
          </radialGradient>
        </defs>
      </svg>
      {/* Main Box */}
      <div className='absolute bottom-10 flex w-full flex-col items-center'>
        {/* bottom shadow */}
        <div className='absolute -bottom-4 h-[100px] w-[62%] rounded-lg bg-accent/30' />
        {/* box title */}
        <div className='absolute -top-3 z-20 flex items-center justify-center rounded-lg border bg-black/20 backdrop-blur-md px-2 py-1 sm:-top-4 sm:py-1.5'>
          <SparklesIcon className='size-3' />
          <span className='ml-2 text-[10px]'>
            {title ? title : 'Data exchange using a customized REST API'}
          </span>
        </div>
        {/* box outter circle */}
        <div className='absolute -bottom-8 z-30 grid h-[60px] w-[60px] place-items-center rounded-full border-t bg-black/20 backdrop-blur-md'>
          <Image
            src='/images/logos/logo-white.png'
            alt='Lumiti Logo'
            className='w-8 h-8 object-contain filter brightness-100'
            width={32}
            height={32}
          />
        </div>
        {/* box content */}
        <div className='relative z-10 flex h-[150px] w-full items-center justify-center overflow-hidden rounded-lg border bg-black/20 backdrop-blur-md shadow-md'>
          {/* Badges */}
          <div className='absolute bottom-8 left-12 z-10 h-7 rounded-full bg-black/20 backdrop-blur-md px-3 text-xs border flex items-center gap-2 '>
            <HeartHandshakeIcon className='size-4' />
            <span>{buttonTexts?.first || 'LegionDev'}</span>
          </div>
          <div className='absolute right-16 z-10 hidden h-7 rounded-full bg-black/20 backdrop-blur-md px-3 text-xs sm:flex border items-center gap-2'>
            <Folder className='size-4' />
            <span>{buttonTexts?.second || 'v2_updates'}</span>
          </div>
          {/* Circles */}
          <div className='absolute -bottom-14 h-[100px] w-[100px] rounded-full border-t bg-accent/5' />
          <div className='absolute -bottom-20 h-[145px] w-[145px] rounded-full border-t bg-accent/5' />
          <div className='absolute -bottom-[100px] h-[190px] w-[190px] rounded-full border-t bg-accent/5' />
          <div className='absolute -bottom-[120px] h-[235px] w-[235px] rounded-full border-t bg-accent/5' />
        </div>
      </div>
    </div>
  )
}

export default DatabaseWithRestApi

const DatabaseIcon = ({ x = '0', y = '0' }: { x: string; y: string }) => {
  return (
    <svg
      x={x}
      y={y}
      xmlns='http://www.w3.org/2000/svg'
      width='5'
      height='5'
      viewBox='0 0 24 24'
      fill='none'
      stroke='white'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    >
      <ellipse cx='12' cy='5' rx='9' ry='3' />
      <path d='M3 5V19A9 3 0 0 0 21 19V5' />
      <path d='M3 12A9 3 0 0 0 21 12' />
    </svg>
  )
}
