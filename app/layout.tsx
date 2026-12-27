import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'

import { ThemeProvider } from '@/components/theme-provider'
import { LanguageProvider } from '@/components/language-provider'

const siteUrl = 'https://www.nabilcf.my.id'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Muhammad Nabil Cahya Firdaus | Full Stack Developer',
    template: '%s | Muhammad Nabil Cahya Firdaus',
  },
  description:
    'Portfolio of Muhammad Nabil Cahya Firdaus — Full Stack Developer & Informatics Engineering undergraduate at UNNES (Semarang, Indonesia). Experienced in Laravel, PHP, Node.js, NestJS, React, Next.js, MySQL, PostgreSQL, and Supabase.',
  keywords: [
    'Backend Developer',
    'Full Stack Developer',
    'Laravel Developer',
    'Node.js Developer',
    'NestJS',
    'PHP',
    'TypeScript',
    'React',
    'Next.js',
    'MySQL',
    'PostgreSQL',
    'Supabase',
    'Semarang',
    'UNNES',
    'Software Engineer Indonesia',
    'Muhammad Nabil Cahya Firdaus',
  ],
  authors: [{ name: 'Muhammad Nabil Cahya Firdaus', url: siteUrl }],
  creator: 'Muhammad Nabil Cahya Firdaus',
  icons: {
    icon: '/icon.png',
    shortcut: '/icon.png',
    apple: '/icon.png',
  },
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: 'Muhammad Nabil Cahya Firdaus | Full Stack Developer',
    description:
      'Portfolio of Muhammad Nabil Cahya Firdaus — Full Stack Developer & Informatics Engineering undergraduate at UNNES (Semarang, Indonesia).',
    url: siteUrl,
    siteName: 'Muhammad Nabil Cahya Firdaus — Portfolio',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Muhammad Nabil Cahya Firdaus | Full Stack Developer',
    description:
      'Portfolio of Muhammad Nabil Cahya Firdaus — Full Stack Developer (Laravel, Node.js, NestJS, React, Next.js, PostgreSQL, Supabase).',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'Muhammad Nabil Cahya Firdaus — Portfolio',
      alternateName: ['nabil.dev', 'nabilcf', 'M Nabil CF'],
      inLanguage: ['en', 'id'],
    },
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: 'Muhammad Nabil Cahya Firdaus',
      alternateName: 'M Nabil CF',
      url: siteUrl,
      image: `${siteUrl}/icon.png`,
      email: 'mailto:mnabilcf14@gmail.com',
      jobTitle: 'Full Stack Developer',
      description:
        'Full Stack Developer and Informatics Engineering undergraduate at UNNES (Semarang, Indonesia), experienced in Laravel, Node.js, NestJS, React, Next.js, REST APIs, and relational databases.',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Semarang',
        addressCountry: 'ID',
      },
      affiliation: {
        '@type': 'CollegeOrUniversity',
        name: 'Universitas Negeri Semarang (UNNES)',
      },
      sameAs: ['https://github.com/nexuzz14', 'https://linkedin.com/in/mnabilcf/'],
      knowsAbout: [
        'Backend Development',
        'Full Stack Development',
        'Laravel',
        'PHP',
        'Node.js',
        'NestJS',
        'Express.js',
        'TypeScript',
        'React',
        'Next.js',
        'MySQL',
        'PostgreSQL',
        'Supabase',
        'REST APIs',
        'Automated Testing',
      ],
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${GeistSans.className} antialiased`} suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem={true}>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
