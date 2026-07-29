import Breadcrumb from '../components/Breadcrumb'
import { services, waLink } from '../data/menuData'
import { BoxIcon, BuffetIcon, CoffeeIcon, TrayIcon, UsersIcon } from '../components/icons'

const iconMap = {
  buffet: BuffetIcon,
  tray: TrayIcon,
  box: BoxIcon,
  users: UsersIcon,
  coffee: CoffeeIcon,
}

export default function Layanan() {
  return (
    <div>
      <Breadcrumb current="Layanan Event" />

      <section className="mx-auto max-w-3xl px-6 pb-12 pt-8 text-center">
        <h1 className="font-display text-4xl font-bold text-primary">Layanan Kami</h1>
        <p className="mx-auto mt-4 max-w-xl text-text-muted">
          ARFA Catering melayani berbagai format penyajian sesuai kebutuhan acara Anda, dari
          resepsi pernikahan hingga rapat kantor.
        </p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-20 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = iconMap[service.icon]
          return (
            <div
              key={service.title}
              className="flex flex-col rounded-2xl bg-surface p-6 shadow-card"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-primary">
                {service.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-text-muted">
                {service.desc}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {service.suitableFor.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-primary/20 px-3 py-1 text-xs font-medium text-primary"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </section>

      <section className="bg-primary/10">
        <div className="mx-auto max-w-3xl px-6 py-16 text-center">
          <h2 className="font-display text-2xl font-bold text-primary md:text-3xl">
            Butuh Layanan yang Sesuai Acara Anda?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-text-muted">
            Ceritakan kebutuhan acara Anda dan tim kami akan membantu memilih format layanan
            serta paket menu yang paling pas.
          </p>
          <a
            href={waLink('Halo, saya ingin konsultasi layanan catering untuk acara saya')}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center rounded-full bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-dark"
          >
            Konsultasi via WhatsApp
          </a>
        </div>
      </section>
    </div>
  )
}
