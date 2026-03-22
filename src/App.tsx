import { Route, Routes } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { CharacterDetail } from './pages/CharacterDetail'
import { Characters } from './pages/Characters'
import { Home } from './pages/Home'
import { PlanetDetail } from './pages/PlanetDetail'
import { Planets } from './pages/Planets'

export default function App() {
  return (
    <div className="bg-db-blue-darker min-h-screen">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/characters" element={<Characters />} />
        <Route path="/characters/:id" element={<CharacterDetail />} />
        <Route path="/planets" element={<Planets />} />
        <Route path="/planets/:id" element={<PlanetDetail />} />
        <Route
          path="*"
          element={
            <div className="min-h-screen flex items-center justify-center pt-16">
              <div className="text-center">
                <h1 className="font-bangers text-8xl text-db-orange tracking-wider mb-4">404</h1>
                <p className="font-rajdhani text-gray-400 text-lg">Esta página no existe en el universo Dragon Ball</p>
              </div>
            </div>
          }
        />
      </Routes>
    </div>
  )
}
