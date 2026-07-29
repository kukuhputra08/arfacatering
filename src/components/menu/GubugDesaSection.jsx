import { gubugDesa } from '../../data/menuData'

export default function GubugDesaSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 text-center">
      <div className="flex items-center justify-center gap-4">
        <span className="h-px w-12 bg-primary/30" />
        <h2 className="font-display text-3xl font-bold text-primary">Gubug Desa</h2>
        <span className="h-px w-12 bg-primary/30" />
      </div>
      <p className="mt-4 text-text-muted">
        Sentuhan tradisional untuk menambah kehangatan suasana. Harga Rp 35.000/porsi.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {gubugDesa.map((gubug) => (
          <div key={gubug.key} className="rounded-2xl border border-primary/10 bg-surface p-6">
            <span className="inline-block rounded-full border border-primary/20 px-4 py-1 text-xs font-semibold text-primary">
              Gubug {gubug.key}
            </span>
            <ul className="mt-4 space-y-2 text-sm text-text-muted">
              {gubug.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
