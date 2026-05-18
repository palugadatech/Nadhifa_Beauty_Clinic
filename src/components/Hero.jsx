import React from 'react'
import { Button } from '@/components/ui/button'
import { MessageCircle } from 'lucide-react'

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-brand-pink/20 to-white pt-20">
      <div className="container px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-center lg:text-left">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-brand-rose">
              Nadhifa Beauty Clinic
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 font-medium">
              Pancarkan Pesona Alami Kulitmu Bersama Kami
            </p>
            <p className="text-gray-500 max-w-xl mx-auto lg:mx-0 text-lg leading-relaxed">
              Solusi kecantikan terpercaya di Bandung dengan pelayanan profesional dan hasil yang memuaskan. 
              Konsultasikan kebutuhan kulitmu hari ini dengan para ahli kami.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <Button 
                variant="whatsapp" 
                size="lg"
                className="group h-14 px-8 text-lg"
                onClick={() => window.open('https://wa.me/6282116880002', '_blank')}
              >
                <MessageCircle className="mr-2 h-6 w-6 fill-current" />
                Hubungi Kami via WhatsApp
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="h-14 px-8 text-lg"
                onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })}
              >
                Lihat Layanan
              </Button>
            </div>
          </div>
          
          <div className="relative hidden lg:block">
            <div className="relative z-10 w-full aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&q=80&w=1000" 
                alt="Professional Skincare Treatment" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative background for image */}
            <div className="absolute -top-10 -right-10 w-full h-full bg-brand-pink/30 rounded-[3rem] -z-10 rotate-3"></div>
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-brand-rose/20 rounded-full blur-3xl -z-10 animate-pulse"></div>
          </div>
        </div>
      </div>
      
      {/* Background Decorative elements */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-brand-pink/30 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-pink/20 rounded-full blur-3xl -z-10"></div>
    </section>
  )
}

export default Hero
