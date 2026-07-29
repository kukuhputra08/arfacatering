import { Link } from 'react-router-dom'
import { business } from '../data/menuData'
import { MapPinIcon, PhoneIcon } from './icons'

const quickLinks = [
  { label: 'Tentang Kami', href: '/#about' },
  { label: 'Menu Buffet', href: '/menu' },
  { label: 'Layanan Event', href: '/layanan' },
  { label: 'Galeri Foto', href: '/galeri' },
  { label: 'Hubungi Kami', href: '/#contact' },
]

export default function Footer() {
  return (
    <footer id="contact" className="bg-primary/10">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-12">
        <div>
          <h3 className="font-display text-xl font-bold text-primary">
            {business.name.toUpperCase()}
          </h3>
          <p className="mt-4 text-sm text-text-muted leading-relaxed">
            Tradisi Kelezatan Keluarga. Melayani pesanan catering buffet, gubug, dan acara
            spesial Anda.
          </p>
        </div>

        <div>
          <h4 className="font-display text-lg font-bold text-primary">Tautan Cepat</h4>
          <ul className="mt-4 space-y-2">
            {quickLinks.map((link) => (
              <li key={link.href}>
                {link.href.startsWith('/#') ? (
                  <a href={link.href} className="text-sm text-text-muted underline hover:text-primary">
                    {link.label}
                  </a>
                ) : (
                  <Link to={link.href} className="text-sm text-text-muted underline hover:text-primary">
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg font-bold text-primary">Hubungi Kami</h4>
          <ul className="mt-4 space-y-3 text-sm text-text-muted">
            <li className="flex items-start gap-2">
              <MapPinIcon className="w-5 h-5 flex-shrink-0 text-primary" />
              {business.address}
            </li>
            {business.phones.map((phone) => (
              <li key={phone} className="flex items-center gap-2">
                <PhoneIcon className="w-5 h-5 flex-shrink-0 text-primary" />
                {phone}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-primary/10">
        <p className="max-w-7xl mx-auto px-6 py-6 text-center text-sm text-text-muted">
          © {new Date().getFullYear()} {business.name}. Tradisi Kelezatan Keluarga.
        </p>
      </div>
    </footer>
  )
}
