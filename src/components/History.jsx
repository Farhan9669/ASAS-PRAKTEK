import { useMemo, useState } from 'react'
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, ReferenceLine, Tooltip } from 'recharts'
import Seg from './Seg.jsx'
import { PARAMS, STATIONS, statusOf, fmt, makeSeries } from '../data.js'

const COLORS = ['var(--ok)', 'var(--warn)', 'var(--bad)']

export default function History({ cur }) {
  const [key, setKey] = useState('ph')
  const [period, setPeriod] = useState('h')
  const p = PARAMS.find((x) => x.k === key)
  const data = useMemo(() => makeSeries(cur, p, period), [cur, p, period])

  // Garis batas: hijau = batas Layak, merah = batas Tidak Layak
  const lines = []
  p.L.forEach((v) => v > 0 && lines.push({ v, c: COLORS[0] }))
  p.W.forEach((v) => v > 0 && lines.push({ v, c: COLORS[2] }))

  const vals = data.map((d) => d.value).concat(lines.map((l) => l.v))
  const lo = Math.min(...vals)
  const hi = Math.max(...vals)
  const m = (hi - lo) * 0.1 || 1
  const domain = [Math.max(0, +(lo - m).toFixed(1)), +(hi + m).toFixed(1)]
  const last = data.length - 1
  const lastColor = COLORS[statusOf(p, STATIONS[cur][key])]
  const dMin = Math.min(...data.map((d) => d.value))
  const dMax = Math.max(...data.map((d) => d.value))

  return (
    <section id="riwayat">
      <h2>Riwayat</h2>
      <p className="lead">Lihat perubahan satu parameter pada titik {STATIONS[cur].n}.</p>
      <Seg items={PARAMS.map((x) => [x.k, x.n])} value={key} onChange={setKey} label="Parameter" />
      <Seg items={[['h', 'Per hari'], ['w', 'Per minggu']]} value={period} onChange={setPeriod} label="Periode" />
      <div className="chart">
        <div style={{ width: '100%', height: 280 }} role="img" aria-label={`Grafik ${p.n} titik ${STATIONS[cur].n}`}>
          <ResponsiveContainer>
            <AreaChart data={data} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
              <CartesianGrid stroke="var(--line)" vertical={false} />
              <XAxis dataKey="label" interval={0} tick={{ fill: 'var(--muted)', fontSize: 12 }} stroke="var(--line)" />
              <YAxis domain={domain} tick={{ fill: 'var(--muted)', fontSize: 12 }} stroke="var(--line)" width={44} tickFormatter={(v) => fmt({ d: hi - lo < 8 ? 1 : 0 }, v)} />
              {lines.map((l, i) => (
                <ReferenceLine key={i} y={l.v} stroke={l.c} strokeDasharray="6 5" strokeWidth={1.5} />
              ))}
              <Tooltip
                formatter={(v) => [`${fmt(p, v)} ${p.u}`, p.n]}
                contentStyle={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 10, fontSize: 13 }}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke="var(--brand)"
                strokeWidth={3}
                fill="var(--brand)"
                fillOpacity={0.12}
                dot={({ cx, cy, index }) =>
                  index === last ? (
                    <circle key="last" cx={cx} cy={cy} r={7} fill={lastColor} stroke="var(--surface)" strokeWidth={3} />
                  ) : (
                    <g key={index} />
                  )
                }
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="legend">
          <span className="s0"><i />batas Layak</span>
          <span className="s2"><i />batas Tidak Layak</span>
          <span>Terendah {fmt(p, dMin)}, tertinggi {fmt(p, dMax)} {p.u}</span>
        </div>
      </div>
    </section>
  )
}