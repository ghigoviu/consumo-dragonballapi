import { useState } from 'react'
import { CharacterCard } from '../components/CharacterCard'
import { LoadingGrid } from '../components/LoadingGrid'
import { Pagination } from '../components/Pagination'
import { SearchBar } from '../components/SearchBar'
import { useCharacters } from '../hooks/useCharacters'

const RACES = ['Todas', 'Saiyan', 'Human', 'Namekian', 'Frieza Race', 'Android', 'God', 'Angel']

export function Characters() {
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [selectedRace, setSelectedRace] = useState('Todas')

  const { data, loading, error } = useCharacters(page, 12, search)

  function handleSearch(value: string) {
    setSearch(value)
    setPage(1)
  }

  const filtered =
    selectedRace === 'Todas'
      ? data?.items ?? []
      : (data?.items ?? []).filter(c => c.race === selectedRace)

  return (
    <div className="min-h-screen bg-db-blue-darker pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <h1 className="font-bangers text-6xl text-white tracking-wider mb-2">Personajes</h1>
          <p className="font-rajdhani text-gray-400 text-lg">
            {data ? (
              <>
                <span className="text-db-orange font-bold">{data.meta.totalItems}</span> guerreros en el universo Dragon Ball
              </>
            ) : (
              'Cargando personajes...'
            )}
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <SearchBar value={search} onChange={handleSearch} placeholder="Buscar personaje..." />
          <div className="flex gap-2 flex-wrap">
            {RACES.map(race => (
              <button
                key={race}
                onClick={() => setSelectedRace(race)}
                className={`px-3 py-2 rounded-lg font-rajdhani font-bold text-xs tracking-wider transition-all ${
                  selectedRace === race
                    ? 'bg-db-orange text-white shadow-ki-sm'
                    : 'border border-db-orange/30 text-gray-400 hover:border-db-orange hover:text-db-orange'
                }`}
              >
                {race}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        {loading && <LoadingGrid count={12} />}

        {error && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">⚡</div>
            <p className="font-bangers text-3xl text-db-orange tracking-wider mb-2">Error de conexión</p>
            <p className="font-rajdhani text-gray-400">No se pudo conectar con la Dragon Ball API</p>
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <p className="font-bangers text-3xl text-db-orange tracking-wider mb-2">Sin resultados</p>
            <p className="font-rajdhani text-gray-400">No se encontraron personajes con ese criterio</p>
          </div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map(character => (
                <CharacterCard key={character.id} character={character} />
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
