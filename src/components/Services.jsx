import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const services = [
  {
    title: "Peeling Acne / Rejuve",
    description: "Perawatan pengelupasan kulit aman untuk mengatasi jerawat meradang dan meremajakan sel kulit mati."
  },
  {
    title: "Treatment Newbie Paket",
    description: "Paket perawatan wajah lengkap yang ramah di kantong, dirancang khusus untuk pertama kali kunjungan."
  },
  {
    title: "I2PL (Intense Pulsed Light)",
    description: "Terapi berbasis cahaya untuk mencerahkan, meratakan warna kulit, dan memudarkan noda hitam."
  },
  {
    title: "Inject Acne",
    description: "Tindakan penyuntikan langsung pada titik jerawat aktif untuk meredakan peradangan secara cepat."
  },
  {
    title: "Inject Vitamin C",
    description: "Injeksi nutrisi vitamin C murni untuk meningkatkan daya tahan tubuh sekaligus mencerahkan kulit dari dalam."
  }
]

const Services = () => {
  return (
    <section id="services" className="py-24 bg-brand-pink/5">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-rose">Layanan Unggulan Kami</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Berbagai pilihan perawatan kulit yang dirancang khusus untuk memenuhi kebutuhan estetika Anda.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="border-none shadow-sm hover:shadow-md transition-shadow duration-300 rounded-2xl overflow-hidden group">
              <div className="h-2 bg-brand-pink group-hover:bg-brand-rose transition-colors"></div>
              <CardHeader>
                <CardTitle className="text-brand-rose group-hover:translate-x-1 transition-transform">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 text-base">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
