'use client'
import React, { useState, useEffect, useRef } from 'react'
import { useMobileOptimization } from '@/hooks/use-mobile-optimization'

interface LazySectionProps {
  children: React.ReactNode
  fallback?: React.ReactNode
  threshold?: number
  rootMargin?: string
}

export function LazySection({
  children,
  fallback = <div className='h-96 bg-gray-900/20 animate-pulse rounded-lg' />,
  threshold = 0.1,
  rootMargin = '100px',
}: LazySectionProps) {
  const [shouldLoad, setShouldLoad] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const { isMobile } = useMobileOptimization()

  useEffect(() => {
    // Em desktop, carregar imediatamente
    if (!isMobile) {
      setShouldLoad(true)
      return
    }

    // Em mobile, usar Intersection Observer
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Delay adicional para mobile para melhor performance
          setTimeout(() => setShouldLoad(true), 100)
        }
      },
      {
        threshold,
        rootMargin,
      }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [isMobile, threshold, rootMargin])

  return (
    <div ref={ref} className='lazy-section'>
      {shouldLoad ? children : fallback}
    </div>
  )
}
