'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Tag, Sparkles, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export function SalePopup() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Check if user has already seen the popup in this session
    const hasSeenPopup = sessionStorage.getItem('hasSeenSalePopup')
    
    if (!hasSeenPopup) {
      // Show popup after 5 seconds
      const timer = setTimeout(() => {
        setIsVisible(true)
        sessionStorage.setItem('hasSeenSalePopup', 'true')
      }, 5000)

      return () => clearTimeout(timer)
    }
  }, [])

  const closePopup = () => setIsVisible(false)

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 50 }}
          className="fixed bottom-6 right-0 sm:right-6 z-[100] w-full sm:max-w-sm px-4 sm:px-0"
        >
          <div className="bg-primary text-primary-foreground p-4 sm:p-6 rounded-2xl shadow-2xl border border-primary-foreground/10 relative overflow-hidden group">
            {/* Background Decoration */}
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-colors duration-500" />
            <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-black/10 rounded-full blur-2xl group-hover:bg-black/20 transition-colors duration-500" />

            <button
              onClick={closePopup}
              className="absolute top-2 right-2 p-1.5 hover:bg-white/20 rounded-full transition-colors z-20"
            >
              <X className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>

            <div className="flex items-start gap-3 sm:gap-4">
              <div className="bg-white/20 p-2 sm:p-3 rounded-xl shrink-0">
                <Tag className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5 sm:mb-1">
                  <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-white/20 px-1.5 py-0.5 rounded">
                    Flash Sale
                  </span>
                  <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 animate-pulse" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold mb-1 sm:mb-2">Special Offer!</h3>
                <p className="text-primary-foreground/90 text-xs sm:text-sm mb-3 sm:mb-4 leading-relaxed">
                  Get <span className="font-bold">20% OFF</span> on all Homemade Pickles. Use code: <span className="font-mono bg-black/20 px-1.5 py-0.5 rounded font-bold">ACHAR20</span>
                </p>
                
                <Link href="/products" onClick={closePopup}>
                  <Button variant="secondary" className="w-full font-bold group h-9 sm:h-10 text-sm sm:text-base">
                    Shop Now
                    <ArrowRight className="ml-2 h-3.5 w-3.5 sm:h-4 sm:w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
