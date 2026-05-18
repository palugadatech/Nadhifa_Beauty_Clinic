import React from 'react'

const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-square rounded-2xl bg-brand-pink/30 overflow-hidden shadow-2xl">
               <img 
                 src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=1000" 
                 alt="Nadhifa Beauty Clinic Interior" 
                 className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
               />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-brand-rose/10 rounded-2xl -z-10"></div>
          </div>
          
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-rose">Tentang Nadhifa Beauty Clinic</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed text-lg">
              <p>
                Nadhifa Beauty Clinic adalah klinik kecantikan terpercaya di Bandung yang berfokus pada kesehatan kulit dan estetika. Kami menghadirkan konsep baru yang lebih estetik, tenang, dan nyaman untuk setiap pasien.
              </p>
              <p>
                Didukung oleh tim dokter ahli seperti <strong>dr. Ardeliana</strong>, kami berkomitmen memberikan pelayanan yang ramah, informatif, dan higienis. Kami memastikan setiap peralatan yang digunakan adalah steril dan menggunakan <em>one-time use gloves</em> untuk menjamin keamanan Anda.
              </p>
              <p>
                Kenyamanan Anda adalah prioritas kami. Nikmati suasana <em>ambience</em> yang menenangkan saat Anda melakukan perawatan bersama kami.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
