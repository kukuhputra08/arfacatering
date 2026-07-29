import { CheckBadgeIcon, ForkKnifeIcon } from './icons'

const features = [
  {
    icon: CheckBadgeIcon,
    title: 'Bahan Premium',
    desc: 'Hanya menggunakan bahan segar pilihan terbaik setiap harinya.',
  },
  {
    icon: ForkKnifeIcon,
    title: 'Rasa Otentik',
    desc: 'Resep keluarga turun temurun yang kaya akan rempah nusantara.',
  },
]

export default function About() {
  return (
    <section id="about" className="max-w-7xl mx-auto px-6 py-20 md:py-28">
      <div className="grid md:grid-cols-2 gap-14 items-center">
        <div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary">
            Menyajikan Rasa, Merawat Tradisi
          </h2>

          <p className="mt-6 text-text-muted leading-relaxed">
            ARFA Catering lahir dari dedikasi untuk menghadirkan hidangan berkualitas
            premium dengan cita rasa otentik rumahan. Kami percaya bahwa setiap acara besar
            berhak mendapatkan jamuan yang tidak hanya mengenyangkan, tetapi juga membekas
            di hati para tamu.
          </p>
          <p className="mt-4 text-text-muted leading-relaxed">
            Dengan pengalaman bertahun-tahun melayani berbagai skala acara di wilayah
            Tuban, tim profesional kami mengutamakan kebersihan, ketepatan waktu, dan
            pelayanan yang ramah.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-8">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title}>
                <Icon className="w-8 h-8 text-primary" />
                <h3 className="mt-3 font-display font-bold text-lg">{title}</h3>
                <p className="mt-1 text-sm text-text-muted">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div
          role="img"
          aria-label="Hidangan ARFA Catering"
          className="relative rounded-2xl overflow-hidden shadow-card aspect-[4/5] bg-cover bg-center bg-gradient-to-br from-accent-light/40 to-primary/10"
          style={{ backgroundImage: "url('/images/nasi-kuning.png')" }}
        />
      </div>
    </section>
  )
}
