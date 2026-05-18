import React from 'react'
import { Instagram, MapPin, Clock, Phone } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-white pt-24 pb-12 border-t border-brand-pink/20">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6 lg:col-span-1">
            <h3 className="text-2xl font-bold text-brand-rose">Nadhifa Beauty Clinic</h3>
            <p className="text-gray-500 leading-relaxed">
              Klinik kecantikan pilihan di Bandung untuk pancarkan pesona alami kulitmu dengan perawatan profesional dan aman.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://www.instagram.com/nadifaclinicsurapati" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-brand-pink/20 flex items-center justify-center text-brand-rose hover:bg-brand-rose hover:text-white transition-all"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-lg font-bold text-gray-900">Kontak & Alamat</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-gray-500">
                <MapPin className="h-5 w-5 text-brand-rose shrink-0" />
                <span>Jl. Anggrek Boulevard No.8, Pasirlayung, Kec. Cibeunying Kidul, Kota Bandung, Jawa Barat 40192.</span>
              </li>
              <li className="flex gap-3 text-gray-500">
                <Phone className="h-5 w-5 text-brand-rose shrink-0" />
                <span>+62 821-1688-0002</span>
              </li>
            </ul>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-lg font-bold text-gray-900">Jam Operasional</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-gray-500">
                <Clock className="h-5 w-5 text-brand-rose shrink-0" />
                <div>
                  <p>Senin - Minggu</p>
                  <p className="font-medium text-brand-rose">Buka mulai pukul 10.00</p>
                </div>
              </li>
              <li className="text-gray-500">
                <p className="text-sm italic">*Fasilitas: Toilet & Akses Kursi Roda tersedia.</p>
              </li>
            </ul>
          </div>
          
          <div className="lg:col-span-1 h-64 rounded-2xl overflow-hidden border border-brand-pink/20 shadow-inner bg-brand-pink/5">
             {/* Simple Map Embed Placeholder or actual iframe */}
             <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.9123456789!2d107.6345678!3d-6.8912345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwNTMnMjguNCJTIDEwN8KwMzgnMDQuNCJF!5e0!3m2!1sen!2sid!4v1234567890" 
               width="100%" 
               height="100%" 
               style={{ border: 0 }} 
               allowFullScreen="" 
               loading="lazy"
               title="Nadhifa Beauty Clinic Location"
             ></iframe>
          </div>
        </div>
        
        <div className="pt-12 border-t border-brand-pink/10 text-center text-gray-400 text-sm">
          <p>© 2026 Nadhifa Beauty Clinic. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
