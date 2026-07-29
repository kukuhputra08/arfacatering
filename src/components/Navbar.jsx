import { useState } from 'react'
import { Link } from 'react-router-dom'
import { business, waLink } from '../data/menuData'
import logo from '../images/logo.jpg'
import { MenuIcon, XIcon } from './icons'

const navLinks = [
  { label: 'Tentang Kami', href: '/#about' },
  { label: 'Menu Buffet', href: '/menu' },
  { label: 'Layanan Event', href: '/layanan' },
  { label: 'Galeri Foto', href: '/galeri' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const renderLink = (link, className) =>
    link.href.startsWith('/#') ? (
      <a key={link.href} href={link.href} className={className} onClick={() => setIsOpen(false)}>
        {link.label}
      </a>
    ) : (
      <Link key={link.href} to={link.href} className={className} onClick={() => setIsOpen(false)}>
        {link.label}
      </Link>
    )

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-bg/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link
          to="/"
          onClick={() => setIsOpen(false)}
          className="flex items-center gap-2.5 font-display text-xl font-bold text-primary"
        >
          <img src={logo} alt={business.name} className="h-10 w-10 rounded-full object-cover" />
          {business.name.toUpperCase()}
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-text md:flex">
          {navLinks.map((link) => renderLink(link, 'hover:text-primary transition-colors'))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={waLink('Halo, saya ingin memesan catering ARFA Catering')}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark sm:inline-flex"
          >
            Order Now
          </a>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Buka menu navigasi"
            aria-expanded={isOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-primary md:hidden"
          >
            {isOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav className="border-t border-black/5 bg-bg px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4 text-sm font-medium text-text">
            {navLinks.map((link) => renderLink(link, 'hover:text-primary transition-colors'))}
            <a
              href={waLink('Halo, saya ingin memesan catering ARFA Catering')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 font-semibold text-white transition-colors hover:bg-primary-dark"
            >
              Order Now
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
