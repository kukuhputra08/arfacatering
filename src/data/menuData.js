export const business = {
  name: 'ARFA Catering',
  address: 'Jl. Teuku Umar No. 7B, Tuban',
  phones: ['081330774332', '081333001113', '081850605886'],
  whatsappPrimary: '6285233133572', // format internasional utk link wa.me
}

export const waLink = (message) =>
  `https://wa.me/${business.whatsappPrimary}?text=${encodeURIComponent(message)}`

// Paket buffet per tingkat harga. Tiap tingkat punya Paket A & Paket B.
export const buffetTiers = [
  {
    price: '35K',
    priceLabel: 'Rp 35.000',
    packages: {
      A: {
        main: ['Nasi Putih', 'Sate', 'Ca Brokoli Ayam Daging', 'Gurami Asem Manis', 'Oseng Daun Pepaya', 'Krupuk'],
        drinks: ['Es Manado', 'Jus', 'Sinom', 'Air Mineral'],
        gubug: ['Bakso', 'Martabak', 'Lontong Kikil'],
      },
      B: {
        main: ['Nasi Putih', 'Nasi Goreng Jawa', 'Sate', 'Becek', 'Oseng Buncis Ati Ampela', 'Kakap Asam Manis', 'Sambal Goreng Kentang Puyuh', 'Krupuk'],
        drinks: ['Jus', 'Sinom', 'Es Buah', 'Air Mineral'],
        gubug: ['Bakso', 'Lontong Kikil', 'Martabak'],
      },
    },
  },
  {
    price: '40K',
    priceLabel: 'Rp 40.000',
    packages: {
      A: {
        main: ['Nasi Putih', 'Nasi Goreng Ayam', 'Sate', 'Ca Lidah Paprika', 'Gurami Asam Manis', 'Asem-asem Tulang+Daging', 'Sambal Goreng Hati Telur Puyuh', 'Krupuk'],
        drinks: ['Jus', 'Sinom', 'Es Puter', 'Air Mineral'],
        gubug: ['Bakso', 'Lontong Kikil', 'Galantin'],
      },
      B: {
        main: ['Nasi Putih', 'Nasi Goreng Sosis', 'Becek Daging', 'Sate', 'Ca Brokoli Ayam Jamur', 'Kakap Asam Manis', 'Sambal Goreng Hati Telur Puyuh', 'Ampela Telur Puyuh', 'Krupuk'],
        drinks: ['Jus', 'Sinom', 'Es Buah', 'Air Mineral'],
        gubug: ['Bakso', 'Tahu Campur', 'Martabak', 'Galantin'],
      },
    },
  },
  {
    price: '45K',
    priceLabel: 'Rp 45.000',
    packages: {
      A: {
        main: ['Nasi Putih', 'Nasi Goreng Seafood', 'Asem-asem Tulang+Daging', 'Gurami Asam Manis', 'Ca Daging Cabe Merah Hijau', 'Sambal Goreng Hati Telur Puyuh', 'Krupuk'],
        drinks: ['Jus', 'Sinom', 'Es Kacang Merah', 'Es Puter', 'Air Mineral'],
        gubug: ['Tahu Campur', 'Bakso', 'Martabak', 'Bubur'],
      },
      B: {
        main: ['Nasi Putih', 'Nasi Goreng Sosis', 'Becek Daging Iga', 'Sate', 'Ca Lidah Paprika', 'Gurami Asam Sayur', 'Ayam Pedas Manis', 'Krupuk'],
        drinks: ['Jus', 'Sinom', 'Es Manado', 'Aneka Buah', 'Air Mineral'],
        gubug: ['Bakso', 'Tahu Campur', 'Martabak', 'Galantin'],
      },
    },
  },
  {
    price: '50K',
    priceLabel: 'Rp 50.000',
    packages: {
      A: {
        main: ['Nasi Putih', 'Nasi Goreng Seafood', 'Asem-asem Tulang+Daging', 'Udang Tempura', 'Gurami Asam Manis', 'Cap Jay Seafood', 'Ca Daging Cabe Merah Hijau', 'Ayam Saos Tiram', 'Krupuk'],
        drinks: ['Jus', 'Sinom', 'Es Kacang Merah', 'Es Buah', 'Es Puter', 'Air Mineral'],
        gubug: ['Lontong Kikil', 'Bakso', 'Tahu Campur', 'Bubur'],
      },
      B: {
        main: ['Nasi Putih', 'Nasi Goreng Sosis', 'Becek Daging Iga', 'Sate', 'Ca Lidah Paprika', 'Udang Pedas Manis', 'Gurami Asam Manis', 'Udang Tempura', 'Cap Jay Jamur Manis', 'Krupuk'],
        drinks: ['Jus', 'Sinom', 'Es Manado', 'Es Puter', 'Air Mineral'],
        gubug: ['Bakso', 'Tahu Campur', 'Lontong Cap Gomeh', 'Bubur'],
      },
    },
  },
  {
    price: '60K',
    priceLabel: 'Rp 60.000',
    packages: {
      A: {
        main: ['Nasi Putih', 'Nasi Goreng Seafood', 'Asem-Asem Tulang+Daging', 'Sate', 'Udang Tempura', 'Gurami Asam Manis', 'Ca Daging Cabe Merah Hijau', 'Sambal Goreng Hati Telur Puyuh', 'Cap Jay Bakso Jamur', 'Krupuk'],
        drinks: ['Sinom', 'Jus', 'Es Puter', 'Es Manado', 'Aneka Buah', 'Air Mineral'],
        gubug: ['Lontong Kikil', 'Tahu Campur', 'Sosis Bakar', 'Kabab', 'Bubur'],
      },
      B: {
        main: ['Nasi Putih', 'Nasi Goreng Bakso Sosis', 'Becek Daging Iga', 'Sate', 'Ca Brokoli Ayam Jamur', 'Gurami Asam Manis', 'Ca Lidah Paprika', 'Sambal Goreng Hati Telur Puyuh', 'Ayam Saos Tiram', 'Krupuk'],
        drinks: ['Sinom', 'Jus', 'Es Kacang Merah', 'Es Puter', 'Aneka Buah', 'Air Mineral'],
        gubug: ['Bakso', 'Tahu Bakar', 'Iga Bakar', 'Sosis Bakar', 'Bubur', 'Galantin', 'Martabak'],
      },
    },
  },
]

export const kambingGuling = {
  price: 'Rp 2.500.000',
  unit: '/ekor',
  menuPilihan: [
    'Nasi Krawu', 'Nasi Sate', 'Aneka Sate (sapi, ayam, bakso, kikil)',
    'Sup Ayam Jamur Es', 'Sup Iga', 'Mie Ayam', 'Putu', 'Sosis Bakar',
    'Serabi', 'Siomay', 'Soto Babat', 'Lontong Cap Gomeh',
  ],
}

export const gubugDesa = [
  {
    key: 'A',
    price: '35K',
    items: ['Nasi Jagung', 'Ulas-ulas Panggang', 'Dadar Jagung', 'Babat Jagung', 'Gurami Asem Ayam', 'Udang Tempura', 'Cumi Pedas Manis', 'Nasi Padang', 'Jajan Pasar', 'Aneka Sate', 'Aneka Asem Bandeng', 'Sup Ayam Jamur Es'],
  },
  {
    key: 'B',
    price: '35K',
    items: ['Nasi Jagung', 'Becek Menthog', 'Oseng Babat', 'Dadar Jagung', 'Oseng Belut', 'Oseng Daun Pepaya', 'Peyek'],
  },
  {
    key: 'C',
    price: '35K',
    items: ['Sayur Asem', 'Babat Goreng', 'Ikan Asin', 'Sambal Terong Teri', 'Botok/Pepes', 'Belut Goreng', 'Peyek'],
  },
]

export const services = [
  {
    icon: 'buffet',
    title: 'Prasmanan Buffet',
    desc: 'Meja buffet lengkap dengan chafing dish hangat dan penataan menu yang rapi, jadi pusat perhatian di setiap resepsi.',
    suitableFor: ['Pernikahan', 'Syukuran', 'Khitanan'],
  },
  {
    icon: 'tray',
    title: 'Piring Terbang',
    desc: 'Hidangan disajikan langsung ke meja tamu oleh pramusaji terlatih kami, memberi kesan formal dan eksklusif.',
    suitableFor: ['Resepsi Formal', 'Acara VIP'],
  },
  {
    icon: 'box',
    title: 'Nasi Kotak',
    desc: 'Paket nasi kotak dengan menu lengkap, dikemas rapi dan higienis, praktis dibagikan ke banyak tamu sekaligus.',
    suitableFor: ['Rapat', 'Pengajian', 'Takziah'],
  },
  {
    icon: 'users',
    title: 'Meeting Package',
    desc: 'Paket konsumsi lengkap untuk kebutuhan rapat dan acara kantor, mulai dari makan siang hingga snack box.',
    suitableFor: ['Meeting Kantor', 'Seminar', 'Workshop'],
  },
  {
    icon: 'coffee',
    title: 'Coffee Break',
    desc: 'Sajian kudapan dan minuman ringan untuk mengisi jeda acara agar tamu tetap nyaman dan bersemangat.',
    suitableFor: ['Seminar', 'Pelatihan', 'Gathering'],
  },
]

export const testimonials = [
  { name: 'Bu Sari', event: 'Resepsi Pernikahan', quote: 'Rasa masakannya selalu konsisten enak, tamu banyak yang nanya cateringnya dari mana.', rating: 5 },
  { name: 'Pak Herman', event: 'Acara Kantor', quote: 'Pelayanan cepat dan tepat waktu, pas banget buat acara meeting kantor.', rating: 5 },
  { name: 'Bu Wulan', event: 'Syukuran', quote: 'Menunya variatif, harga sesuai sama porsi dan kualitasnya.', rating: 5 },
]
