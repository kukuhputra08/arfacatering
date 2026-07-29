import { useState } from 'react'
import { waLink } from '../../data/menuData'

const initialForm = {
  name: '',
  phone: '',
  date: '',
  portion: 'Di bawah 100 Porsi',
  message: '',
}

const inputClass =
  'mt-1.5 w-full rounded-md border border-black/10 px-3.5 py-2.5 text-sm text-text focus:outline-none focus:ring-2 focus:ring-primary/30'

export default function OrderForm() {
  const [form, setForm] = useState(initialForm)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const text = [
      'Halo, saya ingin memesan catering ARFA Catering.',
      `Nama: ${form.name}`,
      `Nomor WhatsApp: ${form.phone}`,
      form.date && `Tanggal Acara: ${form.date}`,
      `Perkiraan Porsi: ${form.portion}`,
      form.message && `Pesan: ${form.message}`,
    ]
      .filter(Boolean)
      .join('\n')
    window.open(waLink(text), '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="mx-auto max-w-2xl px-6 pb-24">
      <div className="rounded-2xl bg-surface p-8 shadow-card md:p-10">
        <h2 className="text-center font-display text-2xl font-bold text-primary">
          Mulai Pesanan Anda
        </h2>
        <p className="mt-2 text-center text-sm text-text-muted">
          Isi form di bawah ini dan tim kami akan segera menghubungi Anda untuk
          mendiskusikan detail acara.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-text">Nama Lengkap</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Contoh: Budi Santoso"
                required
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text">Nomor WhatsApp</label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="0812xxxxxxx"
                required
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-text">Tanggal Acara</label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text">Perkiraan Porsi</label>
              <select
                name="portion"
                value={form.portion}
                onChange={handleChange}
                className={inputClass}
              >
                <option>Di bawah 100 Porsi</option>
                <option>100 - 300 Porsi</option>
                <option>300 - 500 Porsi</option>
                <option>Di atas 500 Porsi</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text">
              Pesan / Keterangan Tambahan
            </label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={4}
              placeholder="Ceritakan sedikit tentang acara Anda..."
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-primary py-3.5 font-semibold text-white transition-colors hover:bg-primary-dark"
          >
            Kirim Permintaan
          </button>
        </form>
      </div>
    </section>
  )
}
