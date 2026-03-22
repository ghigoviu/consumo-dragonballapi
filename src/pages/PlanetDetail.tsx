import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { dragonBallApi } from '../services/dragonball'
import type { Planet } from '../types/api'

export function PlanetDetail() {
  const { id } = useParams<{ id: string }>()
  const [planet, setPlanet] = useState<Planet | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    dragonBallApi
      .getPlanet(Number(id))
      .then(data => { setPlanet(data); setLoading(false) })
      .catch(err => { setError(String(err)); setLoading(false) })
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen bg-db-blue-darker flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 border-4 border-db-orange/30 border-t-db-orange rounded-full animate-spin mx-auto mb-4" />
          <p className="font-orbitron text-db-orange tracking-wider">Cargando planeta...</p>
        </div>
      </div>
    )
  }

  if (error || !planet) {
    return (
      <div className="min-h-screen bg-db-blue-darker flex items-center justify-center">
        <div className="text-center">
          <p className="font-bangers text-4xl text-db-orange mb-4">Error al cargar</p>
          <Link to="/planets" className="font-rajdhani text-gray-400 hover:text-db-orange transition-colors">
            ← Volver a planetas
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-db-blue-darker pt-16 pb-20">
      {/* Back */}
      <div className="max-w-5xl mx-auto px-4 pt-6 mb-6">
        <Link
          to="/planets"
          className="inline-flex items-center gap-2 font-rajdhani font-bold text-gray-400 hover:text-db-orange transition-colors group"
        >
          <svg className="w-4 h-4 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Volver a planetas
        </Link>
      </div>

      <div className="max-w-5xl mx-auto px-4">
        {/* Hero image */}
        <div className="relative rounded-3xl overflow-hidden mb-10 h-72 md:h-96">
          <img
            src={planet.image}
            alt={planet.name}
            className="w-full h-full object-cover"
            onError={e => { (e.target as HTMLImageElement).src = 'https://placehold.co/1200x400/0D1F33/FF6B00?text=Planeta' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-db-blue-darker via-db-blue-darker/40 to-transparent" />

          {/* Status badge */}
          <div className="absolute top-6 right-6">
            {planet.isDestroyed ? (
              <div className="flex items-center gap-2 bg-red-600/80 border border-red-400/50 rounded-full px-4 py-2">
                <span className="w-2 h-2 bg-red-300 rounded-full animate-pulse" />
                <span className="font-rajdhani font-bold text-sm text-red-200">Planeta Destruido</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 bg-green-600/80 border border-green-400/50 rounded-full px-4 py-2">
                <span className="w-2 h-2 bg-green-300 rounded-full animate-pulse" />
                <span className="font-rajdhani font-bold text-sm text-green-200">Planeta Activo</span>
              </div>
            )}
          </div>

          {/* Planet name overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <p className="font-rajdhani text-db-orange text-sm uppercase tracking-widest mb-1">
              #{String(planet.id).padStart(3, '0')} · Planeta
            </p>
            <h1 className="font-bangers text-6xl md:text-7xl text-white tracking-wider leading-none">
              {planet.name}
            </h1>
          </div>
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Description */}
          <div className="md:col-span-2 bg-card-gradient border border-db-orange/20 rounded-2xl p-8">
            <h2 className="font-bangers text-2xl text-db-orange tracking-wider mb-4">Historia</h2>
            <p className="font-rajdhani text-gray-300 leading-relaxed text-lg">
              {planet.description}
            </p>
          </div>

          {/* Stats */}
          <div className="space-y-4">
            <div className="bg-card-gradient border border-db-orange/20 rounded-2xl p-6">
              <h3 className="font-rajdhani font-bold text-xs text-gray-500 uppercase tracking-wider mb-4">
                Información
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="font-rajdhani text-xs text-gray-500 mb-1">Nombre</div>
                  <div className="font-bangers text-2xl text-white tracking-wider">{planet.name}</div>
                </div>
                <div>
                  <div className="font-rajdhani text-xs text-gray-500 mb-1">Estado</div>
                  <div className={`font-rajdhani font-bold text-sm ${planet.isDestroyed ? 'text-red-400' : 'text-green-400'}`}>
                    {planet.isDestroyed ? 'Destruido' : 'Existente'}
                  </div>
                </div>
                <div>
                  <div className="font-rajdhani text-xs text-gray-500 mb-1">ID</div>
                  <div className="font-orbitron text-db-orange font-bold">#{String(planet.id).padStart(3, '0')}</div>
                </div>
              </div>
            </div>

            <Link
              to="/planets"
              className="flex items-center justify-center gap-2 w-full bg-db-orange/10 border border-db-orange/30 hover:bg-db-orange/20 hover:border-db-orange rounded-xl py-4 font-orbitron text-sm font-bold text-db-orange tracking-wider transition-all"
            >
              Ver todos los planetas
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
