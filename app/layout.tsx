import React from "react"
import type { Metadata } from 'next'
import { Instrument_Sans, Instrument_Serif, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const instrumentSans = Instrument_Sans({ 
  subsets: ["latin"],
  variable: '--font-instrument'
});

const instrumentSerif = Instrument_Serif({ 
  subsets: ["latin"],
  weight: "400",
  variable: '--font-instrument-serif'
});

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"],
  variable: '--font-jetbrains'
});

export const metadata: Metadata = {
  metadataBase: new URL('https://cymplatech.com'),
  title: {
    default: 'Cympla - Technology, Simplified',
    template: '%s | Cympla',
  },
  description: 'Transform your business with custom websites, mobile apps, CRM systems, SEO, and social media management. Technology, Simplified.',
  keywords: [
    'digital consultancy',
    'web development',
    'mobile app development',
    'CRM systems',
    'digital marketing',
    'SEO',
    'custom websites',
  ],
  authors: [{ name: 'Cympla', url: 'https://cymplatech.com' }],
  creator: 'Cympla',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://cymplatech.com',
    siteName: 'Cympla',
    title: 'Cympla - Technology, Simplified',
    description: 'Transform your business with custom websites, mobile apps, CRM systems, SEO, and social media management. Technology, Simplified.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cympla - Technology, Simplified',
    description: 'Transform your business with custom websites, mobile apps, CRM systems, SEO, and social media management. Technology, Simplified.',
    creator: '@cymplatech',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-icon.png',
  },
  manifest: '/site.webmanifest',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${instrumentSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
