'use client'

import React from 'react'

export function SplineBackground() {
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 1,
        opacity: 0.6,
      }}
    >
      {/* Background de galáxia otimizado com CSS */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: `
            radial-gradient(ellipse at 20% 30%, rgba(88, 28, 135, 0.3) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 60%, rgba(59, 130, 246, 0.2) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(139, 92, 246, 0.15) 0%, transparent 70%),
            radial-gradient(circle at 30% 70%, rgba(168, 85, 247, 0.2) 0%, transparent 40%),
            #000000
          `,
        }}
      />

      {/* Estrelas estáticas - Layer 1 */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: `
            radial-gradient(2px 2px at 20% 30%, white, transparent),
            radial-gradient(2px 2px at 60% 70%, white, transparent),
            radial-gradient(1px 1px at 50% 50%, white, transparent),
            radial-gradient(1px 1px at 80% 10%, white, transparent),
            radial-gradient(2px 2px at 90% 60%, white, transparent),
            radial-gradient(1px 1px at 33% 85%, white, transparent),
            radial-gradient(1px 1px at 75% 25%, white, transparent),
            radial-gradient(1.5px 1.5px at 15% 65%, white, transparent)
          `,
          backgroundSize: '200% 200%',
          backgroundPosition: '50% 50%',
          opacity: 0.4,
        }}
      />

      {/* Overlay escuro para fade nas bordas */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: `
            linear-gradient(to right, rgba(0, 0, 0, 0.8), transparent 30%, transparent 70%, rgba(0, 0, 0, 0.8)),
            linear-gradient(to bottom, transparent 30%, rgba(0, 0, 0, 0.9) 100%)
          `,
          pointerEvents: 'none',
          zIndex: 2,
        }}
      />
    </div>
  )
}
