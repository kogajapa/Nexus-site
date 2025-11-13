'use client'

import React from 'react'

interface ResourceCardProps {
  title: string
  description: string
  mockup: React.ReactNode
  delay: number
}

export function ResourceCard({
  title,
  description,
  mockup,
}: ResourceCardProps) {
  return (
    <div className='w-full h-auto relative min-h-[480px] overflow-hidden rounded-2xl'>
      {/* Glass card that fills entire space */}
      <div
        className='absolute inset-0 flex flex-col rounded-2xl p-4 sm:p-6 transition-all duration-300 relative z-10 bg-white/5 border border-white/10'
      >
        {/* Top border gradient */}
        <div className='absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-300/20 to-blue-500/10 rounded-t-2xl'></div>

        {/* Mockup section */}
        <div className='mb-6 h-48 flex items-center justify-center'>
          <div className='rounded-lg p-4'>{mockup}</div>
        </div>

        {/* Content section */}
        <div className='flex-grow'>
          <h3 className='text-xl font-semibold text-white mb-3'>{title}</h3>
          <p className='text-gray-400 text-sm leading-relaxed'>
            {description}
          </p>
        </div>
      </div>
    </div>
  )
}
