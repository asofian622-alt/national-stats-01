// Every page of DataNusa, as HTML strings. The router in main.js swaps these
// into #app; all links are hash links so every page is reachable by a link.

import { INDICATORS, PROVINCES, NATIONAL, RELEASES, YEARS, indicatorBySlug, provinceBySlug, changePct } from './data.js';
import { fmt, signed, esc } from './format.js';
import { lineChart, barChart } from './charts.js';

const CATEGORIES = ['Semua', 'Demografi', 'Ekonomi', 'Sosial'];

// Decimals per indicator, so big round figures print without ",00".
function decFor(slug) {
  if (slug === 'gini') return 3;
  if (slug === 'pdb' || slug === 'pdb-per-kapita') return 0;
  if (slug === 'pertumbuhan-ekonomi' || slug === 'inflasi') return 2;
  return 1;
}

function kpi(indicator) {
  const delta = changePct(indicator.series);
  const up = delta >= 0;
  return `<a class="kpi" href="#/indicator/${indicator.slug}">
    <span class="kpi-label">${esc(indicator.name)}</span>
    <span class="kpi-value">${fmt(indicator.value, decFor(indicator.slug))} <small>${esc(indicator.unit)}</small></span>
    <span class="kpi-meta">${indicator.year} · <b class="${up ? 'up' : 'down'}">${signed(delta)}%</b> sejak 2019</span>
  </a>`;
}

export function dashboard() {
  const featured = ['penduduk', 'pdb', 'pertumbuhan-ekonomi', 'inflasi', 'kemiskinan', 'ipm']
    .map((s) => indicatorBySlug(s));
  const growth = indicatorBySlug('pertumbuhan-ekonomi');
  const topProvinces = [...PROVINCES].sort((a, b) => b.population - a.population).slice(0, 5);
  return `<section class="hero">
    <h1>Statistik Indonesia, <span>dalam satu tempat.</span></h1>
    <p class="lede">DataNusa menyajikan angka-angka resmi Indonesia — penduduk, ekonomi, dan kesejahteraan — dari 2019 sampai 2024, lengkap dengan sumber dan tahunnya. Jelajahi indikatornya, bandingkan antarprovinsi, dan unduh ceritanya.</p>
    <div class="hero-actions">
      <a class="btn" href="#/indicators">Lihat semua indikator</a>
      <a class="btn ghost" href="#/provinces">Bandingkan provinsi</a>
    </div>
  </section>

  <h2>Angka utama ${growth.year}</h2>
  <div class="kpi-grid">${featured.map(kpi).join('')}</div>

  <div class="two-col">
    <section class="card">
      <h2>Pertumbuhan ekonomi 2019–2024</h2>
      <p class="card-sub">Persen per tahun, BPS. Ekonomi terkontraksi pada 2020, lalu tumbuh di atas 5% tiga tahun berturut-turut.</p>
      ${lineChart(growth.series, { decimals: 2 })}
      <p class="source">Sumber: BPS — Pertumbuhan Ekonomi Tahunan, 2024</p>
    </section>
    <section class="card">
      <h2>Provinsi terpadat</h2>
      <p class="card-sub">Jumlah penduduk 2024, dalam juta jiwa.</p>
      ${barChart(topProvinces.map((p) => ({ label: p.name, value: p.population })), { decimals: 1 })}
      <p><a href="#/provinces">Lihat semua 38 provinsi →</a></p>
    </section>
  </div>

  <section class="card">
    <h2>Rilis terbaru</h2>
    <ul class="releases">
      ${RELEASES.map((r) => `<li><span class="tag">${esc(r.tag)}</span><span class="release-date">${esc(r.date)}</span><span>${esc(r.title)}</span></li>`).join('')}
    </ul>
  </section>`;
}

export function indicatorsPage(params) {
  const q = (params.get('q') || '').toLowerCase();
  const cat = params.get('cat') || 'Semua';
  const list = INDICATORS.filter((i) => {
    const okCat = cat === 'Semua' || i.category === cat;
    const okQ = !q || i.name.toLowerCase().includes(q) || i.category.toLowerCase().includes(q);
    return okCat && okQ;
  });
  return `<h1>Semua indikator</h1>
  <p class="lede">${INDICATORS.length} indikator nasional, dikelompokkan menurut tema. Klik sebuah indikator untuk melihat tren enam tahunnya, definisi, dan sumbernya.</p>
  <form class="filters" id="indicator-filters">
    <label>Cari <input type="search" name="q" value="${esc(params.get('q') || '')}" placeholder="mis. kemiskinan, PDB…" aria-label="Cari indikator"></label>
    <label>Kategori
      <select name="cat" aria-label="Kategori">${CATEGORIES.map((c) => `<option${c === cat ? ' selected' : ''}>${c}</option>`).join('')}</select>
    </label>
    <button class="btn small" type="submit">Terapkan</button>
  </form>
  <p class="count">${list.length} dari ${INDICATORS.length} indikator</p>
  <div class="indicator-list">
    ${list.length ? list.map((i) => `<a class="indicator-row" href="#/indicator/${i.slug}">
      <span class="indicator-name">${esc(i.name)}</span>
      <span class="tag">${esc(i.category)}</span>
      <span class="indicator-value">${fmt(i.value, decFor(i.slug))} ${esc(i.unit)}</span>
      <span class="indicator-year">${i.year}</span>
    </a>`).join('') : '<p class="empty">Tidak ada indikator yang cocok. Coba kata kunci lain.</p>'}
  </div>
  <p class="source">Semua angka: Badan Pusat Statistik (BPS), 2019–2024. Lihat <a href="#/about">tentang data</a>.</p>`;
}

export function indicatorPage(slug) {
  const ind = indicatorBySlug(slug);
  if (!ind) return missing(`Indikator “${esc(slug)}” tidak ditemukan.`);
  const delta = changePct(ind.series);
  const related = INDICATORS.filter((i) => i.category === ind.category && i.slug !== ind.slug).slice(0, 3);
  return `<p class="crumb"><a href="#/indicators">← Semua indikator</a></p>
  <h1>${esc(ind.name)}</h1>
  <p class="lede">${esc(ind.blurb)}</p>
  <div class="stat-hero">
    <div><span class="stat-big">${fmt(ind.value, decFor(ind.slug))}</span> <span class="stat-unit">${esc(ind.unit)}</span></div>
    <div class="stat-meta">${ind.year} · <b class="${delta >= 0 ? 'up' : 'down'}">${signed(delta)}%</b> sejak 2019 (${fmt(ind.series[0], decFor(ind.slug))} pada 2019)</div>
  </div>
  <section class="card">
    <h2>Tren ${YEARS[0]}–${YEARS[YEARS.length - 1]}</h2>
    ${lineChart(ind.series, { decimals: decFor(ind.slug) })}
    <table class="series-table">
      <thead><tr>${YEARS.map((y) => `<th>${y}</th>`).join('')}</tr></thead>
      <tbody><tr>${ind.series.map((v) => `<td>${fmt(v, decFor(ind.slug))}</td>`).join('')}</tr></tbody>
    </table>
    <p class="source">Sumber: ${esc(ind.source)}, ${ind.year}. Angka dibulatkan untuk tampilan.</p>
  </section>
  ${related.length ? `<section class="card"><h2>Indikator terkait (${esc(ind.category)})</h2>
    <ul class="related">${related.map((r) => `<li><a href="#/indicator/${r.slug}">${esc(r.name)}</a> — ${fmt(r.value, 2)} ${esc(r.unit)} (${r.year})</li>`).join('')}</ul></section>` : ''}`;
}

export function provincesPage(params) {
  const q = (params.get('q') || '').toLowerCase();
  const island = params.get('pulau') || 'Semua';
  const sort = params.get('urut') || 'penduduk';
  const islands = ['Semua', ...new Set(PROVINCES.map((p) => p.island))];
  let list = PROVINCES.filter((p) => {
    const okIsland = island === 'Semua' || p.island === island;
    const okQ = !q || p.name.toLowerCase().includes(q);
    return okIsland && okQ;
  });
  const key = { penduduk: 'population', pdrb: 'grdpPerCapita', kemiskinan: 'poverty', ipm: 'hdi' }[sort] || 'population';
  const dir = sort === 'kemiskinan' ? 1 : -1;
  list = [...list].sort((a, b) => (a[key] - b[key]) * dir);
  return `<h1>Provinsi</h1>
  <p class="lede">38 provinsi Indonesia, 2024. Urutkan menurut penduduk, PDRB per kapita, kemiskinan, atau IPM — atau bandingkan dua provinsi di <a href="#/compare">halaman perbandingan</a>.</p>
  <form class="filters" id="province-filters">
    <label>Cari <input type="search" name="q" value="${esc(params.get('q') || '')}" placeholder="mis. Jawa, Papua…" aria-label="Cari provinsi"></label>
    <label>Pulau
      <select name="pulau" aria-label="Pulau">${islands.map((i) => `<option${i === island ? ' selected' : ''}>${i}</option>`).join('')}</select>
    </label>
    <label>Urutkan
      <select name="urut" aria-label="Urutkan">
        <option value="penduduk"${sort === 'penduduk' ? ' selected' : ''}>Penduduk terbanyak</option>
        <option value="pdrb"${sort === 'pdrb' ? ' selected' : ''}>PDRB per kapita tertinggi</option>
        <option value="kemiskinan"${sort === 'kemiskinan' ? ' selected' : ''}>Kemiskinan terendah</option>
        <option value="ipm"${sort === 'ipm' ? ' selected' : ''}>IPM tertinggi</option>
      </select>
    </label>
    <button class="btn small" type="submit">Terapkan</button>
  </form>
  <p class="count">${list.length} dari 38 provinsi</p>
  <div class="table-wrap">
  <table class="data-table">
    <thead><tr><th>Provinsi</th><th>Pulau</th><th class="num">Penduduk (juta)</th><th class="num">PDRB/kapita (Rp jt)</th><th class="num">Kemiskinan (%)</th><th class="num">IPM</th></tr></thead>
    <tbody>
    ${list.length ? list.map((p) => `<tr>
      <td><a href="#/province/${p.slug}">${esc(p.name)}</a></td>
      <td>${esc(p.island)}</td>
      <td class="num">${fmt(p.population, 2)}</td>
      <td class="num">${fmt(p.grdpPerCapita)}</td>
      <td class="num">${fmt(p.poverty, 1)}</td>
      <td class="num">${fmt(p.hdi, 1)}</td>
    </tr>`).join('') : '<tr><td colspan="6" class="empty">Tidak ada provinsi yang cocok. Coba kata kunci lain.</td></tr>'}
    </tbody>
  </table>
  </div>
  <p class="source">Sumber: BPS 2024 (estimasi, dibulatkan). Rata-rata nasional: penduduk 281,6 juta · PDRB/kapita Rp 78 jt · kemiskinan 8,57% · IPM 75,02.</p>`;
}

export function provincePage(slug) {
  const p = provinceBySlug(slug);
  if (!p) return missing(`Provinsi “${esc(slug)}” tidak ditemukan.`);
  const rows = (label, value, national) => ({ label, value, national });
  const compareRows = [
    rows('Penduduk (juta)', p.population, NATIONAL.population / PROVINCES.length),
    rows('PDRB/kapita (Rp jt)', p.grdpPerCapita, NATIONAL.grdpPerCapita),
    rows('Kemiskinan (%)', p.poverty, NATIONAL.poverty),
    rows('IPM', p.hdi, NATIONAL.hdi),
  ];
  return `<p class="crumb"><a href="#/provinces">← Semua provinsi</a></p>
  <h1>${esc(p.name)}</h1>
  <p class="lede">Provinsi di ${esc(p.island)}, Indonesia. Angka 2024 dari BPS.</p>
  <div class="kpi-grid">
    <div class="kpi"><span class="kpi-label">Penduduk</span><span class="kpi-value">${fmt(p.population, 2)} <small>juta jiwa</small></span><span class="kpi-meta">Nasional: ${fmt(NATIONAL.population, 1)} juta</span></div>
    <div class="kpi"><span class="kpi-label">PDRB per kapita</span><span class="kpi-value">Rp ${fmt(p.grdpPerCapita)} <small>juta/tahun</small></span><span class="kpi-meta">Nasional: Rp ${fmt(NATIONAL.grdpPerCapita)} juta</span></div>
    <div class="kpi"><span class="kpi-label">Tingkat kemiskinan</span><span class="kpi-value">${fmt(p.poverty, 1)} <small>%</small></span><span class="kpi-meta">Nasional: ${fmt(NATIONAL.poverty, 2)}%</span></div>
    <div class="kpi"><span class="kpi-label">IPM</span><span class="kpi-value">${fmt(p.hdi, 1)}</span><span class="kpi-meta">Nasional: ${fmt(NATIONAL.hdi, 2)}</span></div>
  </div>
  <section class="card">
    <h2>${esc(p.name)} dibanding rata-rata nasional</h2>
    <p class="card-sub">Batang oranye adalah ${esc(p.name)}; batang teal adalah rata-rata nasional — untuk penduduk, rata-rata per provinsi (7,41 juta jiwa).</p>
    ${compareRows.map((r) => {
      const max = Math.max(r.value, r.national);
      const w = (v) => Math.max((v / max) * 100, 3);
      return `<div class="compare-bars">
        <span class="compare-label">${r.label}</span>
        <div class="compare-track"><div class="bar-prov" style="width:${w(r.value).toFixed(1)}%"></div><span>${fmt(r.value, r.label.includes('%') || r.label === 'IPM' ? 1 : 2)}</span></div>
        <div class="compare-track"><div class="bar-nat" style="width:${w(r.national).toFixed(1)}%"></div><span>${fmt(r.national, r.label.includes('%') || r.label === 'IPM' ? 1 : 2)}</span></div>
      </div>`;
    }).join('')}
    <p class="source">Sumber: BPS 2024 (estimasi, dibulatkan).</p>
  </section>
  <p><a class="btn" href="#/compare?a=${p.slug}">Bandingkan ${esc(p.name)} dengan provinsi lain →</a></p>`;
}

export function comparePage(params) {
  const aSlug = params.get('a') || 'jawa-barat';
  const bSlug = params.get('b') || 'dki-jakarta';
  const a = provinceBySlug(aSlug) || PROVINCES[11];
  const b = provinceBySlug(bSlug) || PROVINCES[10];
  const options = (selected) => PROVINCES.map((p) => `<option value="${p.slug}"${p.slug === selected ? ' selected' : ''}>${esc(p.name)}</option>`).join('');
  const rows = [
    { label: 'Penduduk (juta jiwa)', av: a.population, bv: b.population, d: 2 },
    { label: 'PDRB per kapita (Rp juta)', av: a.grdpPerCapita, bv: b.grdpPerCapita, d: 0 },
    { label: 'Kemiskinan (%)', av: a.poverty, bv: b.poverty, d: 1 },
    { label: 'IPM', av: a.hdi, bv: b.hdi, d: 1 },
  ];
  return `<h1>Bandingkan provinsi</h1>
  <p class="lede">Pilih dua provinsi dan lihat angka-angkanya berdampingan, 2024.</p>
  <form class="filters" id="compare-form">
    <label>Provinsi A
      <select name="a" aria-label="Provinsi A">${options(a.slug)}</select>
    </label>
    <label>Provinsi B
      <select name="b" aria-label="Provinsi B">${options(b.slug)}</select>
    </label>
    <button class="btn small" type="submit">Bandingkan</button>
  </form>
  <div class="table-wrap">
  <table class="data-table compare-table">
    <thead><tr><th>Indikator</th><th>${esc(a.name)}</th><th>${esc(b.name)}</th><th>Selisih</th></tr></thead>
    <tbody>
    ${rows.map((r) => {
      const diff = r.av - r.bv;
      const winner = r.label.includes('Kemiskinan') ? (diff < 0 ? 'A' : 'B') : (diff > 0 ? 'A' : 'B');
      return `<tr>
        <td>${r.label}</td>
        <td class="num${winner === 'A' ? ' win' : ''}">${fmt(r.av, r.d)}</td>
        <td class="num${winner === 'B' ? ' win' : ''}">${fmt(r.bv, r.d)}</td>
        <td class="num">${diff > 0 ? '+' : ''}${fmt(diff, r.d)}</td>
      </tr>`;
    }).join('')}
    </tbody>
  </table>
  </div>
  <p class="source">Angka yang dicetak tebal adalah yang lebih baik (kemiskinan lebih rendah dianggap lebih baik). Sumber: BPS 2024.</p>
  <section class="card">
    <h2>Populasi berdampingan</h2>
    ${barChart([{ label: a.name, value: a.population }, { label: b.name, value: b.population }, { label: 'Rata-rata provinsi', value: NATIONAL.population / 38 }], { decimals: 2 })}
  </section>`;
}

export function aboutPage() {
  return `<h1>Tentang DataNusa</h1>
  <p class="lede">DataNusa adalah situs statistik Indonesia yang dibuat untuk orang yang butuh angka — pelajar, jurnalis, peneliti, dan siapa pun yang penasaran dengan kondisi negeri ini.</p>
  <section class="card">
    <h2>Dari mana angkanya?</h2>
    <p>Semua angka di situs ini berasal dari <strong>Badan Pusat Statistik (BPS)</strong> — Sensus Penduduk, Survei Sosial Ekonomi Nasional, Survei Angkatan Kerja Nasional, dan publikasi PDB serta IPM — untuk tahun 2019 sampai 2024. Setiap halaman indikator mencantumkan sumber dan tahun rujukannya; angka provinsi adalah estimasi BPS 2024 yang dibulatkan untuk tampilan.</p>
    <p>DataNusa bukan situs resmi BPS dan tidak berafiliasi dengannya. Angka di sini disajikan ulang dengan desain dan penjelasan sendiri agar mudah dibaca.</p>
  </section>
  <section class="card">
    <h2>Cara memakai situs ini</h2>
    <ul class="howto">
      <li><strong>Beranda</strong> — angka utama dan tren pertumbuhan ekonomi.</li>
      <li><strong>Indikator</strong> — cari dan saring 12 indikator nasional, lalu buka detailnya untuk tren enam tahun.</li>
      <li><strong>Provinsi</strong> — tabel 38 provinsi yang bisa dicari, disaring per pulau, dan diurutkan.</li>
      <li><strong>Bandingkan</strong> — adu dua provinsi berdampingan.</li>
    </ul>
  </section>
  <section class="card">
    <h2>Privasi</h2>
    <p>Situs ini sepenuhnya statis dan offline: tidak ada pelacak, tidak ada cookie, dan tidak ada data yang dikirim ke mana pun. Semua yang Anda lihat berasal dari file situs ini sendiri.</p>
  </section>`;
}

export function missing(message) {
  return `<h1>Halaman tidak ditemukan</h1>
  <p class="lede">${message}</p>
  <p><a class="btn" href="#/">Kembali ke beranda</a></p>`;
}
