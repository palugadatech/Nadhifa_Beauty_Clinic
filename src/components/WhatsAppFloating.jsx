import React from 'react'
import { MessageCircle } from 'lucide-react'

const WhatsAppFloating = () => {
  return (
    <a
      href="https://wa.me/6282116880002"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center group"
      aria-label="Contact on WhatsApp"
    >
      <MessageCircle className="h-7 w-7 fill-current" />
      <span className="absolute right-full mr-4 bg-white text-gray-800 px-4 py-2 rounded-lg text-sm font-semibold shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
        Hubungi Kami via WhatsApp
      </span>
    </a>
  )
}

export default WhatsAppFloating
