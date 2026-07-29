import { waLink } from '../../data/menuData'
import { CartIcon, CheckIcon, ForkKnifeIcon } from '../icons'

export default function PackageCard({ title, tier, pkg, image }) {
  const menuUtama = pkg.main.slice(0, -1)
  const pelengkap = pkg.main.slice(-1)

  return (
    <div className="overflow-hidden rounded-2xl bg-surface shadow-card">
      <div className="aspect-[4/3]">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>

      <div className="p-6">
        <h3 className="font-display text-xl font-bold text-primary">{title}</h3>
        <hr className="mt-4 border-black/10" />

        <div className="mt-4">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-accent">
            <ForkKnifeIcon className="h-4 w-4" />
            MENU UTAMA
          </div>
          <ul className="mt-3 space-y-1.5 text-sm text-text">
            {menuUtama.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-sm bg-primary" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4">
          <div>
            <div className="text-xs font-semibold tracking-wide text-accent">PELENGKAP</div>
            <ul className="mt-2 space-y-1.5 text-sm text-text-muted">
              {pelengkap.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckIcon className="h-4 w-4 flex-shrink-0 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-xs font-semibold tracking-wide text-accent">MINUMAN</div>
            <ul className="mt-2 space-y-1.5 text-sm text-text-muted">
              {pkg.drinks.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckIcon className="h-4 w-4 flex-shrink-0 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <a
          href={waLink(`Halo, saya ingin memesan ${title} (${tier.price}), kira-kira bisa menanyakan terlebih dahulu?`)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-primary py-3 font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
        >
          <CartIcon className="h-4 w-4" />
          Pesan Sekarang
        </a>
      </div>
    </div>
  )
}
