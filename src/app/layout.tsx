import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import './globals.css'

export const metadata: Metadata = {
  title: 'Token Leaderboard',
  description: 'Classement des devs qui consomment le plus de tokens via OpenRouter',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className={GeistSans.className}>{children}</body>
    </html>
  )
}
