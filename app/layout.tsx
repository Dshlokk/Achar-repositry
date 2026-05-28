import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { CartProvider } from '@/lib/cart-context'
import { CustomerProvider } from '@/lib/customer-context'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { Toaster } from '@/components/ui/toaster'
import { SalePopup } from '@/components/sale-popup'
import './globals.css'

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
})

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'Maa Ki Rasoi | Handcrafted Traditional Indian Achaars',
  description: 'Experience the authentic taste of homemade Indian pickles. Traditional recipes, premium ingredients, delivered fresh to your doorstep.',
  keywords: ['achaar', 'pickle', 'indian food', 'homemade', 'traditional', 'mango pickle', 'lemon pickle'],
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'Maa Ki Rasoi | Handcrafted Traditional Indian Achaars',
    description: 'Experience the authentic taste of homemade Indian pickles.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#8B2500',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${playfair.variable} ${inter.variable} font-sans antialiased`}>
        <CustomerProvider>
          <CartProvider>
            <Header />
            <main className="min-h-screen">{children}</main>
            <Footer />
            <WhatsAppButton />
            <SalePopup />
          </CartProvider>
        </CustomerProvider>
        <Toaster />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
