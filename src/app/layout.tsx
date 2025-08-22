import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'KSC - Katun Solution Center',
  description: 'Expertise, tecnologia e inteligência a favor da transformação digital a favor do MPS.',
  keywords: 'KSC, Katun, soluções digitais, transformação digital, MPS, Brasil',
  authors: [{ name: 'KSC Team' }],
  openGraph: {
    title: 'KSC - Katun Solution Center',
    description: 'Expertise, tecnologia e inteligência a favor da transformação digital a favor do MPS.',
    url: 'https://ksc.com.br',
    siteName: 'KSC',
    locale: 'pt_BR',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
