import Link from 'next/link'
import { MessageCircle, Instagram, Facebook } from 'lucide-react'
import { defaultSettings } from '@/lib/data'

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">M</span>
              </div>
              <span className="text-xl font-bold">{defaultSettings.brandName}</span>
            </div>
            <p className="text-background/70 mb-4 max-w-md">
              Bringing the authentic taste of homemade Indian pickles to your doorstep. 
              Made with love, traditional recipes, and the finest ingredients.
            </p>
            <div className="flex gap-4">
              <a
                href={`https://wa.me/${defaultSettings.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background/10 hover:bg-background/20 flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-background/10 hover:bg-background/20 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-background/10 hover:bg-background/20 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-background/70 hover:text-background transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-background/70 hover:text-background transition-colors">
                  Shop All
                </Link>
              </li>
              <li>
                <Link href="/cart" className="text-background/70 hover:text-background transition-colors">
                  Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-bold text-lg mb-4">Categories</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/products?category=mango" className="text-background/70 hover:text-background transition-colors">
                  Mango Achaar
                </Link>
              </li>
              <li>
                <Link href="/products?category=lemon" className="text-background/70 hover:text-background transition-colors">
                  Lemon Pickle
                </Link>
              </li>
              <li>
                <Link href="/products?category=garlic" className="text-background/70 hover:text-background transition-colors">
                  Garlic Pickle
                </Link>
              </li>
              <li>
                <Link href="/products?category=spicy" className="text-background/70 hover:text-background transition-colors">
                  Spicy Pickles
                </Link>
              </li>
              <li>
                <Link href="/products?category=sweet" className="text-background/70 hover:text-background transition-colors">
                  Sweet Pickles
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 mt-8 pt-8 text-center text-background/60">
          <p>&copy; {new Date().getFullYear()} {defaultSettings.brandName}. All rights reserved.</p>
          <p className="mt-2 text-sm">Made with love in India</p>
        </div>
      </div>
    </footer>
  )
}
