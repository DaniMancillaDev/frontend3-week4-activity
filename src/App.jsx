import { Routes, Route } from 'react-router-dom'
import Persona from './components/Persona'

function App() {
  return (
    <div className="app-container">
      <main className="main-content">
          <Routes>
              <Route path="/" element={<Persona />} />
          </Routes>
      </main>
    </div>
  )
}

export default App