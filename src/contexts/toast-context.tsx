'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { ToastComponent, Toast } from '@/components/ui/toast'

interface ToastContextType {
  addToast: (toast: Omit<Toast, 'id'>) => void
  removeToast: (id: string) => void
}

const ToastContext = createContext<ToastContextType | undefined>(undefined)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const addToast = (toast: Omit<Toast, 'id'>) => {
    const id = Math.random().toString(36).substr(2, 9)
    setToasts(prev => [...prev, { ...toast, id }])
  }

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id))
  }

  return (
    <ToastContext.Provider value={{ addToast, removeToast }}>
      {children}
      <div className='fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-sm'>
        {toasts.map(toast => (
          <ToastComponent key={toast.id} toast={toast} onRemove={removeToast} />
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (context === undefined) {
    throw new Error('useToast must be used within a ToastProvider')
  }

  const toast = {
    success: (title: string, description?: string) =>
      context.addToast({ title, description, type: 'success' }),
    error: (title: string, description?: string) =>
      context.addToast({ title, description, type: 'error' }),
    warning: (title: string, description?: string) =>
      context.addToast({ title, description, type: 'warning' }),
    info: (title: string, description?: string) =>
      context.addToast({ title, description, type: 'info' }),
  }

  return { toast }
}
