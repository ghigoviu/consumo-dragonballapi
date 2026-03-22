import { Link } from 'react-router-dom'
import type { Character } from '../types/api'

const AFFILIATION_COLORS: Record<string, string> = {
  'Z Fighter': 'bg-blue-600/30 text-blue-300 border-blue-500/40',
  'Villain': 'bg-red-600/30 text-red-300 border-red-500/40',
  'Frieza Force': 'bg-purple-600/30 text-purple-300 border-purple-500/40',
  'Army of Frieza': 'bg-purple-600/30 text-purple-300 border-purple-500/40',
  'God': 'bg-yellow-500/30 text-yellow-300 border-yellow-400/40',
  'Assistant of Vermoud': 'bg-yellow-500/30 text-yellow-300 border-yellow-400/40',
  'Pride Troopers': 'bg-orange-600/30 text-orange-300 border-orange-500/40',
  'Namekian Warrior': 'bg-green-600/30 text-green-300 border-green-500/40',
}

function getAffiliationStyle(affiliation: string): string {
  return AFFILIATION_COLORS[affiliation] ?? 'bg-gray-600/30 text-gray-300 border-gray-500/40'
}

interface Props {
  character: Character
}

export function CharacterCard({ character }: Props) {
  return (
    <Link
      to={`/characters/${character.id}`}
      className="group relative bg-card-gradient border border-db-orange/20 rounded-2xl overflow-hidden hover:border-db-orange/60 transition-all duration-300 hover:shadow-ki hover:-translate-y-1"
    >
      {/* Ki glow bg */}
      <div className="absolute inset-0 bg-orange-glow opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* Image */}
      <div className="relative h-56 bg-gradient-to-b from-db-blue/30 to-db-blue-dark/80 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-db-blue-darker via-transparent to-transparent z-10" />
        <img
          src={character.image}
          alt={character.name}
          className="w-full h-full object-contain object-center transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
          onError={e => {
            ;(e.target as HTMLImageElement).src =
              'https://placehold.co/300x300/0D1F33/FF6B00?text=DB'
          }}
        />
        {/* Race badge */}
        <div className="absolute top-3 right-3 z-20 bg-db-blue-darker/80 border border-db-orange/30 rounded-full px-3 py-1">
          <span className="font-rajdhani font-bold text-xs text-db-orange">{character.race}</span>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 p-4">
        <h3 className="font-bangers text-2xl text-white tracking-wider mb-1 group-hover:text-db-gold transition-colors">
          {character.name}
        </h3>

        <div className={`inline-flex items-center border rounded-full px-2 py-0.5 text-xs font-rajdhani font-semibold mb-3 ${getAffiliationStyle(character.affiliation)}`}>
          {character.affiliation}
        </div>

        {/* Ki stats */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center">
            <span className="font-rajdhani text-xs text-gray-400 uppercase tracking-wider">Ki</span>
            <span className="font-orbitron text-xs text-db-orange font-bold">{character.ki}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="font-rajdhani text-xs text-gray-400 uppercase tracking-wider">Ki Máx</span>
            <span className="font-orbitron text-xs text-db-gold font-bold">{character.maxKi}</span>
          </div>
        </div>

        {/* View more */}
        <div className="mt-4 pt-3 border-t border-db-orange/10 flex items-center justify-between">
          <span className="font-rajdhani text-xs text-gray-500">
            #{String(character.id).padStart(3, '0')}
          </span>
          <span className="font-rajdhani font-bold text-xs text-db-orange group-hover:text-db-gold transition-colors flex items-center gap-1">
            Ver detalles
            <svg className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  )
}
