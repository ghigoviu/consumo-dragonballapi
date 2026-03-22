import { useState } from 'react'
import { LoadingGrid } from '../components/LoadingGrid'
import { Pagination } from '../components/Pagination'
import { PlanetCard } from '../components/PlanetCard'
import { usePlanets } from '../hooks/usePlanets'

export function Planets() {
  const [page, setPage] = useState(1)
  const [filter, setFilter] = useState<'all' | 'active' | 'destroyed'>('all')

  const { data, loading, error } = usePlanets(page, 12)

  const filtered =
    filter === 'all'
      ? data?.items ?? []
      : filter === 'destroyed'
      ? (data?.items ?? []).filter(p => p.isDestroyed)
      : (data?.items ?? []).filter(p => !p.isDestroyed)

  return (
    <div className="min-h-screen bg-db-blue-darker pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <h1 className="font-bangers text-6xl text-white tracking-wider mb-2">Planetas</h1>
          <p className="font-rajdhani text-gray-400 text-lg">
            {data ? (
              <>
                <span className="text-db-orange font-bold">{data.meta.totalItems}</span> planetas en el universo Dragon Ball
              </>
            ) : (
              'Cargando planetas...'
            )}
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex gap-3 mb-8">
          {(['all', 'active', 'destroyed'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2 rounded-xl font-rajdhani font-bold text-sm tracking-wider transition-all ${
                filter === f
                  ? 'bg-db-orange text-white shadow-ki-sm'
                  : 'border border-db-orange/30 text-gray-400 hover:border-db-orange hover:text-db-orange'
              }`}
            >
              {f === 'all' ? 'Todos' : f === 'active' ? 'Activos' : 'Destruidos'}
            </button>
          ))}
        </div>

        {/* Content */}
        {loading && <LoadingGrid count={12} />}

        {error && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">💥</div>
            <p className="font-bangers text-3xl text-db-orange tracking-wider mb-2">Error de conexión</p>
            <p className="font-rajdhani text-gray-400">No se pudo conectar con la Dragon Ball API</p>
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🌌</div>
            <p className="font-bangers text-3xl text-db-orange tracking-wider mb-2">Sin planetas</p>
            <p className="font-rajdhani text-gray-400">No hay planetas con ese filtro</p>
          </div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map(planet => (
                <PlanetCard key={planet.id} planet={planet} />
              ))}
            </div>

            {data && (
              <Pagination
                currentPage={data.meta.currentPage}
                totalPages={data.meta.totalPages}
                onPageChange={p => { setPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
              />
            )}
          </>
        )}
      </div>
    </div>
  )
}
