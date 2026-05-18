import React from 'react'

const Gallery = () => {
  const images = [
    {
      url: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
      alt: "Treatment Room"
    },
    {
      url: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800",
      alt: "Skincare Products"
    },
    {
      url: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
      alt: "Facial Treatment"
    },
    {
      url: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800",
      alt: "Clinic Lobby"
    },
    {
      url: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=800",
      alt: "Dermatologist Consultation"
    },
    {
      url: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=800",
      alt: "Clinic Interior"
    }
  ]
  
  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-rose">Galeri Klinik</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Intip suasana nyaman dan fasilitas modern di Nadhifa Beauty Clinic.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, index) => (
            <div key={index} className="group relative aspect-video rounded-2xl overflow-hidden bg-brand-pink/20 border border-brand-pink/30 shadow-sm transition-all hover:shadow-lg">
              <img 
                src={img.url} 
                alt={img.alt} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-brand-rose/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-medium text-lg bg-brand-rose/40 px-4 py-2 rounded-full backdrop-blur-sm">
                  {img.alt}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
