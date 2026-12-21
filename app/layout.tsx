import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SESSIYA BOT - Lotin tili va tibbiyot terminologiyasi',
  description: 'Lotin tili va tibbiyot terminologiyasi fanidan tayyorlanish platformasi',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="uz">
      <head>
        <script src="https://telegram.org/js/telegram-web-app.js" async></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
