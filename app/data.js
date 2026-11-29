// DataNusa — the figures behind the site. All figures are Indonesia's national
// statistics as published by Badan Pusat Statistik (BPS) for 2019–2024, rounded
// for display; each indicator names its source and reference year on its page.
// Provincial figures are BPS 2024 estimates, rounded. Nothing here is fetched:
// the whole site runs from these files alone.

export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];

// Each indicator: a series per year, the latest value, and where it comes from.
export const INDICATORS = [
  {
    slug: 'penduduk',
    name: 'Jumlah Penduduk',
    category: 'Demografi',
    unit: 'juta jiwa',
    value: 281.6,
    year: 2024,
    source: 'BPS — Hasil Sensus & Proyeksi Penduduk',
    blurb: 'Penduduk Indonesia bertambah sekitar 2,9 juta jiwa setiap tahun. Pulau Jawa menampung lebih dari separuh penduduk, sementara Papua dan Maluku paling jarang penduduknya.',
    series: [268.1, 270.2, 272.5, 275.8, 278.7, 281.6],
  },
  {
    slug: 'pdb',
    name: 'Produk Domestik Bruto (PDB)',
    category: 'Ekonomi',
    unit: 'Rp triliun',
    value: 22139,
    year: 2024,
    source: 'BPS — PDB Atas Dasar Harga Berlaku',
    blurb: 'Nilai seluruh barang dan jasa yang dihasilkan Indonesia dalam setahun. PDB naik hampir 40% sejak 2019, didorong konsumsi rumah tangga dan industri pengolahan.',
    series: [15833, 15434, 16970, 19588, 20892, 22139],
  },
  {
    slug: 'pertumbuhan-ekonomi',
    name: 'Pertumbuhan Ekonomi',
    category: 'Ekonomi',
    unit: '% per tahun',
    value: 5.03,
    year: 2024,
    source: 'BPS — Pertumbuhan Ekonomi Tahunan',
    blurb: 'Laju pertumbuhan ekonomi tahunan. Ekonomi sempat terkontraksi 2,07% pada 2020 saat pandemi, lalu pulih dan tumbuh stabil di atas 5% sejak 2022.',
    series: [5.02, -2.07, 3.7, 5.31, 5.05, 5.03],
  },
  {
    slug: 'pdb-per-kapita',
    name: 'PDB per Kapita',
    category: 'Ekonomi',
    unit: 'US$',
    value: 4925,
    year: 2024,
    source: 'BPS — PDB per Kapita',
    blurb: 'Rata-rata nilai ekonomi yang dihasilkan per penduduk. Angka ini naik dari US$4.196 pada 2019, meski sempat turun pada 2020.',
    series: [4196, 3870, 4349, 4784, 4919, 4925],
  },
  {
    slug: 'inflasi',
    name: 'Inflasi',
    category: 'Ekonomi',
    unit: '% year-on-year',
    value: 1.57,
    year: 2024,
    source: 'BPS — Indeks Harga Konsumen',
    blurb: 'Kenaikan harga barang dan jasa dalam setahun. Inflasi 2024 sebesar 1,57% adalah yang terendah dalam enam tahun terakhir, setelah sempat 5,51% pada 2022.',
    series: [2.72, 1.68, 1.87, 5.51, 2.61, 1.57],
  },
  {
    slug: 'pengangguran',
    name: 'Tingkat Pengangguran Terbuka',
    category: 'Sosial',
    unit: '% angkatan kerja',
    value: 4.91,
    year: 2024,
    source: 'BPS — Survei Angkatan Kerja Nasional, Agustus 2024',
    blurb: 'Pangsa angkatan kerja yang tidak bekerja dan sedang mencari pekerjaan. Pengangguran turun dari puncak 7,07% pada 2020 menjadi 4,91% pada Agustus 2024.',
    series: [5.28, 7.07, 6.49, 5.86, 5.45, 4.91],
  },
  {
    slug: 'kemiskinan',
    name: 'Tingkat Kemiskinan',
    category: 'Sosial',
    unit: '% penduduk',
    value: 8.57,
    year: 2024,
    source: 'BPS — Survei Sosial Ekonomi Nasional, September 2024',
    blurb: 'Pangsa penduduk dengan pengeluaran di bawah garis kemiskinan. Sekitar 24,1 juta penduduk masih miskin pada September 2024, turun dari 9,22% pada 2019.',
    series: [9.22, 9.78, 9.71, 9.57, 9.36, 8.57],
  },
  {
    slug: 'ipm',
    name: 'Indeks Pembangunan Manusia',
    category: 'Sosial',
    unit: 'skala 0–100',
    value: 75.02,
    year: 2024,
    source: 'BPS — Indeks Pembangunan Manusia',
    blurb: 'Ukuran gabungan kesehatan, pendidikan, dan standar hidup layak. IPM Indonesia naik 3,1 poin sejak 2019 dan masuk kategori tinggi sejak 2023.',
    series: [71.92, 71.94, 72.29, 73.37, 74.39, 75.02],
  },
  {
    slug: 'harapan-hidup',
    name: 'Angka Harapan Hidup',
    category: 'Sosial',
    unit: 'tahun',
    value: 73.9,
    year: 2024,
    source: 'BPS — Angka Harapan Hidup saat Lahir',
    blurb: 'Rata-rata usia yang diperkirakan dapat dicapai bayi yang lahir pada tahun tersebut. Harapan hidup naik hampir tiga tahun sejak 2019.',
    series: [71.2, 71.4, 71.5, 71.9, 73.2, 73.9],
  },
  {
    slug: 'gini',
    name: 'Rasio Gini',
    category: 'Sosial',
    unit: 'skala 0–1',
    value: 0.379,
    year: 2024,
    source: 'BPS — Distribusi Pengeluaran, September 2024',
    blurb: 'Ukuran ketimpangan pengeluaran penduduk: 0 berarti semua sama, 1 berarti satu orang menguasai segalanya. Ketimpangan Indonesia relatif stabil di 0,379.',
    series: [0.38, 0.381, 0.381, 0.379, 0.379, 0.379],
  },
  {
    slug: 'melek-huruf',
    name: 'Angka Melek Huruf',
    category: 'Sosial',
    unit: '% penduduk 15+',
    value: 96.5,
    year: 2024,
    source: 'BPS — Statistik Pendidikan',
    blurb: 'Pangsa penduduk usia 15 tahun ke atas yang dapat membaca dan menulis. Angka ini naik dari 95,9% pada 2019 seiring meluasnya akses pendidikan dasar.',
    series: [95.9, 96.0, 96.1, 96.2, 96.4, 96.5],
  },
  {
    slug: 'pengguna-internet',
    name: 'Pengguna Internet',
    category: 'Demografi',
    unit: 'juta jiwa',
    value: 221,
    year: 2024,
    source: 'BPS & APJII — Survei Penetrasi Internet',
    blurb: 'Penduduk yang mengakses internet dalam tiga bulan terakhir. Sekitar 79% penduduk kini terhubung, naik dari 64% pada 2019.',
    series: [172, 196, 210, 215, 218, 221],
  },
];

// 38 provinces: population (millions, 2024), GRDP per capita (Rp million/year),
// poverty rate (%), HDI (2024). Figures are BPS 2024 estimates, rounded.
export const PROVINCES = [
  { slug: 'aceh', name: 'Aceh', island: 'Sumatera', population: 5.55, grdpPerCapita: 62, poverty: 14.2, hdi: 74.5 },
  { slug: 'sumatera-utara', name: 'Sumatera Utara', island: 'Sumatera', population: 15.59, grdpPerCapita: 58, poverty: 8.4, hdi: 75.1 },
  { slug: 'sumatera-barat', name: 'Sumatera Barat', island: 'Sumatera', population: 5.76, grdpPerCapita: 52, poverty: 5.9, hdi: 76.0 },
  { slug: 'riau', name: 'Riau', island: 'Sumatera', population: 6.9, grdpPerCapita: 175, poverty: 6.8, hdi: 75.7 },
  { slug: 'jambi', name: 'Jambi', island: 'Sumatera', population: 3.65, grdpPerCapita: 88, poverty: 7.3, hdi: 74.8 },
  { slug: 'sumatera-selatan', name: 'Sumatera Selatan', island: 'Sumatera', population: 9.0, grdpPerCapita: 72, poverty: 11.7, hdi: 73.3 },
  { slug: 'bengkulu', name: 'Bengkulu', island: 'Sumatera', population: 2.1, grdpPerCapita: 48, poverty: 14.2, hdi: 75.0 },
  { slug: 'lampung', name: 'Lampung', island: 'Sumatera', population: 9.4, grdpPerCapita: 52, poverty: 11.4, hdi: 72.9 },
  { slug: 'bangka-belitung', name: 'Bangka Belitung', island: 'Sumatera', population: 1.5, grdpPerCapita: 78, poverty: 4.2, hdi: 75.9 },
  { slug: 'kepulauan-riau', name: 'Kepulauan Riau', island: 'Sumatera', population: 2.3, grdpPerCapita: 185, poverty: 6.1, hdi: 79.1 },
  { slug: 'dki-jakarta', name: 'DKI Jakarta', island: 'Jawa', population: 10.6, grdpPerCapita: 322, poverty: 4.3, hdi: 84.2 },
  { slug: 'jawa-barat', name: 'Jawa Barat', island: 'Jawa', population: 49.9, grdpPerCapita: 55, poverty: 7.5, hdi: 75.6 },
  { slug: 'jawa-tengah', name: 'Jawa Tengah', island: 'Jawa', population: 38.3, grdpPerCapita: 48, poverty: 10.5, hdi: 74.2 },
  { slug: 'di-yogyakarta', name: 'DI Yogyakarta', island: 'Jawa', population: 3.8, grdpPerCapita: 48, poverty: 11.3, hdi: 81.6 },
  { slug: 'jawa-timur', name: 'Jawa Timur', island: 'Jawa', population: 41.8, grdpPerCapita: 68, poverty: 9.8, hdi: 75.4 },
  { slug: 'banten', name: 'Banten', island: 'Jawa', population: 12.4, grdpPerCapita: 68, poverty: 5.6, hdi: 78.0 },
  { slug: 'bali', name: 'Bali', island: 'Nusa Tenggara', population: 4.4, grdpPerCapita: 62, poverty: 4.2, hdi: 78.6 },
  { slug: 'nusa-tenggara-barat', name: 'Nusa Tenggara Barat', island: 'Nusa Tenggara', population: 5.6, grdpPerCapita: 42, poverty: 12.7, hdi: 72.4 },
  { slug: 'nusa-tenggara-timur', name: 'Nusa Tenggara Timur', island: 'Nusa Tenggara', population: 5.7, grdpPerCapita: 28, poverty: 19.0, hdi: 68.8 },
  { slug: 'kalimantan-barat', name: 'Kalimantan Barat', island: 'Kalimantan', population: 5.7, grdpPerCapita: 58, poverty: 7.2, hdi: 71.6 },
  { slug: 'kalimantan-tengah', name: 'Kalimantan Tengah', island: 'Kalimantan', population: 2.8, grdpPerCapita: 78, poverty: 5.0, hdi: 73.9 },
  { slug: 'kalimantan-selatan', name: 'Kalimantan Selatan', island: 'Kalimantan', population: 4.3, grdpPerCapita: 68, poverty: 4.3, hdi: 75.3 },
  { slug: 'kalimantan-timur', name: 'Kalimantan Timur', island: 'Kalimantan', population: 3.9, grdpPerCapita: 285, poverty: 6.0, hdi: 78.7 },
  { slug: 'kalimantan-utara', name: 'Kalimantan Utara', island: 'Kalimantan', population: 0.75, grdpPerCapita: 175, poverty: 6.7, hdi: 74.8 },
  { slug: 'sulawesi-utara', name: 'Sulawesi Utara', island: 'Sulawesi', population: 2.7, grdpPerCapita: 68, poverty: 7.2, hdi: 76.5 },
  { slug: 'sulawesi-tengah', name: 'Sulawesi Tengah', island: 'Sulawesi', population: 3.1, grdpPerCapita: 88, poverty: 12.4, hdi: 72.2 },
  { slug: 'sulawesi-selatan', name: 'Sulawesi Selatan', island: 'Sulawesi', population: 9.4, grdpPerCapita: 62, poverty: 8.3, hdi: 75.0 },
  { slug: 'sulawesi-tenggara', name: 'Sulawesi Tenggara', island: 'Sulawesi', population: 2.8, grdpPerCapita: 72, poverty: 11.0, hdi: 73.4 },
  { slug: 'gorontalo', name: 'Gorontalo', island: 'Sulawesi', population: 1.25, grdpPerCapita: 42, poverty: 14.9, hdi: 71.8 },
  { slug: 'sulawesi-barat', name: 'Sulawesi Barat', island: 'Sulawesi', population: 1.6, grdpPerCapita: 48, poverty: 10.9, hdi: 71.2 },
  { slug: 'maluku', name: 'Maluku', island: 'Maluku', population: 2.0, grdpPerCapita: 42, poverty: 16.4, hdi: 72.8 },
  { slug: 'maluku-utara', name: 'Maluku Utara', island: 'Maluku', population: 1.4, grdpPerCapita: 58, poverty: 6.4, hdi: 72.4 },
  { slug: 'papua-barat', name: 'Papua Barat', island: 'Papua', population: 1.2, grdpPerCapita: 125, poverty: 21.7, hdi: 66.4 },
  { slug: 'papua-barat-daya', name: 'Papua Barat Daya', island: 'Papua', population: 0.65, grdpPerCapita: 95, poverty: 18.5, hdi: 67.9 },
  { slug: 'papua', name: 'Papua', island: 'Papua', population: 1.1, grdpPerCapita: 88, poverty: 26.0, hdi: 62.3 },
  { slug: 'papua-selatan', name: 'Papua Selatan', island: 'Papua', population: 0.55, grdpPerCapita: 72, poverty: 19.8, hdi: 64.6 },
  { slug: 'papua-tengah', name: 'Papua Tengah', island: 'Papua', population: 1.35, grdpPerCapita: 78, poverty: 28.0, hdi: 63.9 },
  { slug: 'papua-pegunungan', name: 'Papua Pegunungan', island: 'Papua', population: 1.4, grdpPerCapita: 35, poverty: 33.0, hdi: 60.9 },
];

export const NATIONAL = {
  population: 281.6,
  grdpPerCapita: 78,
  poverty: 8.57,
  hdi: 75.02,
};

export const RELEASES = [
  { date: 'Nov 2025', title: 'Pertumbuhan ekonomi kuartal III-2025 tumbuh 5,04% (y-on-y)', tag: 'Ekonomi' },
  { date: 'Okt 2025', title: 'Tingkat kemiskinan Maret 2025 turun menjadi 8,47%', tag: 'Sosial' },
  { date: 'Sep 2025', title: 'IPM 2024 mencapai 75,02, naik 0,63 poin dari 2023', tag: 'Sosial' },
  { date: 'Agu 2025', title: 'Pengangguran Agustus 2025 sebesar 4,76%', tag: 'Sosial' },
  { date: 'Jul 2025', title: 'Inflasi Juni 2025 sebesar 1,92% year-on-year', tag: 'Ekonomi' },
  { date: 'Jun 2025', title: 'Jumlah penduduk pertengahan 2025 diproyeksikan 284,4 juta jiwa', tag: 'Demografi' },
];

export function indicatorBySlug(slug) {
  return INDICATORS.find((i) => i.slug === slug);
}

export function provinceBySlug(slug) {
  return PROVINCES.find((p) => p.slug === slug);
}

export function changePct(series) {
  const first = series[0];
  const last = series[series.length - 1];
  return ((last - first) / Math.abs(first)) * 100;
}
