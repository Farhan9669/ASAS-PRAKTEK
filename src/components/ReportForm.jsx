import { useState } from 'react'
import { STATIONS } from '../data.js'

const JENIS = ['Air berbau', 'Air berbusa', 'Ada limbah', 'Sampah menumpuk']
const AWAL = [
  { lokasi: 'Titik Hilir', jenis: 'Air berbusa', ket: 'Busa putih di dekat jembatan', waktu: 'Kemarin' },
  { lokasi: 'Titik Tengah', jenis: 'Air berbau', ket: 'Bau menyengat sore hari', waktu: '2 hari lalu' },
]

export default function ReportForm() {
  const lokasiList = Object.values(STATIONS).map((s) => `Titik ${s.n}`)
  const [lokasi, setLokasi] = useState(lokasiList[0])
  const [jenis, setJenis] = useState(JENIS[0])
  const [ket, setKet] = useState('')
  const [reports, setReports] = useState(AWAL)
  const [pesan, setPesan] = useState('')

  // Sementara hanya disimpan di state. Nanti kirim ke API/database.
  const kirim = (e) => {
    e.preventDefault()
    setReports([{ lokasi, jenis, ket: ket.trim(), waktu: 'Baru saja' }, ...reports])
    setKet('')
    setPesan('Laporan terkirim. Terima kasih sudah peduli sungai.')
  }

  return (
    <section id="lapor">
      <div className="two">
        <div>
          <h2>Lapor kondisi sungai</h2>
          <p className="lead">Lihat air berbau, berbusa, atau ada limbah? Laporan Anda membantu pengurus RT/RW bertindak lebih cepat.</p>
          <form onSubmit={kirim}>
            <div>
              <label htmlFor="lok">Lokasi</label>
              <select id="lok" value={lokasi} onChange={(e) => setLokasi(e.target.value)}>
                {lokasiList.map((l) => <option key={l}>{l}</option>)}
              </select>
            </div>
            <fieldset>
              <legend>Jenis masalah</legend>
              {JENIS.map((j) => (
                <label key={j}>
                  <input type="radio" name="jenis" checked={jenis === j} onChange={() => setJenis(j)} /> {j}
                </label>
              ))}
            </fieldset>
            <div>
              <label htmlFor="ket">Keterangan</label>
              <textarea id="ket" value={ket} onChange={(e) => setKet(e.target.value)} placeholder="Contoh: air keruh kecokelatan sejak pagi" />
            </div>
            <button className="btn" type="submit">Kirim laporan</button>
            <p className="ok" aria-live="polite">{pesan}</p>
          </form>
        </div>
        <div>
          <h3 style={{ margin: '6px 0 12px' }}>Laporan terbaru</h3>
          <ul className="rep">
            {reports.map((r, i) => (
              <li key={i}>
                <b>{r.jenis} · {r.lokasi}</b>
                <span>{r.ket ? `${r.ket} · ` : ''}{r.waktu}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}