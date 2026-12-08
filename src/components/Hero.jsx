import RiverMap from './RiverMap.jsx'
import { STATIONS, PARAMS, LABELS, statusOf, fmt, overall } from '../data.js'

export default function Hero({ cur, onPick }) {
  const s = STATIONS[cur]
  const o = overall(s)
  const bad = PARAMS.filter((p) => statusOf(p, s[p.k]) > 0)
  const judul =
    o === 0
      ? `Air sungai di titik ${s.n} dalam kondisi ${LABELS[0]}.`
      : o === 1
      ? `Air sungai di titik ${s.n} perlu ${LABELS[1]}.`
      : `Air sungai di titik ${s.n} ${LABELS[2]}.`
  const ringkas = bad.length
    ? `Perlu perhatian: ${bad.map((p) => `${p.n.toLowerCase()} ${fmt(p, s[p.k])}${p.u ? ' ' + p.u : ''}`).join(', ')}. Hindari kontak langsung dengan air.`
    : 'Semua parameter masih dalam batas layak. Tetap jaga kebersihan sungai.'

  return (
    <section id="beranda" className="hero">
      <div className={`say s${o}`}>
        <h1>{judul}</h1>
        <p className="sum">{ringkas}</p>
      </div>
      <div className="cta">
        <a className="btn" href="#dashboard">Lihat dashboard</a>
        <a className="btn alt" href="#lapor">Laporkan masalah</a>
      </div>
      <RiverMap cur={cur} onPick={onPick} />
      <p className="hint" style={{ margin: 0 }}>Pilih titik pantau pada peta untuk melihat kondisinya.</p>
    </section>
  )
}