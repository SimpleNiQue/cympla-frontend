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
  metadataBase: new URL('https://www.cymplatech.com'),
  title: {
    default: 'Cympla - Technology, Simplified',
    template: '%s | Cympla',
  },
  description: 'Transform your business with custom websites, mobile apps, CRM systems, SEO, and social media management.',
  keywords: [
    'digital consultancy',
    'web development',
    'mobile app development',
    'CRM systems',
    'digital marketing',
    'SEO',
    'custom websites',
  ],
  authors: [{ name: 'Cympla', url: 'https://www.cymplatech.com' }],
  creator: 'Cympla',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.cymplatech.com',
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
    icon: [
      { url: '/images/cympla-logo.png', type: 'image/png' },
    ],
    apple: '/apple-icon.png',
  },
  manifest: '/site.webmanifest',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Cympla',
    alternateName: 'Cymplatech',
    url: 'https://www.cymplatech.com',
    logo: 'https://www.cymplatech.com/images/cympla-logo.png',
    description: 'Technology, Simplified. Custom websites, mobile apps, CRM systems, and digital marketing for organizations of all sizes.',
    sameAs: [
      'https://www.linkedin.com/company/cymplatech',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      availableLanguage: 'English',
    },
    offers: [
      { '@type': 'Offer', name: 'Web Development' },
      { '@type': 'Offer', name: 'Mobile App Development' },
      { '@type': 'Offer', name: 'CRM Systems' },
      { '@type': 'Offer', name: 'Digital Marketing' },
    ],
  }

  return (
    <html lang="en">
      <body className={`${instrumentSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
