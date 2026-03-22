import { useEffect, useState } from 'react'
import { dragonBallApi } from '../services/dragonball'
import type { ApiResponse, Character } from '../types/api'

interface State {
  data: ApiResponse<Character> | null
  loading: boolean
  error: string | null
}

export function useCharacters(page: number, limit: number, search: string) {
  const [state, setState] = useState<State>({ data: null, loading: true, error: null })

  useEffect(() => {
    setState(prev => ({ ...prev, loading: true, error: null }))
    dragonBallApi
      .getCharacters(page, limit, search || undefined)
      .then(data => setState({ data, loading: false, error: null }))
      .catch(err => setState({ data: null, loading: false, error: String(err) }))
  }, [page, limit, search])

  return state
}
