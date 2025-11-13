// GridBeam.tsx
'use client'
import React from 'react'
import { cn } from '@/lib/utils'

export const GridBeam: React.FC<{
  children: React.ReactNode
  className?: string
}> = ({ children, className }) => (
  <div className={cn('absolute inset-0 w-full h-full', className)}>
    <div
      className='absolute inset-0 w-full h-full'
      style={{
        backgroundImage: `
          linear-gradient(to bottom, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0.5) 20%, rgba(0, 0, 0, 0.1) 50%, rgba(0, 0, 0, 0.5) 80%, rgba(0, 0, 0, 0.95) 100%),
          linear-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255, 255, 255, 0.08) 1px, transparent 1px)
        `,
        backgroundSize: '100% 100%, 20px 20px, 20px 20px',
      }}
    />
    <div className='relative z-10 w-full h-full'>{children}</div>
  </div>
)
