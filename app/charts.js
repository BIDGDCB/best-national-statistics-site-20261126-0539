// Small SVG chart helpers for StatAtlas. No libraries: every chart is drawn
// as inline SVG from the data, so the site works with no network at all.

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step)));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const s = nice * mag;
  const start = Math.floor(min / s) * s;
  const ticks = [];
  for (let v = start; v <= max + s * 0.001; v += s) ticks.push(v);
  return { ticks, step: s };
}

function fmtTick(v) {
  if (Math.abs(v) >= 1000) return (v / 1000).toFixed(v % 1000 === 0 ? 0 : 1) + 'k';
  if (Number.isInteger(v)) return String(v);
  return v.toFixed(1);
}

export function lineChart({ labels, values, title, unit, color = '#0b5fa5', height = 220 }) {
  const W = 640, H = height, padL = 52, padR = 14, padT = 12, padB = 30;
  const min = Math.min(...values), max = Math.max(...values);
  const lo = min - (max - min) * 0.15, hi = max + (max - min) * 0.15;
  const { ticks } = niceTicks(lo, hi, 4);
  const x = (i) => padL + (i / (values.length - 1)) * (W - padL - padR);
  const y = (v) => padT + (1 - (v - lo) / (hi - lo)) * (H - padT - padB);
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const area = `${padL},${y(lo)} ` + points + ` ${x(values.length - 1).toFixed(1)},${y(lo)}`;
  const grid = ticks.map((t) =>
    `<line x1="${padL}" y1="${y(t)}" x2="${W - padR}" y2="${y(t)}" stroke="#e3e8ef" stroke-width="1"/>
     <text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="#64748b">${fmtTick(t)}</text>`).join('');
  const xlabels = labels.map((l, i) => (i % 2 === 0 || i === labels.length - 1)
    ? `<text x="${x(i)}" y="${H - 8}" text-anchor="middle" font-size="11" fill="#64748b">${l}</text>` : '').join('');
  const dots = values.map((v, i) =>
    `<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="#fff" stroke="${color}" stroke-width="2">
       <title>${labels[i]}: ${v} ${unit}</title></circle>`).join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${title}" class="chart">
    <polygon points="${area}" fill="${color}" opacity="0.10"/>
    ${grid}
    <polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
    ${dots}${xlabels}</svg>`;
}

export function barChart({ labels, values, title, unit, color = '#0b5fa5', height = 220, highlight = -1 }) {
  const W = 640, H = height, padL = 52, padR = 14, padT = 12, padB = 30;
  const max = Math.max(...values);
  const hi = max * 1.1;
  const { ticks } = niceTicks(0, hi, 4);
  const slot = (W - padL - padR) / values.length;
  const bw = Math.min(44, slot * 0.62);
  const y = (v) => padT + (1 - v / hi) * (H - padT - padB);
  const grid = ticks.map((t) =>
    `<line x1="${padL}" y1="${y(t)}" x2="${W - padR}" y2="${y(t)}" stroke="#e3e8ef" stroke-width="1"/>
     <text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="#64748b">${fmtTick(t)}</text>`).join('');
  const bars = values.map((v, i) => {
    const bx = padL + i * slot + (slot - bw) / 2;
    const isHi = i === highlight;
    return `<rect x="${bx.toFixed(1)}" y="${y(v).toFixed(1)}" width="${bw.toFixed(1)}" height="${(y(0) - y(v)).toFixed(1)}" rx="3"
      fill="${isHi ? '#f59e0b' : color}" opacity="${isHi ? 1 : 0.9}">
      <title>${labels[i]}: ${v} ${unit}</title></rect>`;
  }).join('');
  const xlabels = labels.map((l, i) =>
    `<text x="${padL + i * slot + slot / 2}" y="${H - 8}" text-anchor="middle" font-size="11" fill="#64748b">${l}</text>`).join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${title}" class="chart">
    ${grid}${bars}${xlabels}</svg>`;
}

export function hbarRows(rows, { unit, max, color = '#0b5fa5' } = {}) {
  const top = Math.max(...rows.map((r) => r.value), 1);
  const scale = max ?? top;
  return rows.map((r) => {
    const pct = Math.max(2, (r.value / scale) * 100);
    return `<div class="hbar-row">
      <div class="hbar-label"><a href="#/country/${r.slug}">${r.name}</a></div>
      <div class="hbar-track"><div class="hbar-fill" style="width:${pct.toFixed(1)}%;background:${color}"></div></div>
      <div class="hbar-value">${r.display}</div>
    </div>`;
  }).join('');
}
