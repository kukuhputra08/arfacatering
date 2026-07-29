import { kambingGuling, waLink } from '../../data/menuData'
import kambingImg from '../../images/kambingGuling.png'
import { CalendarIcon, StarIcon } from '../icons'

export default function KambingGulingSection() {
  const highlights = kambingGuling.menuPilihan.slice(0, 4)

  return (
    <section className="bg-primary/10">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center">
        <div>
          <span className="inline-block rounded-full bg-accent px-4 py-1 text-xs font-semibold text-text">
            PREMIUM SELECTION
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold text-primary md:text-4xl">
            Menu Andalan Kambing Guling
          </h2>
          <p className="mt-4 leading-relaxed text-text-muted">
            Sajian istimewa yang menjadi primadona di setiap perayaan. Daging kambing muda
            pilihan yang dipanggang sempurna dengan bumbu rempah rahasia ARFA Catering,
            menghasilkan tekstur empuk dan rasa yang meresap hingga ke dalam.
          </p>

          <div className="mt-6 rounded-2xl bg-surface p-6 shadow-card">
            <h3 className="font-display font-bold text-primary">Pilihan Pelengkap:</h3>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-text-muted">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <StarIcon className="h-4 w-4 flex-shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <a
            href={waLink('Halo, saya ingin konsultasi paket Kambing Guling ARFA Catering')}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-dark"
          >
            <CalendarIcon className="h-4 w-4" />
            Jadwalkan Konsultasi
          </a>
        </div>

        <div className="overflow-hidden rounded-2xl shadow-card">
          <img
            src={kambingImg}
            alt="Kambing Guling ARFA Catering"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}
