import { useState, useEffect } from 'react'
import {
  getOptimizedConfig,
  isMobile,
  isLowEndDevice,
} from '@/lib/device-detection'

export const useMobileOptimization = () => {
  const [config, setConfig] = useState(() => getOptimizedConfig())
  const [isMobileDevice, setIsMobileDevice] = useState(false)
  const [isLowEnd, setIsLowEnd] = useState(false)

  useEffect(() => {
    const updateConfig = () => {
      setConfig(getOptimizedConfig())
      setIsMobileDevice(isMobile())
      setIsLowEnd(isLowEndDevice())
    }

    updateConfig()

    // Atualizar quando a tela for redimensionada
    window.addEventListener('resize', updateConfig)

    return () => window.removeEventListener('resize', updateConfig)
  }, [])

  return {
    ...config,
    isMobile: isMobileDevice,
    isLowEnd,
  }
}
