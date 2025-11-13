'use client'
import React from 'react'
import { useMobileOptimization } from '@/hooks/use-mobile-optimization'
import { cn } from '@/lib/utils'

interface ResponsiveSectionProps {
  children: React.ReactNode
  className?: string
  mobileClassName?: string
  desktopClassName?: string
  removePadding?: boolean
  removeMargin?: boolean
  disableEffects?: boolean
}

export function ResponsiveSection({
  children,
  className = '',
  mobileClassName = '',
  desktopClassName = '',
  removePadding = false,
  removeMargin = false,
  disableEffects = true,
}: ResponsiveSectionProps) {
  const { isMobile } = useMobileOptimization()

  const baseClasses = cn(
    className,
    {
      // Mobile optimizations
      'px-4 py-8': isMobile && !removePadding,
      'mx-0': isMobile && removeMargin,
      'overflow-visible': isMobile,
      'touch-pan-y': isMobile,

      // Desktop classes
      'px-6 py-12': !isMobile && !removePadding,
    },
    isMobile ? mobileClassName : desktopClassName
  )

  return (
    <section
      className={baseClasses}
      style={{
        touchAction: isMobile ? 'pan-y' : 'auto',
        pointerEvents: 'auto',
        ...(isMobile &&
          disableEffects && {
            filter: 'none',
            backdropFilter: 'none',
            boxShadow: 'none',
          }),
      }}
    >
      {children}
    </section>
  )
}
