import { useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Dashboard from './components/Dashboard.jsx'
import History from './components/History.jsx'
import ReportForm from './components/ReportForm.jsx'
import Education from './components/Education.jsx'

export default function App() {
  const [cur, setCur] = useState('tengah') // titik pantau yang dipilih
  return (
    <>
      <Header />
      <main>
        <Hero cur={cur} onPick={setCur} />
        <Dashboard cur={cur} onPick={setCur} />
        <History cur={cur} />
        <ReportForm />
        <Education />
      </main>
      <footer>AirCek · Proyek PKK Kelas XII SIJA. Semua angka pada halaman ini adalah data contoh.</footer>
    </>
  )
}