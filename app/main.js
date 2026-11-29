// DataNusa router: hash routes, one page per route. Forms on the site do not
// reload the page — submitting one rewrites the hash, so the address bar always
// shows the page you are on and every page can be linked to.
//
//   #/                     dashboard
//   #/indicators           indicator directory (q, cat)
//   #/indicator/<slug>     one indicator, six-year trend
//   #/provinces            province table (q, pulau, urut)
//   #/province/<slug>      one province vs the national average
//   #/compare              two provinces side by side (a, b)
//   #/about                about the data
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { dashboard, indicatorsPage, indicatorPage, provincesPage, provincePage, comparePage, aboutPage, missing } from './views.js';

const app = document.getElementById('app');

function route() {
  const raw = location.hash.replace(/^#/, '') || '/';
  const [pathPart, queryPart] = raw.split('?');
  const params = new URLSearchParams(queryPart || '');
  const path = pathPart || '/';
  let html;
  let title = 'DataNusa — Statistik Indonesia';

  const indicatorMatch = path.match(/^\/indicator\/([^/]+)$/);
  const provinceMatch = path.match(/^\/province\/([^/]+)$/);

  if (path === '/') {
    html = dashboard();
  } else if (path === '/indicators') {
    html = indicatorsPage(params);
  } else if (indicatorMatch) {
    html = indicatorPage(decodeURIComponent(indicatorMatch[1]));
    title = `${documentTitleOf(html)} | DataNusa`;
  } else if (path === '/provinces') {
    html = provincesPage(params);
    title = 'Provinsi | DataNusa';
  } else if (provinceMatch) {
    html = provincePage(decodeURIComponent(provinceMatch[1]));
    title = `${documentTitleOf(html)} | DataNusa`;
  } else if (path === '/compare') {
    html = comparePage(params);
    title = 'Bandingkan provinsi | DataNusa';
  } else if (path === '/about') {
    html = aboutPage();
    title = 'Tentang DataNusa | DataNusa';
  } else {
    html = missing(`Alamat “${path}” tidak ada di situs ini.`);
    title = 'Tidak ditemukan | DataNusa';
  }

  window.__shotReady = false;
  app.innerHTML = html;
  document.title = title;
  window.scrollTo(0, 0);
  bindForms();
  window.__shotReady = true;
}

function documentTitleOf(html) {
  const m = html.match(/<h1>(.*?)<\/h1>/);
  return m ? m[1].replace(/<[^>]+>/g, '') : 'DataNusa';
}

// Forms rewrite the hash instead of reloading: the page state stays linkable.
function bindForms() {
  for (const form of app.querySelectorAll('form')) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const query = new URLSearchParams();
      for (const [key, value] of data.entries()) {
        if (value !== '' && value !== 'Semua') query.set(key, value);
      }
      const base = location.hash.split('?')[0] || '#/';
      const next = query.toString() ? `${base}?${query}` : base;
      if (next === location.hash) route();
      else location.hash = next;
    });
  }
}

window.addEventListener('hashchange', route);
route();
