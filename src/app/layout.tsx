import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import '@/styles/mobile-optimizations.css'
import { Providers } from '@/components/providers'
import { DynamicMetaTags } from '@/components/dynamic-meta-tags'
import { MobileTouchOptimizer } from '@/components/ui/mobile-touch-optimizer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Lumiti.ai: Educação do futuro Hiperpersonalizado',
  description:
    'Plataforma de educação hiperpersonalizada com IA que transforma o aprendizado através de tecnologia avançada e metodologias inovadoras.',
  icons: {
    icon: '/assets/Logo_preto_v2.png',
    shortcut: '/assets/Logo_preto_v2.png',
    apple: '/assets/Logo_preto_v2.png',
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang='pt-BR'>
      <body className={inter.className}>
        <Providers>
          <DynamicMetaTags />
          <MobileTouchOptimizer />
          {children}
        </Providers>
      </body>
    </html>
  )
}
