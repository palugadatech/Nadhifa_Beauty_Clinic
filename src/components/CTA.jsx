import React from 'react'
import { Button } from '@/components/ui/button'
import { MessageCircle } from 'lucide-react'

const CTA = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-brand-pink/20 -z-10"></div>
      <div className="container px-4 md:px-6 mx-auto text-center relative">
        <div className="max-w-3xl mx-auto space-y-8 p-12 rounded-[3rem] bg-white/40 backdrop-blur-md border border-white/50 shadow-xl">
          <h2 className="text-3xl md:text-5xl font-bold text-brand-rose leading-tight">
            Siap Miliki Kulit Sehat, Cerah, dan Glowing?
          </h2>
          <p className="text-xl text-gray-600">
            Hubungi Kami Sekarang dan Dapatkan Promo Menarik Bulan Ini!
          </p>
          <div className="flex justify-center pt-4">
            <Button 
              variant="whatsapp" 
              size="lg" 
              className="h-16 px-12 text-lg rounded-full shadow-[0_0_20px_rgba(37,211,102,0.4)] hover:shadow-[0_0_30px_rgba(37,211,102,0.6)] transition-all duration-500 scale-105 hover:scale-110"
              onClick={() => window.open('https://wa.me/6282116880002', '_blank')}
            >
              <MessageCircle className="mr-3 h-6 w-6 fill-current" />
              Booking via WhatsApp
            </Button>
          </div>
        </div>
      </div>
      
      {/* Decorative Glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-pink/40 rounded-full blur-[100px] -z-10 opacity-50"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-rose/20 rounded-full blur-[100px] -z-10 opacity-50"></div>
    </section>
  )
}

export default CTA
