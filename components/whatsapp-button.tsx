'use client'

import { MessageCircle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { defaultSettings } from '@/lib/data'
import { useState, useEffect } from 'react'

export function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false)

  useEffect(() => {
    // Show tooltip after 3 seconds
    const timer = setTimeout(() => {
      setShowTooltip(true)
    }, 3000)

    // Hide tooltip after 8 seconds
    const hideTimer = setTimeout(() => {
      setShowTooltip(false)
    }, 11000)

    return () => {
      clearTimeout(timer)
      clearTimeout(hideTimer)
    }
  }, [])

  return (
    <div className="fixed bottom-4 sm:bottom-6 left-4 sm:left-6 z-50 flex flex-col items-start gap-2 max-w-[calc(100vw-2rem)]">
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: -20, scale: 0.5 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -20, scale: 0.5 }}
            className="bg-white text-foreground px-3 py-1.5 sm:px-4 sm:py-2 rounded-2xl shadow-xl border border-border text-xs sm:text-sm font-medium relative whitespace-nowrap"
          >
            Chat with us!
            <div className="absolute -bottom-1.5 left-4 sm:left-6 w-3 h-3 bg-white border-b border-r border-border rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>
      
      <motion.a
        href={`https://wa.me/${defaultSettings.whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="relative w-12 h-12 sm:w-16 sm:h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl transition-shadow group"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Chat on WhatsApp"
      >
        {/* Pulse Effect */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" />
        
        <MessageCircle className="h-6 w-6 sm:h-8 sm:w-8 relative z-10" />
        
        {/* Notification Dot */}
        <span className="absolute top-0.5 right-0.5 w-3 h-3 sm:w-4 sm:h-4 bg-red-500 border-2 border-white rounded-full" />
      </motion.a>
    </div>
  )
}
