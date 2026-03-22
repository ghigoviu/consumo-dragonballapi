import { useEffect, useState } from 'react'

interface Props {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export function SearchBar({ value, onChange, placeholder = 'Buscar...' }: Props) {
  const [local, setLocal] = useState(value)

  // Debounce
  useEffect(() => {
    const timer = setTimeout(() => onChange(local), 400)
    return () => clearTimeout(timer)
  }, [local, onChange])

  useEffect(() => {
    setLocal(value)
  }, [value])

  return (
    <div className="relative max-w-md w-full">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <svg className="w-4 h-4 text-db-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      <input
        type="text"
        value={local}
        onChange={e => setLocal(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-db-blue-dark/60 border border-db-orange/30 rounded-xl pl-11 pr-4 py-3 font-rajdhani text-white placeholder-gray-500 focus:outline-none focus:border-db-orange focus:ring-1 focus:ring-db-orange/50 transition-all"
      />
      {local && (
        <button
          onClick={() => { setLocal(''); onChange('') }}
          className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-500 hover:text-db-orange transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  )
}
