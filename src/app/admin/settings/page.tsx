'use client'

import { useEffect, useState } from 'react'
import {
  AdminSettings,
  MetaTag,
  getAdminSettings,
  saveAdminSettings,
} from '@/lib/storage'
import {
  Plus,
  Trash2,
  Save,
  Code,
  Settings as SettingsIcon,
} from 'lucide-react'
import { useToast } from '@/contexts/toast-context'

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<AdminSettings>({
    metaTags: [],
    siteTitle: '',
    siteDescription: '',
    siteKeywords: '',
    siteAuthor: '',
    siteLogo: '',
    favicon: '',
    googleAnalyticsId: '',
    facebookPixelId: '',
    hotjarId: '',
    customCSS: '',
    customJS: '',
    maintenanceMode: false,
    maintenanceMessage: '',
    contactEmail: '',
    socialLinks: {
      facebook: '',
      twitter: '',
      instagram: '',
      linkedin: '',
      youtube: '',
    },
    seoSettings: {
      enableSitemap: true,
      enableRobots: true,
      robotsContent: '',
    },
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [newMetaTag, setNewMetaTag] = useState({
    name: '',
    content: '',
    type: 'meta' as 'meta' | 'script',
    enabled: true,
  })

  useEffect(() => {
    loadSettings()
  }, [])

  const loadSettings = () => {
    const currentSettings = getAdminSettings()
    setSettings(currentSettings)
    setLoading(false)
  }

  const { toast } = useToast()

  const handleSaveSettings = async () => {
    setSaving(true)
    try {
      saveAdminSettings(settings)
      toast.success(
        'Configurações salvas',
        'Todas as configurações foram salvas com sucesso!'
      )
    } catch (error) {
      toast.error('Erro ao salvar', 'Não foi possível salvar as configurações')
    } finally {
      setSaving(false)
    }
  }

  const addMetaTag = () => {
    if (!newMetaTag.name || !newMetaTag.content) {
      toast.error('Campos obrigatórios', 'Nome e conteúdo são obrigatórios')
      return
    }

    const metaTag: MetaTag = {
      ...newMetaTag,
      id: Date.now().toString(),
    }

    setSettings(prev => ({
      ...prev,
      metaTags: [...prev.metaTags, metaTag],
    }))

    setNewMetaTag({
      name: '',
      content: '',
      type: 'meta',
      enabled: true,
    })
  }

  const removeMetaTag = (id: string) => {
    setSettings(prev => ({
      ...prev,
      metaTags: prev.metaTags.filter(tag => tag.id !== id),
    }))
  }

  const toggleMetaTag = (id: string) => {
    setSettings(prev => ({
      ...prev,
      metaTags: prev.metaTags.map(tag =>
        tag.id === id ? { ...tag, enabled: !tag.enabled } : tag
      ),
    }))
  }

  const updateMetaTag = (
    id: string,
    field: keyof MetaTag,
    value: string | boolean
  ) => {
    setSettings(prev => ({
      ...prev,
      metaTags: prev.metaTags.map(tag =>
        tag.id === id ? { ...tag, [field]: value } : tag
      ),
    }))
  }

  if (loading) {
    return (
      <div className='flex items-center justify-center min-h-64'>
        <div className='animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600'></div>
      </div>
    )
  }

  return (
    <div className='space-y-6'>
      <div className='flex justify-between items-center'>
        <div>
          <h1 className='text-2xl font-semibold text-white'>Configurações</h1>
          <p className='text-zinc-400'>
            Gerencie todas as configurações do sistema
          </p>
        </div>
        <button
          onClick={handleSaveSettings}
          disabled={saving}
          className='admin-button-primary-dark px-4 py-2 rounded-md text-sm flex items-center gap-2'
        >
          <Save className='h-4 w-4' />
          {saving ? 'Salvando...' : 'Salvar Tudo'}
        </button>
      </div>

      {/* Configurações Gerais */}
      <div className='admin-card-dark rounded-lg p-6'>
        <div className='flex items-center gap-2 mb-4'>
          <SettingsIcon className='h-5 w-5 text-zinc-400' />
          <h2 className='text-lg font-semibold text-white'>
            Configurações Gerais
          </h2>
        </div>
        <p className='text-zinc-400 text-sm mb-6'>
          Configure as informações básicas do site
        </p>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
          <div className='space-y-2'>
            <label className='text-sm font-medium text-zinc-300'>
              Título do Site
            </label>
            <input
              value={settings.siteTitle}
              onChange={e =>
                setSettings(prev => ({ ...prev, siteTitle: e.target.value }))
              }
              placeholder='Ex: Lumiti - Soluções Digitais'
              className='admin-input-dark w-full px-3 py-2 rounded-md text-sm'
            />
          </div>
          <div className='space-y-2'>
            <label className='text-sm font-medium text-zinc-300'>
              Autor do Site
            </label>
            <input
              value={settings.siteAuthor}
              onChange={e =>
                setSettings(prev => ({ ...prev, siteAuthor: e.target.value }))
              }
              placeholder='Ex: Lumiti Team'
              className='admin-input-dark w-full px-3 py-2 rounded-md text-sm'
            />
          </div>
          <div className='md:col-span-2 space-y-2'>
            <label className='text-sm font-medium text-zinc-300'>
              Descrição do Site
            </label>
            <textarea
              value={settings.siteDescription}
              onChange={e =>
                setSettings(prev => ({
                  ...prev,
                  siteDescription: e.target.value,
                }))
              }
              placeholder='Ex: Transforme sua empresa com soluções digitais inovadoras'
              className='admin-input-dark w-full px-3 py-2 rounded-md text-sm h-20 resize-none'
            />
          </div>
          <div className='md:col-span-2 space-y-2'>
            <label className='text-sm font-medium text-zinc-300'>
              Palavras-chave (SEO)
            </label>
            <input
              value={settings.siteKeywords}
              onChange={e =>
                setSettings(prev => ({ ...prev, siteKeywords: e.target.value }))
              }
              placeholder='Ex: lumiti, soluções digitais, tecnologia, inovação'
              className='admin-input-dark w-full px-3 py-2 rounded-md text-sm'
            />
          </div>
          <div className='space-y-2'>
            <label className='text-sm font-medium text-zinc-300'>
              Email de Contato
            </label>
            <input
              type='email'
              value={settings.contactEmail}
              onChange={e =>
                setSettings(prev => ({ ...prev, contactEmail: e.target.value }))
              }
              placeholder='Ex: contato@lumiti.com'
              className='admin-input-dark w-full px-3 py-2 rounded-md text-sm'
            />
          </div>
          <div className='space-y-2'>
            <label className='text-sm font-medium text-zinc-300'>
              URL do Logo
            </label>
            <input
              value={settings.siteLogo}
              onChange={e =>
                setSettings(prev => ({ ...prev, siteLogo: e.target.value }))
              }
              placeholder='Ex: https://exemplo.com/logo.png'
              className='admin-input-dark w-full px-3 py-2 rounded-md text-sm'
            />
          </div>
        </div>
      </div>

      {/* Redes Sociais */}
      <div className='admin-card-dark rounded-lg p-6'>
        <div className='flex items-center gap-2 mb-4'>
          <Code className='h-5 w-5 text-zinc-400' />
          <h2 className='text-lg font-semibold text-white'>Redes Sociais</h2>
        </div>
        <p className='text-zinc-400 text-sm mb-6'>
          Configure os links das redes sociais
        </p>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
          <div className='space-y-2'>
            <label className='text-sm font-medium text-zinc-300'>
              Facebook
            </label>
            <input
              value={settings.socialLinks.facebook}
              onChange={e =>
                setSettings(prev => ({
                  ...prev,
                  socialLinks: {
                    ...prev.socialLinks,
                    facebook: e.target.value,
                  },
                }))
              }
              placeholder='https://facebook.com/lumiti'
              className='admin-input-dark w-full px-3 py-2 rounded-md text-sm'
            />
          </div>
          <div className='space-y-2'>
            <label className='text-sm font-medium text-zinc-300'>Twitter</label>
            <input
              value={settings.socialLinks.twitter}
              onChange={e =>
                setSettings(prev => ({
                  ...prev,
                  socialLinks: { ...prev.socialLinks, twitter: e.target.value },
                }))
              }
              placeholder='https://twitter.com/lumiti'
              className='admin-input-dark w-full px-3 py-2 rounded-md text-sm'
            />
          </div>
          <div className='space-y-2'>
            <label className='text-sm font-medium text-zinc-300'>
              Instagram
            </label>
            <input
              value={settings.socialLinks.instagram}
              onChange={e =>
                setSettings(prev => ({
                  ...prev,
                  socialLinks: {
                    ...prev.socialLinks,
                    instagram: e.target.value,
                  },
                }))
              }
              placeholder='https://instagram.com/lumiti'
              className='admin-input-dark w-full px-3 py-2 rounded-md text-sm'
            />
          </div>
          <div className='space-y-2'>
            <label className='text-sm font-medium text-zinc-300'>
              LinkedIn
            </label>
            <input
              value={settings.socialLinks.linkedin}
              onChange={e =>
                setSettings(prev => ({
                  ...prev,
                  socialLinks: {
                    ...prev.socialLinks,
                    linkedin: e.target.value,
                  },
                }))
              }
              placeholder='https://linkedin.com/company/lumiti'
              className='admin-input-dark w-full px-3 py-2 rounded-md text-sm'
            />
          </div>
          <div className='space-y-2'>
            <label className='text-sm font-medium text-zinc-300'>YouTube</label>
            <input
              value={settings.socialLinks.youtube}
              onChange={e =>
                setSettings(prev => ({
                  ...prev,
                  socialLinks: { ...prev.socialLinks, youtube: e.target.value },
                }))
              }
              placeholder='https://youtube.com/lumiti'
              className='admin-input-dark w-full px-3 py-2 rounded-md text-sm'
            />
          </div>
        </div>
      </div>

      {/* Tracking e Analytics */}
      <div className='admin-card-dark rounded-lg p-6'>
        <div className='flex items-center gap-2 mb-4'>
          <Code className='h-5 w-5 text-zinc-400' />
          <h2 className='text-lg font-semibold text-white'>
            Tracking e Analytics
          </h2>
        </div>
        <p className='text-zinc-400 text-sm mb-6'>
          Configure IDs de tracking para análise
        </p>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
          <div className='space-y-2'>
            <label className='text-sm font-medium text-zinc-300'>
              Google Analytics ID
            </label>
            <input
              value={settings.googleAnalyticsId}
              onChange={e =>
                setSettings(prev => ({
                  ...prev,
                  googleAnalyticsId: e.target.value,
                }))
              }
              placeholder='G-XXXXXXXXXX'
              className='admin-input-dark w-full px-3 py-2 rounded-md text-sm'
            />
          </div>
          <div className='space-y-2'>
            <label className='text-sm font-medium text-zinc-300'>
              Facebook Pixel ID
            </label>
            <input
              value={settings.facebookPixelId}
              onChange={e =>
                setSettings(prev => ({
                  ...prev,
                  facebookPixelId: e.target.value,
                }))
              }
              placeholder='123456789012345'
              className='admin-input-dark w-full px-3 py-2 rounded-md text-sm'
            />
          </div>
          <div className='space-y-2'>
            <label className='text-sm font-medium text-zinc-300'>
              Hotjar ID
            </label>
            <input
              value={settings.hotjarId}
              onChange={e =>
                setSettings(prev => ({ ...prev, hotjarId: e.target.value }))
              }
              placeholder='1234567'
              className='admin-input-dark w-full px-3 py-2 rounded-md text-sm'
            />
          </div>
        </div>
      </div>

      {/* Código Personalizado */}
      <div className='admin-card-dark rounded-lg p-6'>
        <div className='flex items-center gap-2 mb-4'>
          <Code className='h-5 w-5 text-zinc-400' />
          <h2 className='text-lg font-semibold text-white'>
            Código Personalizado
          </h2>
        </div>
        <p className='text-zinc-400 text-sm mb-6'>
          Adicione CSS e JavaScript personalizados
        </p>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          <div className='space-y-2'>
            <label className='text-sm font-medium text-zinc-300'>
              CSS Personalizado
            </label>
            <textarea
              value={settings.customCSS}
              onChange={e =>
                setSettings(prev => ({ ...prev, customCSS: e.target.value }))
              }
              placeholder='/* Seu CSS personalizado aqui */'
              className='admin-input-dark w-full px-3 py-2 rounded-md text-sm h-32 resize-none font-mono'
            />
          </div>
          <div className='space-y-2'>
            <label className='text-sm font-medium text-zinc-300'>
              JavaScript Personalizado
            </label>
            <textarea
              value={settings.customJS}
              onChange={e =>
                setSettings(prev => ({ ...prev, customJS: e.target.value }))
              }
              placeholder='// Seu JavaScript personalizado aqui'
              className='admin-input-dark w-full px-3 py-2 rounded-md text-sm h-32 resize-none font-mono'
            />
          </div>
        </div>
      </div>

      {/* Meta Tags */}
      <div className='admin-card-dark rounded-lg p-6'>
        <div className='flex items-center gap-2 mb-4'>
          <Code className='h-5 w-5 text-zinc-400' />
          <h2 className='text-lg font-semibold text-white'>
            Meta Tags e Scripts
          </h2>
        </div>
        <p className='text-zinc-400 text-sm mb-6'>
          Adicione meta tags e scripts para sistemas de tracking
        </p>

        <div className='space-y-6'>
          {/* Adicionar Nova Meta Tag */}
          <div className='bg-zinc-800 border border-zinc-700 rounded-lg p-4'>
            <h3 className='font-medium text-white mb-4'>
              Adicionar Nova Meta Tag/Script
            </h3>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <div className='space-y-2'>
                <label className='text-sm font-medium text-zinc-300'>
                  Tipo
                </label>
                <select
                  value={newMetaTag.type}
                  onChange={e =>
                    setNewMetaTag(prev => ({
                      ...prev,
                      type: e.target.value as 'meta' | 'script',
                    }))
                  }
                  className='admin-input-dark w-full px-3 py-2 rounded-md text-sm'
                >
                  <option value='meta'>Meta Tag</option>
                  <option value='script'>Script</option>
                </select>
              </div>
              <div className='space-y-2'>
                <label className='text-sm font-medium text-zinc-300'>
                  {newMetaTag.type === 'meta'
                    ? 'Nome/Propriedade'
                    : 'Descrição'}
                </label>
                <input
                  value={newMetaTag.name}
                  onChange={e =>
                    setNewMetaTag(prev => ({ ...prev, name: e.target.value }))
                  }
                  placeholder={
                    newMetaTag.type === 'meta'
                      ? 'Ex: google-site-verification'
                      : 'Ex: Google Analytics'
                  }
                  className='admin-input-dark w-full px-3 py-2 rounded-md text-sm'
                />
              </div>
              <div className='md:col-span-2 space-y-2'>
                <label className='text-sm font-medium text-zinc-300'>
                  {newMetaTag.type === 'meta' ? 'Conteúdo' : 'Código do Script'}
                </label>
                <textarea
                  value={newMetaTag.content}
                  onChange={e =>
                    setNewMetaTag(prev => ({
                      ...prev,
                      content: e.target.value,
                    }))
                  }
                  placeholder={
                    newMetaTag.type === 'meta'
                      ? 'Ex: abc123def456ghi789'
                      : 'Ex: <script>gtag("config", "GA_MEASUREMENT_ID");</script>'
                  }
                  className='admin-input-dark w-full px-3 py-2 rounded-md text-sm h-20 resize-none'
                />
              </div>
              <div className='md:col-span-2'>
                <button
                  onClick={addMetaTag}
                  className='admin-button-primary-dark w-full px-4 py-2 rounded-md text-sm flex items-center justify-center gap-2'
                >
                  <Plus className='h-4 w-4' />
                  Adicionar
                </button>
              </div>
            </div>
          </div>

          {/* Lista de Meta Tags */}
          <div className='space-y-4'>
            <h3 className='font-medium text-white'>
              Meta Tags/Scripts Configurados
            </h3>
            {settings.metaTags.length === 0 ? (
              <p className='text-zinc-500 text-center py-8'>
                Nenhuma meta tag configurada ainda
              </p>
            ) : (
              <div className='space-y-4'>
                {settings.metaTags.map(tag => (
                  <div
                    key={tag.id}
                    className='bg-zinc-800 border border-zinc-700 rounded-lg p-4'
                  >
                    <div className='flex justify-between items-start mb-3'>
                      <div className='flex items-center gap-2'>
                        <span
                          className={`px-2 py-1 text-xs rounded ${
                            tag.type === 'meta'
                              ? 'bg-blue-900 text-blue-300'
                              : 'bg-green-900 text-green-300'
                          }`}
                        >
                          {tag.type === 'meta' ? 'Meta Tag' : 'Script'}
                        </span>
                        <span
                          className={`px-2 py-1 text-xs rounded ${
                            tag.enabled
                              ? 'bg-green-900 text-green-300'
                              : 'bg-zinc-700 text-zinc-400'
                          }`}
                        >
                          {tag.enabled ? 'Ativo' : 'Inativo'}
                        </span>
                      </div>
                      <div className='flex gap-2'>
                        <button
                          onClick={() => toggleMetaTag(tag.id)}
                          className='admin-button-dark px-3 py-1 rounded text-xs'
                        >
                          {tag.enabled ? 'Desativar' : 'Ativar'}
                        </button>
                        <button
                          onClick={() => removeMetaTag(tag.id)}
                          className='text-red-400 hover:text-red-300 p-1'
                        >
                          <Trash2 className='h-4 w-4' />
                        </button>
                      </div>
                    </div>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                      <div className='space-y-2'>
                        <label className='text-sm font-medium text-zinc-300'>
                          {tag.type === 'meta'
                            ? 'Nome/Propriedade'
                            : 'Descrição'}
                        </label>
                        <input
                          value={tag.name}
                          onChange={e =>
                            updateMetaTag(tag.id, 'name', e.target.value)
                          }
                          className='admin-input-dark w-full px-3 py-2 rounded-md text-sm'
                        />
                      </div>
                      <div className='space-y-2'>
                        <label className='text-sm font-medium text-zinc-300'>
                          {tag.type === 'meta' ? 'Conteúdo' : 'Código'}
                        </label>
                        <textarea
                          value={tag.content}
                          onChange={e =>
                            updateMetaTag(tag.id, 'content', e.target.value)
                          }
                          className='admin-input-dark w-full px-3 py-2 rounded-md text-sm h-20 resize-none'
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* SEO e Robots */}
      <div className='admin-card-dark rounded-lg p-6'>
        <div className='flex items-center gap-2 mb-4'>
          <Code className='h-5 w-5 text-zinc-400' />
          <h2 className='text-lg font-semibold text-white'>SEO e Robots</h2>
        </div>
        <p className='text-zinc-400 text-sm mb-6'>
          Configure as configurações de SEO
        </p>

        <div className='space-y-4'>
          <div className='flex items-center gap-3'>
            <input
              type='checkbox'
              id='enableSitemap'
              checked={settings.seoSettings.enableSitemap}
              onChange={e =>
                setSettings(prev => ({
                  ...prev,
                  seoSettings: {
                    ...prev.seoSettings,
                    enableSitemap: e.target.checked,
                  },
                }))
              }
              className='w-4 h-4 text-blue-600 bg-zinc-700 border-zinc-600 rounded focus:ring-blue-500'
            />
            <label
              htmlFor='enableSitemap'
              className='text-sm font-medium text-zinc-300'
            >
              Habilitar Sitemap automático
            </label>
          </div>

          <div className='flex items-center gap-3'>
            <input
              type='checkbox'
              id='enableRobots'
              checked={settings.seoSettings.enableRobots}
              onChange={e =>
                setSettings(prev => ({
                  ...prev,
                  seoSettings: {
                    ...prev.seoSettings,
                    enableRobots: e.target.checked,
                  },
                }))
              }
              className='w-4 h-4 text-blue-600 bg-zinc-700 border-zinc-600 rounded focus:ring-blue-500'
            />
            <label
              htmlFor='enableRobots'
              className='text-sm font-medium text-zinc-300'
            >
              Habilitar arquivo robots.txt
            </label>
          </div>

          {settings.seoSettings.enableRobots && (
            <div className='space-y-2'>
              <label className='text-sm font-medium text-zinc-300'>
                Conteúdo do robots.txt
              </label>
              <textarea
                value={settings.seoSettings.robotsContent}
                onChange={e =>
                  setSettings(prev => ({
                    ...prev,
                    seoSettings: {
                      ...prev.seoSettings,
                      robotsContent: e.target.value,
                    },
                  }))
                }
                placeholder='User-agent: *&#10;Disallow: /admin&#10;Allow: /'
                className='admin-input-dark w-full px-3 py-2 rounded-md text-sm h-24 resize-none font-mono'
              />
            </div>
          )}
        </div>
      </div>

      {/* Modo Manutenção */}
      <div className='admin-card-dark rounded-lg p-6'>
        <div className='flex items-center gap-2 mb-4'>
          <SettingsIcon className='h-5 w-5 text-zinc-400' />
          <h2 className='text-lg font-semibold text-white'>Modo Manutenção</h2>
        </div>
        <p className='text-zinc-400 text-sm mb-6'>
          Configure o modo de manutenção do site
        </p>

        <div className='space-y-4'>
          <div className='flex items-center gap-3'>
            <input
              type='checkbox'
              id='maintenanceMode'
              checked={settings.maintenanceMode}
              onChange={e =>
                setSettings(prev => ({
                  ...prev,
                  maintenanceMode: e.target.checked,
                }))
              }
              className='w-4 h-4 text-red-600 bg-zinc-700 border-zinc-600 rounded focus:ring-red-500'
            />
            <label
              htmlFor='maintenanceMode'
              className='text-sm font-medium text-zinc-300'
            >
              Ativar modo manutenção
            </label>
            {settings.maintenanceMode && (
              <span className='px-2 py-1 text-xs bg-red-900 text-red-300 rounded-full'>
                ATIVO
              </span>
            )}
          </div>

          <div className='space-y-2'>
            <label className='text-sm font-medium text-zinc-300'>
              Mensagem de Manutenção
            </label>
            <textarea
              value={settings.maintenanceMessage}
              onChange={e =>
                setSettings(prev => ({
                  ...prev,
                  maintenanceMessage: e.target.value,
                }))
              }
              placeholder='Site em manutenção. Voltaremos em breve!'
              className='admin-input-dark w-full px-3 py-2 rounded-md text-sm h-20 resize-none'
            />
          </div>
        </div>
      </div>

      {/* Botão de Teste */}
      <div className='admin-card-dark rounded-lg p-6'>
        <div className='flex items-center gap-2 mb-4'>
          <Code className='h-5 w-5 text-zinc-400' />
          <h2 className='text-lg font-semibold text-white'>
            Teste de Configurações
          </h2>
        </div>
        <p className='text-zinc-400 text-sm mb-6'>
          Teste se as configurações estão sendo aplicadas
        </p>

        <div className='flex gap-4'>
          <button
            onClick={() => {
              toast.info(
                'Configurações',
                'Configurações carregadas com sucesso'
              )
            }}
            className='admin-button-dark px-4 py-2 rounded-md text-sm'
          >
            Verificar Configurações
          </button>
          <button
            onClick={() => {
              window.location.reload()
            }}
            className='admin-button-dark px-4 py-2 rounded-md text-sm'
          >
            Recarregar Página
          </button>
          <a
            href='/'
            target='_blank'
            className='admin-button-primary-dark px-4 py-2 rounded-md text-sm inline-flex items-center gap-2'
          >
            Ver Site
          </a>
        </div>
      </div>
    </div>
  )
}
