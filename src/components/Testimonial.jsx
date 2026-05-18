import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Star } from 'lucide-react'

const testimonials = [
  {
    name: "Riyan",
    rating: 5,
    comment: "Menurut aku treatment disini paling worth it, harganya affordable, pelayananya good, treatmentnya juga best dengan harga murah!✨. Thanks juga buat dr. Ardeliana yang sangat informatif..."
  },
  {
    name: "Renia",
    rating: 5,
    comment: "Seneng banget perawatan disini, affordable, ambience nya nyaman, aku juga pakai produk yang disarankan, Rangkaian acne dari Nadfaskin dan alhamdulillah cocok..."
  },
  {
    name: "Selly",
    rating: 5,
    comment: "First time treatment paket newbie disini worth it bgt, resepsionistnya ramah, terapisnya ramah banget... makasih ya tth terapis udh bantu treatment..."
  },
  {
    name: "NH Majuraya",
    rating: 5,
    comment: "New concept, lbh estetik dan calming banget suasananya.. udh dari 2020 sampe skrg ga pernah lewat sama bombastis promonya.. tetep konsisten yaa..."
  }
]

const Testimonial = () => {
  return (
    <section id="testimonials" className="py-24 bg-brand-pink/10">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-rose">Apa Kata Mereka?</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Rating 4.9 dari 731 ulasan di Google Maps. Kepercayaan pasien adalah prioritas kami.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((t, index) => (
            <Card key={index} className="border-none shadow-sm rounded-2xl bg-white/80 backdrop-blur-sm">
              <CardContent className="p-8 space-y-4">
                <div className="flex gap-1 text-yellow-400">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>
                <blockquote className="text-gray-700 italic text-lg leading-relaxed">
                  "{t.comment}"
                </blockquote>
                <div className="pt-4 border-t border-brand-pink/20">
                  <p className="font-bold text-brand-rose">{t.name}</p>
                  <p className="text-sm text-gray-500">Verified Patient</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonial
