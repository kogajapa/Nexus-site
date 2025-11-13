// Utilitários para detecção de dispositivo e otimizações mobile
export const isMobile = () => {
  if (typeof window === 'undefined') return false
  return (
    window.innerWidth <= 768 ||
    /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    )
  )
}

export const isLowEndDevice = () => {
  if (typeof window === 'undefined') return false

  // Detectar dispositivos com menos recursos
  const connection =
    (navigator as any).connection ||
    (navigator as any).mozConnection ||
    (navigator as any).webkitConnection
  const isSlowConnection =
    connection &&
    (connection.effectiveType === 'slow-2g' ||
      connection.effectiveType === '2g')
  const isLowMemory =
    (navigator as any).deviceMemory && (navigator as any).deviceMemory < 4

  return isSlowConnection || isLowMemory || isMobile()
}

export const shouldReduceAnimations = () => {
  if (typeof window === 'undefined') return true

  // Respeitar preferência do usuário
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  return prefersReducedMotion || isLowEndDevice()
}

export const getOptimizedConfig = () => {
  const mobile = isMobile()
  const lowEnd = isLowEndDevice()
  const reduceAnimations = shouldReduceAnimations()

  return {
    // Desabilitar efeitos pesados em mobile
    enableSpline: !mobile && !lowEnd,
    enableParticles: !mobile && !lowEnd,
    enableComplexAnimations: !reduceAnimations && !lowEnd,
    enableOrb: !mobile,

    // Configurações de performance
    particleCount: mobile ? 20 : lowEnd ? 50 : 100,
    animationDuration: mobile ? 0.3 : 0.6,

    // Lazy loading mais agressivo
    lazyLoadOffset: mobile ? '50px' : '100px',

    // Qualidade de imagens
    imageQuality: mobile ? 75 : 90,
  }
}
