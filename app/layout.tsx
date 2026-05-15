import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter"
});

export const metadata: Metadata = {
  title: 'Из школы в геологи | Навигатор для абитуриента',
  description: 'Информационный сайт-навигатор о профессии геолога и инженера-геолога. Образовательные траектории, требования к ЕГЭ, обзор вузов, условия работы и карьерные перспективы.',
  keywords: ['геология', 'геолог', 'инженер-геолог', 'вузы', 'ЕГЭ', 'профессия', 'карьера', 'абитуриент'],
  authors: [{ name: 'Команда Супер перцы' }],
  openGraph: {
    title: 'Из школы в геологи | Навигатор для абитуриента',
    description: 'Всё о профессии геолога: от выбора вуза до карьерных перспектив',
    type: 'website',
    locale: 'ru_RU',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru" className={`${inter.variable} bg-background`}>
      <body className="font-sans antialiased min-h-screen">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
