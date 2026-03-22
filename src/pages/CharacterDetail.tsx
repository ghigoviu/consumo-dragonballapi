import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { dragonBallApi } from '../services/dragonball'
import type { CharacterDetail as TCharacterDetail } from '../types/api'

const AFFILIATION_COLORS: Record<string, string> = {
  'Z Fighter': 'bg-blue-600/30 text-blue-300 border-blue-500/40',
  Villain: 'bg-red-600/30 text-red-300 border-red-500/40',
  'Frieza Force': 'bg-purple-600/30 text-purple-300 border-purple-500/40',
  God: 'bg-yellow-500/30 text-yellow-300 border-yellow-400/40',
}

export function CharacterDetail() {
  const { id } = useParams<{ id: string }>()
  const [character, setCharacter] = useState<TCharacterDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeTransform, setActiveTransform] = useState<number>(0)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    setError(null)
    dragonBallApi
      .getCharacter(Number(id))
      .then(data => { setCharacter(data); setLoading(false) })
      .catch(err => { setError(String(err)); setLoading(false) })
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen bg-db-blue-darker flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 border-4 border-db-orange/30 border-t-db-orange rounded-full animate-spin mx-auto mb-4" />
          <p className="font-orbitron text-db-orange tracking-wider">Cargando...</p>
        </div>
      </div>
    )
  }

  if (error || !character) {
    return (
      <div className="min-h-screen bg-db-blue-darker flex items-center justify-center">
        <div className="text-center">
          <p className="font-bangers text-4xl text-db-orange mb-4">Error al cargar</p>
          <Link to="/characters" className="font-rajdhani text-gray-400 hover:text-db-orange transition-colors">
            ← Volver a personajes
          </Link>
        </div>
      </div>
    )
  }

  const affiliationStyle = AFFILIATION_COLORS[character.affiliation] ?? 'bg-gray-600/30 text-gray-300 border-gray-500/40'

  return (
    <div className="min-h-screen bg-db-blue-darker pt-16 pb-20">
      {/* Back button */}
      <div className="max-w-7xl mx-auto px-4 pt-6 mb-6">
        <Link
          to="/characters"
          className="inline-flex items-center gap-2 font-rajdhani font-bold text-gray-400 hover:text-db-orange transition-colors group"
        >
          <svg className="w-4 h-4 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Volver a personajes
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        {/* Hero section */}
        <div className="grid lg:grid-cols-2 gap-10 mb-16">
          {/* Image panel */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-db-orange/10 to-db-gold/5 rounded-3xl blur-xl" />
            <div className="relative bg-card-gradient border border-db-orange/20 rounded-3xl overflow-hidden">
              <div className="relative h-96 lg:h-[500px] flex items-end justify-center">
                <div className="absolute inset-0 bg-gradient-to-t from-db-blue-darker via-transparent to-transparent z-10" />
                <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-radial from-db-orange/20 to-transparent z-0" />
                <img
                  src={character.image}
                  alt={character.name}
                  className="relative z-5 h-full object-contain object-bottom"
                  onError={e => { (e.target as HTMLImageElement).src = 'https://placehold.co/400x500/0D1F33/FF6B00?text=DB' }}
                />
              </div>
            </div>
          </div>

          {/* Info panel */}
          <div className="flex flex-col justify-center">
            <div className={`inline-flex w-fit items-center border rounded-full px-3 py-1 text-xs font-rajdhani font-semibold mb-4 ${affiliationStyle}`}>
              {character.affiliation}
            </div>

            <h1 className="font-bangers text-7xl text-white tracking-wider mb-2 leading-none">
              {character.name}
            </h1>

            <div className="flex gap-4 mb-6">
              <span className="font-rajdhani font-bold text-sm text-db-orange bg-db-orange/10 border border-db-orange/30 rounded-lg px-3 py-1">
                {character.race}
              </span>
              <span className="font-rajdhani font-bold text-sm text-gray-300 bg-white/5 border border-white/10 rounded-lg px-3 py-1">
                {character.gender}
              </span>
            </div>

            <p className="font-rajdhani text-gray-300 leading-relaxed text-lg mb-8">
              {character.description}
            </p>

            {/* Ki stats */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-db-blue-dark/60 border border-db-orange/20 rounded-xl p-4">
                <div className="font-rajdhani text-xs text-gray-500 uppercase tracking-wider mb-1">Poder Ki</div>
                <div className="font-orbitron font-bold text-db-orange text-lg leading-tight">{character.ki}</div>
              </div>
              <div className="bg-db-blue-dark/60 border border-db-gold/20 rounded-xl p-4">
                <div className="font-rajdhani text-xs text-gray-500 uppercase tracking-wider mb-1">Ki Máximo</div>
                <div className="font-orbitron font-bold text-db-gold text-lg leading-tight">{character.maxKi}</div>
              </div>
            </div>

            {/* Origin Planet */}
            {character.originPlanet && (
              <Link
                to={`/planets/${character.originPlanet.id}`}
                className="group flex items-center gap-4 bg-db-blue-dark/60 border border-db-orange/20 hover:border-db-orange/50 rounded-xl p-4 transition-all"
              >
                <div className="w-10 h-10 bg-db-blue rounded-full flex items-center justify-center flex-shrink-0 text-xl">
                  🌍
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-rajdhani text-xs text-gray-500 uppercase tracking-wider">Planeta de origen</div>
                  <div className="font-bangers text-xl text-white tracking-wider group-hover:text-db-gold transition-colors">
                    {character.originPlanet.name}
                  </div>
                  {character.originPlanet.isDestroyed && (
                    <span className="font-rajdhani text-xs text-red-400">Destruido</span>
                  )}
                </div>
                <svg className="w-4 h-4 text-db-orange flex-shrink-0 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            )}
          </div>
        </div>

        {/* Transformations */}
        {character.transformations.length > 0 && (
          <div>
            <h2 className="font-bangers text-4xl text-white tracking-wider mb-8 flex items-center gap-3">
              <span className="text-db-orange">⚡</span>
              Transformaciones
              <span className="font-orbitron text-lg text-gray-500">({character.transformations.length})</span>
            </h2>

            <div className="grid lg:grid-cols-3 gap-6">
              {/* Active transformation big display */}
              <div className="lg:col-span-1">
                <div className="bg-card-gradient border border-db-orange/30 rounded-2xl overflow-hidden shadow-ki">
                  <div className="relative h-72 bg-gradient-to-b from-db-blue/40 to-db-blue-darker flex items-end justify-center">
                    <div className="absolute inset-0 bg-ki-gradient opacity-20" />
                    <img
                      src={character.transformations[activeTransform]?.image}
                      alt={character.transformations[activeTransform]?.name}
                      className="relative h-full object-contain animate-float"
                      onError={e => { (e.target as HTMLImageElement).src = 'https://placehold.co/300x300/0D1F33/FF6B00?text=Transform' }}
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-bangers text-2xl text-white tracking-wider mb-2">
                      {character.transformations[activeTransform]?.name}
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="font-rajdhani text-xs text-gray-500 uppercase">Poder Ki</span>
                      <span className="font-orbitron font-bold text-db-gold">
                        {character.transformations[activeTransform]?.ki}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Grid selector */}
              <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-3">
                {character.transformations.map((t, idx) => (
                  <button
                    key={t.id}
                    onClick={() => setActiveTransform(idx)}
                    className={`group relative bg-card-gradient border rounded-xl overflow-hidden transition-all ${
                      activeTransform === idx
                        ? 'border-db-orange shadow-ki-sm'
                        : 'border-db-orange/20 hover:border-db-orange/50'
                    }`}
                  >
                    <div className="h-28 bg-gradient-to-b from-db-blue/30 to-db-blue-darker overflow-hidden">
                      {activeTransform === idx && (
                        <div className="absolute inset-0 bg-db-orange/10" />
                      )}
                      <img
                        src={t.image}
                        alt={t.name}
                        className="w-full h-full object-contain transition-transform group-hover:scale-110"
                        onError={e => { (e.target as HTMLImageElement).src = 'https://placehold.co/200x150/0D1F33/FF6B00?text=T' }}
                      />
                    </div>
                    <div className="p-2">
                      <p className="font-rajdhani font-bold text-xs text-white text-center line-clamp-1">{t.name}</p>
                      <p className="font-orbitron text-xs text-db-orange text-center mt-0.5">{t.ki}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
