import { useState } from 'react'
import Breadcrumb from '../components/Breadcrumb'
import PriceTabs from '../components/menu/PriceTabs'
import PackageCard from '../components/menu/PackageCard'
import KambingGulingSection from '../components/menu/KambingGulingSection'
import GubugDesaSection from '../components/menu/GubugDesaSection'
import OrderForm from '../components/menu/OrderForm'
import { buffetTiers } from '../data/menuData'
import paketAImg from '../images/FotoPaketA.png'
import paketBImg from '../images/fotopaketB.png'

export default function Menu() {
  const [activeTier, setActiveTier] = useState(0)
  const tier = buffetTiers[activeTier]

  return (
    <div>
      <Breadcrumb current="Menu" />

      <section className="mx-auto max-w-3xl px-6 pb-12 pt-8 text-center">
        <h1 className="font-display text-4xl font-bold text-primary">Paket Menu Prasmanan</h1>
        <p className="mx-auto mt-4 max-w-xl text-text-muted">
          Pilihan menu buffet lezat dengan citarasa nusantara yang autentik, disajikan
          secara profesional untuk menyempurnakan acara spesial Anda.
        </p>

        <div className="mt-8">
          <PriceTabs tiers={buffetTiers} activeIndex={activeTier} onSelect={setActiveTier} />
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-8 px-6 pb-20 md:grid-cols-2">
        <PackageCard title="Paket A" tier={tier} pkg={tier.packages.A} image={paketAImg} />
        <PackageCard title="Paket B" tier={tier} pkg={tier.packages.B} image={paketBImg} />
      </section>

      <KambingGulingSection />
      <GubugDesaSection />
      <OrderForm />
    </div>
  )
}
