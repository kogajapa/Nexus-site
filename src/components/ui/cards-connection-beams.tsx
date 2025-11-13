'use client'

import React, { useRef } from 'react'
import { AnimatedBeam } from '@/components/ui/animated-beam'

interface CardsConnectionBeamsProps {
  className?: string
}

export function CardsConnectionBeams({ className }: CardsConnectionBeamsProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const point1Ref = useRef<HTMLDivElement>(null)
  const point2Ref = useRef<HTMLDivElement>(null)
  const point3Ref = useRef<HTMLDivElement>(null)

  return (
    <div className={`relative w-full h-32 ${className}`}>
      <div ref={containerRef} className='relative w-full h-full'>
        {/* Pontos de conexão invisíveis */}
        <div
          ref={point1Ref}
          className='absolute w-4 h-4 rounded-full bg-blue-500/30 left-1/6 top-1/2 transform -translate-x-1/2 -translate-y-1/2'
        />
        <div
          ref={point2Ref}
          className='absolute w-4 h-4 rounded-full bg-green-500/30 left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2'
        />
        <div
          ref={point3Ref}
          className='absolute w-4 h-4 rounded-full bg-purple-500/30 left-5/6 top-1/2 transform -translate-x-1/2 -translate-y-1/2'
        />

        {/* Beams conectando os pontos */}
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={point1Ref}
          toRef={point2Ref}
          curvature={-50}
          gradientStartColor='#3b82f6'
          gradientStopColor='#06b6d4'
          delay={0}
          duration={4}
          pathWidth={3}
          pathOpacity={0.3}
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={point2Ref}
          toRef={point3Ref}
          curvature={-50}
          gradientStartColor='#10b981'
          gradientStopColor='#8b5cf6'
          delay={1.5}
          duration={4}
          pathWidth={3}
          pathOpacity={0.3}
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={point3Ref}
          toRef={point1Ref}
          curvature={50}
          reverse={true}
          gradientStartColor='#8b5cf6'
          gradientStopColor='#3b82f6'
          delay={3}
          duration={4}
          pathWidth={3}
          pathOpacity={0.3}
        />
      </div>
    </div>
  )
}
