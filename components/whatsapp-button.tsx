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
    <div className="fixed bottom-6 left-6 z-50 flex flex-col items-start gap-2">
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: -20, scale: 0.5 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -20, scale: 0.5 }}
            className="bg-white text-foreground px-4 py-2 rounded-2xl shadow-xl border border-border text-sm font-medium relative"
          >
            Chat with us on WhatsApp!
            <div className="absolute -bottom-1.5 left-6 w-3 h-3 bg-white border-b border-r border-border rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>
      
      <motion.a
        href={`https://wa.me/${defaultSettings.whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="relative w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl transition-shadow group"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Chat on WhatsApp"
      >
        {/* Pulse Effect */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" />
        
        <MessageCircle className="h-8 w-8 relative z-10" />
        
        {/* Notification Dot */}
        <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 border-2 border-white rounded-full" />
      </motion.a>
    </div>
  )
}
