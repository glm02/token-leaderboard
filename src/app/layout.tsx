import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import './globals.css'

export const metadata: Metadata = {
  title: 'Token Leaderboard - Classement des devs qui consomment le plus de tokens',
  description: 'Découvre qui consomme le plus de tokens IA via OpenRouter. Classement en temps réel des développeurs les plus actifs.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={GeistSans.className}>
      <body>{children}</body>
    </html>
  )
}
