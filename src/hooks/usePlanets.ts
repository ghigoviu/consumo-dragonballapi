import { useEffect, useState } from 'react'
import { dragonBallApi } from '../services/dragonball'
import type { ApiResponse, Planet } from '../types/api'

interface State {
  data: ApiResponse<Planet> | null
  loading: boolean
  error: string | null
}

export function usePlanets(page: number, limit: number) {
  const [state, setState] = useState<State>({ data: null, loading: true, error: null })

  useEffect(() => {
    setState(prev => ({ ...prev, loading: true, error: null }))
    dragonBallApi
      .getPlanets(page, limit)
      .then(data => setState({ data, loading: false, error: null }))
      .catch(err => setState({ data: null, loading: false, error: String(err) }))
  }, [page, limit])

  return state
}
