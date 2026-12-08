const LINKS = [
  ['beranda', 'Beranda'],
  ['dashboard', 'Dashboard'],
  ['riwayat', 'Riwayat'],
  ['peta', 'Peta'],
  ['lapor', 'Lapor'],
  ['edukasi', 'Edukasi'],
]

export default function Header() {
  return (
    <header>
      <div className="bar">
        <a className="logo" href="#beranda">
          <svg width="22" height="26" viewBox="0 0 22 26" aria-hidden="true">
            <path d="M11 1C11 1 2 11 2 17a9 9 0 0 0 18 0C20 11 11 1 11 1z" fill="currentColor" />
          </svg>
          AirCek
        </a>
        <nav aria-label="Menu utama">
          {LINKS.map(([id, label]) => (
            <a key={id} href={`#${id}`}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}