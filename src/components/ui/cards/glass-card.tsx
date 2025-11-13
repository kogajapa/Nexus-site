'use client'

import React from 'react'

import { cn } from '@/lib/utils'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  glowColor?: 'blue' | 'purple' | 'green' | 'red' | 'orange' | 'cyan'
  spotlightPosition?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
  spotlightSize?: 'sm' | 'md' | 'lg'
}

export function GlassCard({
  children,
  className,
  glowColor = 'blue',
  spotlightPosition = 'top-left',
  spotlightSize = 'md',
}: GlassCardProps) {
  const spotlightPositions = {
    'top-left': 'top-2 left-2',
    'top-right': 'top-2 right-2',
    'bottom-left': 'bottom-2 left-2',
    'bottom-right': 'bottom-2 right-2',
  }

  const spotlightSizes = {
    sm: 'w-24 h-24',
    md: 'w-32 h-32',
    lg: 'w-40 h-40',
  }

  const glowColors = {
    blue: 'bg-blue-400/15',
    purple: 'bg-purple-400/15',
    green: 'bg-green-400/15',
    red: 'bg-red-400/15',
    orange: 'bg-orange-400/15',
    cyan: 'bg-cyan-400/15',
  }

  const borderColors = {
    blue: 'border-blue-500/20',
    purple: 'border-purple-500/20',
    green: 'border-green-500/20',
    red: 'border-red-500/20',
    orange: 'border-orange-500/20',
    cyan: 'border-cyan-500/20',
  }

  return (
    <div
      className={cn(
        'w-full h-auto relative rounded-2xl md:rounded-3xl border bg-black/40',
        borderColors[glowColor],
        className
      )}
    >
      <div
        className={cn(
          'absolute rounded-full blur-3xl pointer-events-none z-0',
          spotlightPositions[spotlightPosition],
          spotlightSizes[spotlightSize],
          glowColors[glowColor]
        )}
      ></div>

      <div className='relative p-3 md:p-4 lg:p-5 xl:p-6 z-10'>{children}</div>
    </div>
  )
}
