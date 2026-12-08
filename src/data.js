// Data contoh + logika status air.
// Nanti ganti STATIONS dengan data dari API/database (Firebase atau Supabase).

export const LABELS = ['Layak', 'Waspada', 'Tidak Layak']

// L = rentang Layak, W = rentang Waspada (di luar W = Tidak Layak). Batas atas tidak termasuk.
// a = besar fluktuasi untuk data riwayat contoh. Ambang adalah contoh, sesuaikan dengan PP No. 22 Tahun 2021.
export const PARAMS = [
  { k: 'ph', n: 'pH', u: '', d: 1, L: [6.5, 8.5], W: [6, 9], a: 0.35, h: 'Layak 6,5–8,5' },
  { k: 'tu', n: 'Kekeruhan', u: 'NTU', d: 0, L: [0, 15], W: [0, 25], a: 4, h: 'Layak di bawah 15' },
  { k: 'tds', n: 'TDS', u: 'ppm', d: 0, L: [0, 700], W: [0, 1000], a: 60, h: 'Layak di bawah 700' },
  { k: 'su', n: 'Suhu', u: '°C', d: 1, L: [22, 30], W: [20, 32], a: 1.4, h: 'Layak 22–30' },
  { k: 'ta', n: 'Tinggi muka air', u: 'cm', d: 0, L: [0, 150], W: [0, 200], a: 12, h: 'Waspada di atas 150' },
]

// f = posisi titik di sepanjang sungai (0 = hulu, 1 = hilir)
export const STATIONS = {
  hulu: { n: 'Hulu', f: 0.1, ph: 7.4, tu: 6, tds: 310, su: 26.5, ta: 82 },
  tengah: { n: 'Tengah', f: 0.5, ph: 7.1, tu: 18, tds: 520, su: 28, ta: 118 },
  hilir: { n: 'Hilir', f: 0.9, ph: 6.3, tu: 27, tds: 840, su: 29.5, ta: 165 },
}

export const statusOf = (p, v) =>
  p.L[0] <= v && v < p.L[1] ? 0 : p.W[0] <= v && v < p.W[1] ? 1 : 2

export const fmt = (p, v) =>
  v.toLocaleString('id-ID', { minimumFractionDigits: p.d, maximumFractionDigits: p.d })

export const overall = (station) =>
  Math.max(...PARAMS.map((p) => statusOf(p, station[p.k])))

function rng(a) {
  return function () {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Riwayat contoh. period: 'h' = 24 jam terakhir, 'w' = 7 hari terakhir.
export function makeSeries(stationKey, p, period) {
  const n = period === 'h' ? 24 : 7
  const r = rng(stationKey.length * 97 + p.k.length * 31 + n)
  const base = STATIONS[stationKey][p.k]
  const phase = r() * 6
  const days = ['Kam', 'Jum', 'Sab', 'Min', 'Sen', 'Sel', 'Rab']
  return Array.from({ length: n }, (_, i) => {
    const v = i === n - 1 ? base : Math.max(0, base + p.a * (Math.sin((i / n) * 6.28 + phase) * 0.6 + (r() - 0.5)))
    const label = period === 'h' ? (i === 0 ? '24 jam lalu' : i === 12 ? '12 jam lalu' : i === n - 1 ? 'Kini' : '') : days[i]
    return { label, value: +v.toFixed(p.d + 1) }
  })
}