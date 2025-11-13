'use client'
import React from 'react'

interface AnimatedSectionHeaderProps {
  badge?: string
  title: string
  description: string
  showLine?: boolean
  className?: string
}

export function AnimatedSectionHeader({
  badge,
  title,
  description,
  showLine = true,
  className = '',
}: AnimatedSectionHeaderProps) {
  return (
    <div className={`text-center mb-32 ${className}`}>
      {badge && (
        <div className='flex items-center justify-center mb-8'>
          <div className='px-4 py-2 bg-white/5 border border-white/10 rounded-full'>
            <span className='text-xs text-white uppercase tracking-wider'>
              {badge}
            </span>
          </div>
        </div>
      )}

      <div className='relative'>
        <h2 className='text-3xl md:text-4xl lg:text-5xl font-light text-white mb-6'>
          {title}
        </h2>
        {showLine && (
          <div
            className='absolute left-1/2 transform -translate-x-1/2 h-px w-48 bg-gradient-to-r from-transparent via-slate-300 to-transparent'
            style={{ bottom: '-12px' }}
          />
        )}
      </div>

      <p className='text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed'>
        {description}
      </p>
    </div>
  )
}
