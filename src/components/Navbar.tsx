import { Link, NavLink } from 'react-router-dom'

export function Navbar() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `font-orbitron text-sm font-bold tracking-wider transition-all duration-300 ${
      isActive
        ? 'text-db-orange border-b-2 border-db-orange pb-1'
        : 'text-gray-300 hover:text-db-orange'
    }`

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-db-blue-darker/90 backdrop-blur-md border-b border-db-orange/20">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10">
            <div className="absolute inset-0 bg-db-orange rounded-full animate-pulse-ki opacity-60" />
            <div className="relative w-10 h-10 bg-gradient-to-br from-db-gold to-db-orange rounded-full flex items-center justify-center shadow-ki-sm">
              <span className="text-white font-bangers text-lg">DB</span>
            </div>
          </div>
          <span className="font-bangers text-2xl tracking-wider text-white group-hover:text-db-gold transition-colors">
            Dragon Ball Universe
          </span>
        </Link>

        <div className="flex items-center gap-8">
          <NavLink to="/characters" className={linkClass}>
            Personajes
          </NavLink>
          <NavLink to="/planets" className={linkClass}>
            Planetas
          </NavLink>
        </div>
      </nav>
    </header>
  )
}
