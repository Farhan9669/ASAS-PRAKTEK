import Seg from './Seg.jsx'
import { STATIONS, PARAMS, LABELS, statusOf, fmt } from '../data.js'

export default function Dashboard({ cur, onPick }) {
  const s = STATIONS[cur]
  const stations = Object.entries(STATIONS).map(([k, v]) => [k, v.n])
  return (
    <section id="dashboard">
      <h2>Kondisi terkini</h2>
      <p className="lead">Titik {s.n}, diperbarui 2 menit lalu (data contoh).</p>
      <Seg items={stations} value={cur} onChange={onPick} label="Titik pantau" />
      <div className="cards">
        {PARAMS.map((p) => {
          const st = statusOf(p, s[p.k])
          return (
            <div key={p.k} className={`card s${st}`}>
              <div className="n">{p.n}</div>
              <div className="v">{fmt(p, s[p.k])}<small>{p.u}</small></div>
              <div className="lab"><span className="dot" />{LABELS[st]}</div>
              <div className="hint">{p.h}</div>
            </div>
          )
        })}
      </div>
    </section>
  )
}