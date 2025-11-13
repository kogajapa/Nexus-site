'use client'
import { useEffect } from 'react'
import { useMobileOptimization } from '@/hooks/use-mobile-optimization'

export function MobileTouchOptimizer() {
  const { isMobile } = useMobileOptimization()

  useEffect(() => {
    if (!isMobile) return

    // Otimizar touch events para mobile
    const optimizeTouchEvents = () => {
      // Remover todos os event listeners que podem interferir com scroll
      const elementsWithPointerEvents = document.querySelectorAll(
        '[style*="pointer-events"]'
      )
      elementsWithPointerEvents.forEach(el => {
        if (!el.matches('button, a, input, textarea, select')) {
          ;(el as HTMLElement).style.pointerEvents = 'none'
        }
      })

      // Garantir que elementos absolutos não interfiram
      const absoluteElements = document.querySelectorAll('.absolute')
      absoluteElements.forEach(el => {
        if (!el.matches('button, a, input, textarea, select')) {
          ;(el as HTMLElement).style.pointerEvents = 'none'
        }
      })

      // Remover efeitos blur que podem causar lag
      const blurElements = document.querySelectorAll('[class*="blur-"]')
      blurElements.forEach(el => {
        ;(el as HTMLElement).style.filter = 'none'
        ;(el as HTMLElement).style.backdropFilter = 'none'
      })

      // Otimizar scroll
      document.body.style.touchAction = 'pan-y'
      document.documentElement.style.touchAction = 'pan-y'
    }

    // Executar otimização após o DOM carregar
    optimizeTouchEvents()

    // Re-executar após mudanças no DOM
    const observer = new MutationObserver(optimizeTouchEvents)
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class', 'style'],
    })

    return () => observer.disconnect()
  }, [isMobile])

  return null // Este componente não renderiza nada
}
