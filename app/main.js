// StatAtlas — a national statistics site. Hash-routed single page app:
// #/ home, #/country/<slug>, #/indicators, #/indicator/<id>,
// #/compare, #/rankings, #/sources. All data lives in data.js; all charts
// are inline SVG from charts.js. Nothing loads over the network.

import { COUNTRIES, INDICATORS, YEARS, countryBySlug, indicatorById, formatValue, rankOf } from './data.js';
import { lineChart, barChart, hbarRows } from './charts.js';

const app = document.getElementById('app');
const searchInput = document.getElementById('site-search');

const NAV = [
  ['#/', 'Home'],
  ['#/indicators', 'Indicators'],
  ['#/compare', 'Compare'],
  ['#/rankings', 'Rankings'],
  ['#/sources', 'Sources & methods'],
];

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function nav(active) {
  return `<nav class="topnav" aria-label="Sections">${NAV.map(([href, label]) =>
    `<a href="${href}" class="${href === active ? 'active' : ''}">${label}</a>`).join('')}</nav>`;
}

function statCard(indicator, country) {
  const v = country.values[indicator.id];
  return `<div class="stat-card">
    <div class="stat-label"><a href="#/indicator/${indicator.id}">${indicator.name}</a></div>
    <div class="stat-value">${formatValue(indicator, v)}</div>
    <div class="stat-meta">${indicator.unit} · ${indicator.year} · rank #${rankOf(country, indicator.id)} of ${COUNTRIES.length}</div>
  </div>`;
}

function countryCard(c) {
  const pop = indicatorById('population'), gdp = indicatorById('gdp'), life = indicatorById('lifeExpectancy');
  return `<article class="country-card" data-name="${esc(c.name.toLowerCase())} ${esc(c.region.toLowerCase())}">
    <a class="country-head" href="#/country/${c.slug}"><span class="flag" aria-hidden="true">${c.flag}</span>
      <span><span class="country-name">${c.name}</span><span class="country-region">${c.region} · Capital ${c.capital}</span></span></a>
    <dl class="mini-stats">
      <div><dt>Population</dt><dd>${formatValue(pop, c.values.population)}</dd></div>
      <div><dt>GDP</dt><dd>${formatValue(gdp, c.values.gdp)}</dd></div>
      <div><dt>Life expectancy</dt><dd>${formatValue(life, c.values.lifeExpectancy)}</dd></div>
    </dl>
    <a class="card-link" href="#/country/${c.slug}">Full profile →</a>
  </article>`;
}

function viewHome() {
  const worldPop = COUNTRIES.reduce((s, c) => s + c.values.population, 0);
  const worldGdp = COUNTRIES.reduce((s, c) => s + c.values.gdp, 0);
  const topPop = [...COUNTRIES].sort((a, b) => b.values.population - a.values.population).slice(0, 5);
  const topGdp = [...COUNTRIES].sort((a, b) => b.values.gdp - a.values.gdp).slice(0, 5);
  const popInd = indicatorById('population'), gdpInd = indicatorById('gdp');
  const lifeInd = indicatorById('lifeExpectancy');
  const longestLived = [...COUNTRIES].sort((a, b) => b.values.lifeExpectancy - a.values.lifeExpectancy).slice(0, 5);
  return `
  <section class="hero">
    <p class="eyebrow">National statistics · 12 countries · 10 indicators</p>
    <h1>Every country’s numbers,<br>in one place.</h1>
    <p class="lede">Population, economy, health, education and climate — real figures from the
    World Bank, the United Nations, the ILO and the ITU, explained in plain language and updated to 2024.</p>
    <div class="hero-stats">
      <div><strong>${worldPop.toLocaleString('en-US', { maximumFractionDigits: 0 })} m</strong><span>people covered</span></div>
      <div><strong>$${worldGdp.toFixed(1)} tn</strong><span>combined GDP</span></div>
      <div><strong>10</strong><span>indicators tracked</span></div>
      <div><strong>2015–2024</strong><span>ten-year trends</span></div>
    </div>
  </section>
  <section class="section">
    <div class="section-head"><h2>Browse countries</h2>
      <label class="filter">Filter <input id="country-filter" type="search" placeholder="Type a country or region…" aria-label="Filter countries"></label>
    </div>
    <div class="country-grid" id="country-grid">${COUNTRIES.map(countryCard).join('')}</div>
    <p class="empty-note" id="no-match" hidden>No country matches that search. Try a region such as “Europe” or “Asia”.</p>
  </section>
  <section class="section two-col">
    <div class="panel">
      <h2>Largest populations</h2>
      ${hbarRows(topPop.map((c) => ({ slug: c.slug, name: c.name, value: c.values.population, display: formatValue(popInd, c.values.population) })), { unit: 'million' })}
      <a class="more-link" href="#/indicator/population">See the full population ranking →</a>
    </div>
    <div class="panel">
      <h2>Largest economies</h2>
      ${hbarRows(topGdp.map((c) => ({ slug: c.slug, name: c.name, value: c.values.gdp, display: formatValue(gdpInd, c.values.gdp) })), { unit: 'US$ tn', color: '#0e7490' })}
      <a class="more-link" href="#/indicator/gdp">See the full GDP ranking →</a>
    </div>
  </section>
  <section class="section">
    <div class="panel">
      <h2>Longest lives</h2>
      <p class="panel-note">Life expectancy at birth, ${lifeInd.year}. Japan leads the twelve countries by more than five years over the United States.</p>
      ${hbarRows(longestLived.map((c) => ({ slug: c.slug, name: c.name, value: c.values.lifeExpectancy, display: formatValue(lifeInd, c.values.lifeExpectancy) })), { unit: 'years', color: '#15803d' })}
      <a class="more-link" href="#/indicator/lifeExpectancy">See the full life expectancy ranking →</a>
    </div>
  </section>
  <section class="section">
    <h2>What you can do here</h2>
    <div class="feature-grid">
      <a class="feature" href="#/indicators"><strong>Browse indicators</strong><span>Ten measures explained in plain language, each with a ranking of all twelve countries.</span></a>
      <a class="feature" href="#/compare"><strong>Compare countries</strong><span>Put up to three countries side by side on every indicator at once.</span></a>
      <a class="feature" href="#/rankings"><strong>Rankings table</strong><span>Sort every country by any indicator and see who leads and who trails.</span></a>
      <a class="feature" href="#/sources"><strong>Check the sources</strong><span>Every figure names its source and year, so you can verify it yourself.</span></a>
    </div>
  </section>`;
}

function viewCountry(slug) {
  const c = countryBySlug(slug);
  if (!c) return `<section class="section"><h1>Country not found</h1><p>We track twelve countries. <a href="#/">Browse them all</a>.</p></section>`;
  const popChange = ((c.popSeries[9] / c.popSeries[0] - 1) * 100);
  const gdpChange = ((c.gdpSeries[9] / c.gdpSeries[0] - 1) * 100);
  const rows = INDICATORS.map((ind) => `<tr>
      <th scope="row"><a href="#/indicator/${ind.id}">${ind.name}</a></th>
      <td class="num">${formatValue(ind, c.values[ind.id])}</td>
      <td>${ind.unit}</td><td class="num">#${rankOf(c, ind.id)} of ${COUNTRIES.length}</td>
      <td>${ind.year}</td><td>${ind.source}</td></tr>`).join('');
  return `
  <section class="crumbs"><a href="#/">Countries</a> / ${c.name}</section>
  <section class="country-hero">
    <span class="flag big" aria-hidden="true">${c.flag}</span>
    <div><h1>${c.name}</h1><p class="lede">${c.summary}</p>
    <p class="meta-line">${c.region} · Capital: ${c.capital} · Figures for ${Math.max(...INDICATORS.map((i) => i.year))} unless stated</p></div>
  </section>
  <section class="section"><h2>Key indicators</h2>
    <div class="stat-grid">${INDICATORS.map((ind) => statCard(ind, c)).join('')}</div>
  </section>
  <section class="section two-col">
    <div class="panel"><h2>Population, 2015–2024</h2>
      <p class="panel-note">${popChange >= 0 ? '+' : ''}${popChange.toFixed(1)}% over ten years. Source: UN World Population Prospects 2024.</p>
      ${lineChart({ labels: YEARS.map(String), values: c.popSeries, title: `Population of ${c.name} 2015 to 2024`, unit: 'million' })}
    </div>
    <div class="panel"><h2>GDP, 2015–2024</h2>
      <p class="panel-note">${gdpChange >= 0 ? '+' : ''}${gdpChange.toFixed(1)}% over ten years, in current US dollars. Source: World Bank.</p>
      ${barChart({ labels: YEARS.map((y) => String(y).slice(2)), values: c.gdpSeries, title: `GDP of ${c.name} 2015 to 2024`, unit: 'US$ trillion', color: '#0e7490' })}
    </div>
  </section>
  <section class="section"><h2>All indicators for ${c.name}</h2>
    <div class="table-wrap"><table class="data-table">
      <thead><tr><th>Indicator</th><th class="num">Value</th><th>Unit</th><th class="num">Rank</th><th>Year</th><th>Source</th></tr></thead>
      <tbody>${rows}</tbody></table></div>
    <p class="fine">Figures are rounded. <a href="#/sources">See sources and methods</a>.</p>
  </section>
  <section class="section"><h2>Compare ${c.name} with others</h2>
    <p><a class="btn" href="#/compare?a=${c.slug}&b=china&c=india">Compare ${c.name} against China and India →</a></p></section>`;
}

function viewIndicators() {
  return `<section class="section"><h1>Indicators</h1>
  <p class="lede">Ten measures, each with a plain-language explanation, its latest year and its source. Pick one to see every country ranked.</p>
  <div class="indicator-list">${INDICATORS.map((ind) => {
    const top = [...COUNTRIES].sort((a, b) => b.values[ind.id] - a.values[ind.id])[0];
    return `<a class="indicator-row" href="#/indicator/${ind.id}">
      <span class="ind-name">${ind.name}</span>
      <span class="ind-desc">${ind.short}</span>
      <span class="ind-top">Highest: <strong>${top.name}</strong> — ${formatValue(ind, top.values[ind.id])}</span>
      <span class="ind-year">${ind.year} · ${ind.source}</span></a>`;
  }).join('')}</div></section>`;
}

function viewIndicator(id) {
  const ind = indicatorById(id);
  if (!ind) return `<section class="section"><h1>Indicator not found</h1><p><a href="#/indicators">Browse all indicators</a>.</p></section>`;
  const sorted = [...COUNTRIES].sort((a, b) => b.values[ind.id] - a.values[ind.id]);
  const median = sorted[Math.floor(sorted.length / 2)].values[ind.id];
  return `<section class="crumbs"><a href="#/indicators">Indicators</a> / ${ind.name}</section>
  <section class="section"><h1>${ind.name}</h1>
  <p class="lede">${ind.short}</p>
  <p class="meta-line">Unit: ${ind.unit} · Latest year: ${ind.year} · Source: ${ind.source} · Median of the twelve countries: ${formatValue(ind, median)}</p>
  <div class="panel"><h2>Ranking of all twelve countries</h2>
  ${barChart({ labels: sorted.map((c) => c.name.split(' ')[0]), values: sorted.map((c) => c.values[ind.id]), title: `${ind.name} by country`, unit: ind.unit, color: '#0b5fa5' })}
  </div>
  <div class="table-wrap"><table class="data-table">
  <thead><tr><th>Rank</th><th>Country</th><th class="num">Value</th><th>Unit</th></tr></thead>
  <tbody>${sorted.map((c, i) => `<tr><td class="num">${i + 1}</td>
    <td><a href="#/country/${c.slug}">${c.flag} ${c.name}</a></td>
    <td class="num"><strong>${formatValue(ind, c.values[ind.id])}</strong></td><td>${ind.unit}</td></tr>`).join('')}</tbody></table></div>
  <p class="fine">Figures are rounded. <a href="#/sources">See sources and methods</a>.</p></section>`;
}

function viewCompare(query) {
  const params = new URLSearchParams(query);
  const picked = [params.get('a'), params.get('b'), params.get('c')].filter(Boolean);
  const defaults = ['united-states', 'china', 'india'];
  const sel = [0, 1, 2].map((i) => picked[i] || defaults[i]);
  const chosen = sel.map((s) => countryBySlug(s)).filter(Boolean);
  const options = (current) => COUNTRIES.map((c) =>
    `<option value="${c.slug}" ${c.slug === current ? 'selected' : ''}>${c.name}</option>`).join('');
  const selects = [0, 1, 2].map((i) => `<label class="compare-pick">Country ${i + 1}
    <select data-slot="${i}">${options(sel[i])}</select></label>`).join('');
  const rows = INDICATORS.map((ind) => `<tr><th scope="row"><a href="#/indicator/${ind.id}">${ind.name}</a></th>
    ${chosen.map((c) => `<td class="num"><strong>${formatValue(ind, c.values[ind.id])}</strong></td>`).join('')}
    <td>${ind.unit}</td></tr>`).join('');
  const gdpInd = indicatorById('gdp');
  return `<section class="section"><h1>Compare countries</h1>
  <p class="lede">Pick up to three countries and see every indicator side by side. Change a pick and the table updates.</p>
  <form class="compare-form" id="compare-form">${selects}</form>
  <div class="compare-heads">${chosen.map((c) => `<div class="compare-head"><span class="flag">${c.flag}</span><a href="#/country/${c.slug}">${c.name}</a></div>`).join('')}</div>
  <div class="panel"><h2>GDP, US$ trillion (${gdpInd.year})</h2>
  ${barChart({ labels: chosen.map((c) => c.name), values: chosen.map((c) => c.values.gdp), title: 'GDP comparison', unit: 'US$ trillion', color: '#0e7490', highlight: chosen.findIndex((c) => c.values.gdp === Math.max(...chosen.map((x) => x.values.gdp))) })}
  </div>
  <div class="table-wrap"><table class="data-table">
  <thead><tr><th>Indicator</th>${chosen.map((c) => `<th class="num">${c.name}</th>`).join('')}<th>Unit</th></tr></thead>
  <tbody>${rows}</tbody></table></div>
  <p class="fine">Figures are rounded. <a href="#/sources">See sources and methods</a>.</p></section>`;
}

function viewRankings(query) {
  const params = new URLSearchParams(query);
  const indId = indicatorById(params.get('indicator')) ? params.get('indicator') : 'gdpPerCapita';
  const dir = params.get('dir') === 'asc' ? 'asc' : 'desc';
  const ind = indicatorById(indId);
  const sorted = [...COUNTRIES].sort((a, b) => dir === 'asc' ? a.values[ind.id] - b.values[ind.id] : b.values[ind.id] - a.values[ind.id]);
  return `<section class="section"><h1>Rankings</h1>
  <p class="lede">Every country, sorted by the indicator you choose.</p>
  <form class="rank-form" id="rank-form">
    <label>Indicator <select id="rank-indicator">${INDICATORS.map((i) =>
      `<option value="${i.id}" ${i.id === ind.id ? 'selected' : ''}>${i.name} (${i.year})</option>`).join('')}</select></label>
    <label>Order <select id="rank-dir">
      <option value="desc" ${dir === 'desc' ? 'selected' : ''}>Highest first</option>
      <option value="asc" ${dir === 'asc' ? 'selected' : ''}>Lowest first</option></select></label>
  </form>
  <div class="panel"><h2>${ind.name} — ${dir === 'desc' ? 'highest first' : 'lowest first'}</h2>
  ${barChart({ labels: sorted.map((c) => c.name.split(' ')[0]), values: sorted.map((c) => c.values[ind.id]), title: `${ind.name} ranking`, unit: ind.unit })}
  </div>
  <div class="table-wrap"><table class="data-table">
  <thead><tr><th>Rank</th><th>Country</th><th class="num">Value</th><th>Unit</th><th>Region</th></tr></thead>
  <tbody>${sorted.map((c, i) => `<tr><td class="num">${i + 1}</td>
    <td><a href="#/country/${c.slug}">${c.flag} ${c.name}</a></td>
    <td class="num"><strong>${formatValue(ind, c.values[ind.id])}</strong></td><td>${ind.unit}</td><td>${c.region}</td></tr>`).join('')}</tbody></table></div></section>`;
}

function viewSources() {
  return `<section class="section"><h1>Sources &amp; methods</h1>
  <p class="lede">StatAtlas is an independent reference site. It is not affiliated with any
  government or statistical office. Every figure names its source and year so you can check it.</p>
  <h2>Where the figures come from</h2>
  <div class="table-wrap"><table class="data-table">
  <thead><tr><th>Indicator</th><th>Source</th><th>Year</th></tr></thead>
  <tbody>${INDICATORS.map((i) => `<tr><td>${i.name}</td><td>${i.source}</td><td>${i.year}</td></tr>`).join('')}</tbody></table></div>
  <h2>How the figures are handled</h2>
  <ul class="methods">
    <li>Figures are rounded for readability: populations to one decimal place in millions, GDP to two decimals in trillions, money to the nearest dollar.</li>
    <li>GDP is in current US dollars, as the World Bank reports it — not adjusted for purchasing power.</li>
    <li>Life expectancy, schooling and internet use are the latest published year for each source; most are 2023, the rest 2024.</li>
    <li>Nigeria’s 2024 GDP in dollars fell sharply after the naira was floated and devalued; the underlying economy grew, the dollar figure did not.</li>
    <li>Population and GDP trends run 2015–2024 and come from the same sources as the headline figures.</li>
  </ul>
  <h2>About this site</h2>
  <p>StatAtlas covers twelve countries chosen for size and variety: the ten largest economies and populations, plus Canada and Australia. The site is a static set of files — it works offline, on a desktop and on a phone, with no tracking and no network requests. Data last reviewed 26 November 2026.</p>
  <p><a href="#/">Back to the home page →</a></p></section>`;
}

function render() {
  const hash = location.hash || '#/';
  const [pathPart, query = ''] = hash.slice(2).split('?');
  const parts = pathPart.split('/').filter(Boolean);
  let html = '';
  let active = '#/';
  if (parts.length === 0) { html = viewHome(); }
  else if (parts[0] === 'country') { html = viewCountry(parts[1]); active = '#/'; }
  else if (parts[0] === 'indicators') { html = viewIndicators(); active = '#/indicators'; }
  else if (parts[0] === 'indicator') { html = viewIndicator(parts[1]); active = '#/indicators'; }
  else if (parts[0] === 'compare') { html = viewCompare(query); active = '#/compare'; }
  else if (parts[0] === 'rankings') { html = viewRankings(query); active = '#/rankings'; }
  else if (parts[0] === 'sources') { html = viewSources(); active = '#/sources'; }
  else { html = `<section class="section"><h1>Page not found</h1><p><a href="#/">Back to the home page</a>.</p></section>`; }
  app.innerHTML = nav(active) + html;
  window.scrollTo(0, 0);
  wirePage();
}

function wirePage() {
  const filter = document.getElementById('country-filter');
  if (filter) {
    filter.addEventListener('input', () => {
      const q = filter.value.trim().toLowerCase();
      let visible = 0;
      document.querySelectorAll('.country-card').forEach((card) => {
        const hit = !q || card.dataset.name.includes(q);
        card.style.display = hit ? '' : 'none';
        if (hit) visible++;
      });
      document.getElementById('no-match').hidden = visible !== 0;
    });
  }
  const compareForm = document.getElementById('compare-form');
  if (compareForm) {
    compareForm.addEventListener('change', () => {
      const vals = [...compareForm.querySelectorAll('select')].map((s) => s.value);
      location.hash = `#/compare?a=${vals[0]}&b=${vals[1]}&c=${vals[2]}`;
    });
  }
  const rankForm = document.getElementById('rank-form');
  if (rankForm) {
    rankForm.addEventListener('change', () => {
      const ind = document.getElementById('rank-indicator').value;
      const dir = document.getElementById('rank-dir').value;
      location.hash = `#/rankings?indicator=${ind}&dir=${dir}`;
    });
  }
}

searchInput.addEventListener('input', () => {
  const q = searchInput.value.trim().toLowerCase();
  if (!q) return;
  const match = COUNTRIES.find((c) => c.name.toLowerCase().includes(q) || c.region.toLowerCase().includes(q));
  if (match && !location.hash.startsWith('#/country/')) {
    const grid = document.getElementById('country-grid');
    if (grid) {
      document.querySelectorAll('.country-card').forEach((card) => {
        card.style.display = card.dataset.name.includes(q) ? '' : 'none';
      });
      document.getElementById('no-match').hidden = document.querySelectorAll('.country-card:not([style*="none"])').length !== 0;
    }
  }
});
searchInput.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return;
  const q = searchInput.value.trim().toLowerCase();
  const match = COUNTRIES.find((c) => c.name.toLowerCase().includes(q));
  if (match) location.hash = `#/country/${match.slug}`;
});

window.addEventListener('hashchange', render);
render();
