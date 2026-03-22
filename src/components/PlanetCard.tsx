import { Link } from 'react-router-dom'
import type { Planet } from '../types/api'

interface Props {
  planet: Planet
}

export function PlanetCard({ planet }: Props) {
  return (
    <Link
      to={`/planets/${planet.id}`}
      className="group relative bg-card-gradient border border-db-orange/20 rounded-2xl overflow-hidden hover:border-db-orange/60 transition-all duration-300 hover:shadow-ki hover:-translate-y-1"
    >
      <div className="absolute inset-0 bg-orange-glow opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-db-blue-darker via-transparent to-transparent z-10" />
        <img
          src={planet.image}
          alt={planet.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
          onError={e => {
            ;(e.target as HTMLImageElement).src =
              'https://placehold.co/400x200/0D1F33/FF6B00?text=Planeta'
          }}
        />
        {/* Destroyed badge */}
        {planet.isDestroyed && (
          <div className="absolute top-3 left-3 z-20 bg-red-600/80 border border-red-400/50 rounded-full px-3 py-1 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-red-300 rounded-full animate-pulse" />
            <span className="font-rajdhani font-bold text-xs text-red-200">Destruido</span>
          </div>
        )}
        {!planet.isDestroyed && (
          <div className="absolute top-3 left-3 z-20 bg-green-600/80 border border-green-400/50 rounded-full px-3 py-1 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-green-300 rounded-full animate-pulse" />
            <span className="font-rajdhani font-bold text-xs text-green-200">Activo</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="relative z-10 p-4">
        <h3 className="font-bangers text-2xl text-white tracking-wider mb-2 group-hover:text-db-gold transition-colors">
          {planet.name}
        </h3>
        <p className="font-rajdhani text-sm text-gray-400 line-clamp-2 leading-relaxed">
          {planet.description}
        </p>

        <div className="mt-4 pt-3 border-t border-db-orange/10 flex items-center justify-between">
          <span className="font-rajdhani text-xs text-gray-500">
            #{String(planet.id).padStart(3, '0')}
          </span>
          <span className="font-rajdhani font-bold text-xs text-db-orange group-hover:text-db-gold transition-colors flex items-center gap-1">
            Explorar
            <svg className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  )
}
