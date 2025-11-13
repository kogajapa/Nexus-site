'use client'

import { useEffect, useState } from 'react'
import { getAdminSettings } from '@/lib/storage'

export function DynamicMetaTags() {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    if (!isClient) return

    const settings = getAdminSettings()

    // Atualizar título do site
    if (settings.siteTitle && settings.siteTitle.trim()) {
      document.title = settings.siteTitle
    }

    // Atualizar descrição do site
    if (settings.siteDescription && settings.siteDescription.trim()) {
      let metaDescription = document.querySelector('meta[name="description"]')
      if (metaDescription) {
        metaDescription.setAttribute('content', settings.siteDescription)
      } else {
        metaDescription = document.createElement('meta')
        metaDescription.setAttribute('name', 'description')
        metaDescription.setAttribute('content', settings.siteDescription)
        document.head.appendChild(metaDescription)
      }
    }

    // Aplicar meta tags SEO básicas
    if (settings.siteKeywords && settings.siteKeywords.trim()) {
      let metaKeywords = document.querySelector('meta[name="keywords"]')
      if (metaKeywords) {
        metaKeywords.setAttribute('content', settings.siteKeywords)
      } else {
        metaKeywords = document.createElement('meta')
        metaKeywords.setAttribute('name', 'keywords')
        metaKeywords.setAttribute('content', settings.siteKeywords)
        document.head.appendChild(metaKeywords)
      }
    }

    if (settings.siteAuthor && settings.siteAuthor.trim()) {
      let metaAuthor = document.querySelector('meta[name="author"]')
      if (metaAuthor) {
        metaAuthor.setAttribute('content', settings.siteAuthor)
      } else {
        metaAuthor = document.createElement('meta')
        metaAuthor.setAttribute('name', 'author')
        metaAuthor.setAttribute('content', settings.siteAuthor)
        document.head.appendChild(metaAuthor)
      }
    }

    // Aplicar Google Analytics
    if (settings.googleAnalyticsId && settings.googleAnalyticsId.trim()) {
      const gaId = settings.googleAnalyticsId
      if (
        !document.querySelector(
          `script[src*="googletagmanager.com/gtag/js?id=${gaId}"]`
        )
      ) {
        // Script do Google Analytics
        const gaScript = document.createElement('script')
        gaScript.async = true
        gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`
        document.head.appendChild(gaScript)

        // Configuração do Google Analytics
        const gaConfig = document.createElement('script')
        gaConfig.innerHTML = `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}');
        `
        document.head.appendChild(gaConfig)
      }
    }

    // Aplicar Facebook Pixel
    if (settings.facebookPixelId && settings.facebookPixelId.trim()) {
      const pixelId = settings.facebookPixelId
      if (!document.querySelector('script[data-facebook-pixel]')) {
        const fbPixel = document.createElement('script')
        fbPixel.setAttribute('data-facebook-pixel', 'true')
        fbPixel.innerHTML = `
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${pixelId}');
          fbq('track', 'PageView');
        `
        document.head.appendChild(fbPixel)
      }
    }

    // Aplicar Hotjar
    if (settings.hotjarId && settings.hotjarId.trim()) {
      const hjId = settings.hotjarId
      if (!document.querySelector('script[data-hotjar]')) {
        const hotjarScript = document.createElement('script')
        hotjarScript.setAttribute('data-hotjar', 'true')
        hotjarScript.innerHTML = `
          (function(h,o,t,j,a,r){
            h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
            h._hjSettings={hjid:${hjId},hjsv:6};
            a=o.getElementsByTagName('head')[0];
            r=o.createElement('script');r.async=1;
            r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
            a.appendChild(r);
          })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
        `
        document.head.appendChild(hotjarScript)
      }
    }

    // Aplicar CSS personalizado
    if (settings.customCSS && settings.customCSS.trim()) {
      let customStyle = document.querySelector('style[data-custom-css]')
      if (customStyle) {
        customStyle.innerHTML = settings.customCSS
      } else {
        customStyle = document.createElement('style')
        customStyle.setAttribute('data-custom-css', 'true')
        customStyle.innerHTML = settings.customCSS
        document.head.appendChild(customStyle)
      }
    }

    // Aplicar JavaScript personalizado
    if (settings.customJS && settings.customJS.trim()) {
      if (!document.querySelector('script[data-custom-js]')) {
        const customScript = document.createElement('script')
        customScript.setAttribute('data-custom-js', 'true')
        customScript.innerHTML = settings.customJS
        document.head.appendChild(customScript)
      }
    }

    // Aplicar meta tags e scripts personalizados
    settings.metaTags.forEach(tag => {
      if (!tag.enabled) {
        return
      }

      if (tag.type === 'meta') {
        // Verificar se já existe
        const existingMeta = document.querySelector(
          `meta[name="${tag.name}"], meta[property="${tag.name}"], meta[data-dynamic-id="${tag.id}"]`
        )

        if (!existingMeta) {
          const metaElement = document.createElement('meta')
          metaElement.setAttribute('data-dynamic-id', tag.id)

          // Determinar se é name ou property baseado no tipo de meta tag
          if (
            tag.name.startsWith('og:') ||
            tag.name.startsWith('twitter:') ||
            tag.name.startsWith('fb:') ||
            tag.name.startsWith('article:')
          ) {
            metaElement.setAttribute('property', tag.name)
          } else {
            metaElement.setAttribute('name', tag.name)
          }

          metaElement.setAttribute('content', tag.content)
          document.head.appendChild(metaElement)
        }
      } else if (tag.type === 'script') {
        // Verificar se já existe
        const scriptId = `dynamic-script-${tag.id}`
        const existingScript = document.getElementById(scriptId)

        if (!existingScript) {
          try {
            const scriptElement = document.createElement('script')
            scriptElement.id = scriptId
            scriptElement.setAttribute('data-dynamic-name', tag.name)

            // Processar diferentes tipos de scripts
            if (tag.content.includes('<script')) {
              // Script com tags HTML completas
              const tempDiv = document.createElement('div')
              tempDiv.innerHTML = tag.content
              const scriptTags = tempDiv.querySelectorAll('script')

              scriptTags.forEach((scriptTag, index) => {
                const newScript = document.createElement('script')
                newScript.id = `${scriptId}-${index}`
                newScript.setAttribute(
                  'data-dynamic-name',
                  `${tag.name}-${index}`
                )

                if (scriptTag.src) {
                  newScript.src = scriptTag.src
                  if (scriptTag.async) newScript.async = true
                  if (scriptTag.defer) newScript.defer = true
                } else {
                  newScript.innerHTML = scriptTag.innerHTML
                }

                document.head.appendChild(newScript)
              })
            } else if (tag.content.startsWith('http')) {
              // URL externa
              scriptElement.src = tag.content
              scriptElement.async = true
              document.head.appendChild(scriptElement)
            } else {
              // Código JavaScript direto
              scriptElement.innerHTML = tag.content
              document.head.appendChild(scriptElement)
            }
          } catch (error) {
            console.error('❌ Erro ao adicionar script:', tag.name, error)
          }
        }
      }
    })

    // Adicionar meta tag de identificação do sistema
    if (!document.querySelector('meta[name="generator"]')) {
      const generatorMeta = document.createElement('meta')
      generatorMeta.setAttribute('name', 'generator')
      generatorMeta.setAttribute('content', 'Lumiti Admin System v1.0')
      document.head.appendChild(generatorMeta)
    }

    // Adicionar meta tags Open Graph básicas se não existirem
    if (
      settings.siteTitle &&
      !document.querySelector('meta[property="og:title"]')
    ) {
      const ogTitle = document.createElement('meta')
      ogTitle.setAttribute('property', 'og:title')
      ogTitle.setAttribute('content', settings.siteTitle)
      document.head.appendChild(ogTitle)
    }

    if (
      settings.siteDescription &&
      !document.querySelector('meta[property="og:description"]')
    ) {
      const ogDescription = document.createElement('meta')
      ogDescription.setAttribute('property', 'og:description')
      ogDescription.setAttribute('content', settings.siteDescription)
      document.head.appendChild(ogDescription)
    }

    // Adicionar meta tags Twitter Card básicas se não existirem
    if (!document.querySelector('meta[name="twitter:card"]')) {
      const twitterCard = document.createElement('meta')
      twitterCard.setAttribute('name', 'twitter:card')
      twitterCard.setAttribute('content', 'summary_large_image')
      document.head.appendChild(twitterCard)
    }
  }, [isClient])

  return null
}
