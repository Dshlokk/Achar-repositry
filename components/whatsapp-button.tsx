'use client'

import { MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { defaultSettings } from '@/lib/data'

export function WhatsAppButton() {
  return (
    <motion.a
      href={`https://wa.me/${defaultSettings.whatsappNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="h-7 w-7" />
    </motion.a>
  )
}
