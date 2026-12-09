import type { Metadata, Viewport } from 'next'
import '@fontsource/ibm-plex-sans/400.css'
import '@fontsource/ibm-plex-sans/500.css'
import '@fontsource/ibm-plex-sans/600.css'
import '@fontsource/ibm-plex-sans/400-italic.css'
import '@fontsource-variable/bricolage-grotesque'
import './globals.css'
import { SITE } from '@/lib/site'
import { THEME_SCRIPT } from '@/lib/theme'

// Content is edited live from the admin, so every page reads the database on request.
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.name, template: `%s | ${SITE.name}` },
  description: 'Guides, setup help and answers for OrderPulseX, NexoraX and every Kelvora Enterprises plugin.',
  applicationName: SITE.name,
  openGraph: { siteName: SITE.name, type: 'website', locale: 'en_GB' },
  formatDetection: { telephone: false, email: false, address: false },
}

export const viewport: Viewport = { themeColor: '#0f2236', colorScheme: 'light dark' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
