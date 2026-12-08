const TABEL = [
  ['pH', '6,5–8,5', '6–6,5 atau 8,5–9', 'di luar 6–9'],
  ['Kekeruhan', 'di bawah 15 NTU', '15–24 NTU', '25 NTU atau lebih'],
  ['TDS', 'di bawah 700 ppm', '700–999 ppm', '1.000 ppm atau lebih'],
  ['Suhu', '22–30 °C', '20–22 atau 30–32 °C', 'di luar 20–32 °C'],
  ['Tinggi muka air', 'di bawah 150 cm', '150–199 cm', '200 cm atau lebih'],
]

export default function Education() {
  return (
    <section id="edukasi">
      <h2>Batas aman air sungai</h2>
      <p className="lead">
        Status dihitung dari tabel ini. Angka adalah contoh awal; sesuaikan dengan baku mutu resmi (PP No. 22 Tahun 2021) sebelum dipakai di lapangan.
      </p>
      <div className="tw">
        <table>
          <thead>
            <tr><th>Parameter</th><th>Layak</th><th>Waspada</th><th>Tidak Layak</th></tr>
          </thead>
          <tbody>
            {TABEL.map((r) => (
              <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
      <dl>
        <dt>Apa itu TDS?</dt>
        <dd>Jumlah zat terlarut dalam air, seperti garam dan mineral. Nilai yang naik tiba-tiba sering menandakan limbah masuk.</dd>
        <dt>Mengapa kekeruhan penting?</dt>
        <dd>Air keruh membawa lumpur dan partikel yang bisa menyimpan kuman, dan menghalangi cahaya untuk kehidupan di dalam air.</dd>
        <dt>Apa yang dilakukan saat status Tidak Layak?</dt>
        <dd>Hindari kontak langsung, jangan pakai untuk mandi atau minum, dan kirim laporan agar pengurus RT/RW dapat memeriksa sumbernya.</dd>
      </dl>
      <p className="note">Sensor murah bisa bergeser dari waktu ke waktu. Hasil AirCek bersifat indikatif dan tidak menggantikan uji laboratorium.</p>
    </section>
  )
}