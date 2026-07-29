import { useState } from 'react'
import Breadcrumb from '../components/Breadcrumb'
import galleryItems from '../data/galleryData'

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null)

  return (
    <div>
      <Breadcrumb current="Galeri Foto" />

      <section className="mx-auto max-w-3xl px-6 pb-12 pt-8 text-center">
        <h1 className="font-display text-4xl font-bold text-primary">Galeri Foto</h1>
        <p className="mx-auto mt-4 max-w-xl text-text-muted">
          Dokumentasi hidangan dan momen dari berbagai acara yang telah kami layani. Arahkan
          kursor atau ketuk foto untuk melihat penjelasan singkat.
        </p>
      </section>

      <section className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-6 pb-24 sm:grid-cols-3 md:grid-cols-4">
        {galleryItems.map((item, index) => {
          const isActive = activeIndex === index
          return (
            <button
              key={item.title}
              type="button"
              onClick={() => setActiveIndex(isActive ? null : index)}
              className="group relative aspect-square overflow-hidden rounded-2xl text-left"
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div
                className={
                  'absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/10 to-transparent p-4 transition-opacity duration-300 ' +
                  (isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100')
                }
              >
                <h3 className="font-display text-sm font-bold text-white md:text-base">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-snug text-white/80 md:text-sm">{item.desc}</p>
              </div>
            </button>
          )
        })}
      </section>
    </div>
  )
}
