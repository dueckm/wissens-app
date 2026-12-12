import { SECTORS } from './core/sectors'
import './App.css'

function App() {
  return (
    <main className="app">
      <header className="app-header">
        <h1>Wissens-App</h1>
        <p>Wähle einen Bereich zum Üben.</p>
      </header>

      <ul className="sector-grid">
        {SECTORS.map((sector) => (
          <li key={sector.id} className="sector-card">
            <span className="sector-icon" aria-hidden="true">
              {sector.icon}
            </span>
            <h2>{sector.title}</h2>
            <p>{sector.description}</p>
            <span className="badge">Kommt bald</span>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default App
