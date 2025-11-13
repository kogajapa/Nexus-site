'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Shield, Eye, EyeOff, Loader2, AlertCircle } from 'lucide-react'
import { login } from '@/lib/simple-auth'

export default function AdminLogin() {
  const [credentials, setCredentials] = useState({
    username: '',
    password: '',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const success = login(credentials.username, credentials.password)

      if (success) {
        router.push('/admin')
      } else {
        setError('Credenciais inválidas. Verifique seu usuário e senha.')
      }
    } catch (error) {
      setError('Erro interno. Tente novamente em alguns instantes.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-black p-4'>
      <div className='w-full max-w-md'>
        <div className='text-center mb-8'>
          <div className='w-12 h-12 bg-white rounded-lg flex items-center justify-center mx-auto mb-4'>
            <Shield className='w-6 h-6 text-black' />
          </div>
          <h1 className='text-2xl font-semibold text-white mb-2'>
            Lumiti Admin
          </h1>
          <p className='text-zinc-400 text-sm'>
            Acesse o painel administrativo
          </p>
        </div>

        <div className='admin-card-dark rounded-lg p-6'>
          <form onSubmit={handleSubmit} className='space-y-4'>
            <div className='space-y-2'>
              <label
                htmlFor='username'
                className='text-sm font-medium text-zinc-300'
              >
                Usuário
              </label>
              <input
                id='username'
                type='text'
                placeholder='Digite seu usuário'
                value={credentials.username}
                onChange={e =>
                  setCredentials({ ...credentials, username: e.target.value })
                }
                className='admin-input-dark w-full px-3 py-2 rounded-md text-sm'
                required
              />
            </div>

            <div className='space-y-2'>
              <label
                htmlFor='password'
                className='text-sm font-medium text-zinc-300'
              >
                Senha
              </label>
              <div className='relative'>
                <input
                  id='password'
                  type={showPassword ? 'text' : 'password'}
                  placeholder='Digite sua senha'
                  value={credentials.password}
                  onChange={e =>
                    setCredentials({ ...credentials, password: e.target.value })
                  }
                  className='admin-input-dark w-full px-3 py-2 pr-10 rounded-md text-sm'
                  required
                />
                <button
                  type='button'
                  onClick={() => setShowPassword(!showPassword)}
                  className='absolute right-3 top-1/2 transform -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors'
                >
                  {showPassword ? (
                    <EyeOff className='w-4 h-4' />
                  ) : (
                    <Eye className='w-4 h-4' />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div className='flex items-center space-x-2 text-red-400 bg-red-900/20 p-3 rounded-lg border border-red-800'>
                <AlertCircle className='w-4 h-4 flex-shrink-0' />
                <span className='text-sm'>{error}</span>
              </div>
            )}

            <button
              type='submit'
              className='admin-button-primary-dark w-full px-4 py-2 rounded-md text-sm font-medium flex items-center justify-center gap-2'
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className='w-4 h-4 animate-spin' />
                  Entrando...
                </>
              ) : (
                <>
                  <Shield className='w-4 h-4' />
                  Entrar
                </>
              )}
            </button>
          </form>

          <div className='mt-6 pt-6 border-t border-zinc-800'>
            <div className='bg-zinc-800 rounded-lg p-3'>
              <p className='text-xs text-zinc-400 mb-2'>
                Credenciais de demonstração:
              </p>
              <div className='text-xs text-zinc-300 space-y-1'>
                <div className='flex justify-between'>
                  <span>Usuário:</span>
                  <code className='bg-zinc-700 px-2 py-1 rounded text-xs'>
                    admin
                  </code>
                </div>
                <div className='flex justify-between'>
                  <span>Senha:</span>
                  <code className='bg-zinc-700 px-2 py-1 rounded text-xs'>
                    admin123
                  </code>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
