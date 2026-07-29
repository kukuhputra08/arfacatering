# ARFA Catering — Website (React + Vite + Tailwind)

Landing page satu halaman untuk ARFA Catering, Tuban. Struktur & token desain mengikuti `DESIGN.md`.

## Menjalankan project

```bash
npm install
npm run dev
```

Build production:

```bash
npm run build
```

## Struktur

```
src/
  data/menuData.js     -> semua data paket buffet, kambing guling, gubug desa, layanan
  components/          -> tiap section landing page sebagai komponen terpisah
  App.jsx              -> merangkai semua section
  index.css            -> Tailwind + sedikit custom style
```

## Yang masih perlu diisi manual
- Ganti semua placeholder foto (`/* TODO: ganti foto */`) dengan foto asli menu & dokumentasi acara
- Cek ulang nomor WhatsApp & alamat di `src/data/menuData.js`
- Testimoni masih dummy, ganti dengan testimoni pelanggan asli
# arfacatering
