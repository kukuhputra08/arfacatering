import { Link } from 'react-router-dom'
import { waLink } from '../data/menuData'
import { ChatIcon } from './icons'

export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-6 pt-6">
      <div className="relative overflow-hidden rounded-2xl">
        <div
          className="absolute inset-0 bg-cover bg-center bg-gradient-to-br from-accent-light/50 to-primary/10"
          style={{ backgroundImage: "url('/images/hero-buffet.png')" }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/80 to-bg/10" />
        </div>

        <div className="relative px-6 md:px-12 py-20 md:py-28">
          <div className="max-w-xl">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary leading-tight">
              Sajian Istimewa untuk Momen Berharga Anda
            </h1>
            <p className="mt-6 text-text-muted text-base md:text-lg leading-relaxed">
              Tradisi kelezatan keluarga yang dihadirkan dalam setiap hidangan. Kami siap
              melayani acara pernikahan, khitanan, syukuran, dan berbagai momen spesial Anda
              di Tuban dan sekitarnya.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={waLink('Halo, saya ingin memesan catering ARFA Catering')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-6 py-3.5 text-white font-semibold shadow-float hover:brightness-95 transition"
              >
                <ChatIcon className="w-5 h-5" />
                Pesan via WhatsApp
              </a>
              <Link
                to="/menu"
                className="inline-flex items-center rounded-full border-2 border-primary px-6 py-3.5 text-primary font-semibold hover:bg-primary hover:text-white transition-colors"
              >
                Lihat Menu
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
