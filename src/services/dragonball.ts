import type { ApiResponse, Character, CharacterDetail, Planet } from '../types/api'

const BASE_URL = 'https://dragonball-api.com/api'

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`HTTP error ${res.status}`)
  return res.json() as Promise<T>
}

export const dragonBallApi = {
  getCharacters(page = 1, limit = 12, name?: string): Promise<ApiResponse<Character>> {
    const params = new URLSearchParams({ page: String(page), limit: String(limit) })
    if (name) params.set('name', name)
    return fetchJson(`${BASE_URL}/characters?${params}`)
  },

  getCharacter(id: number): Promise<CharacterDetail> {
    return fetchJson(`${BASE_URL}/characters/${id}`)
  },

  getPlanets(page = 1, limit = 12): Promise<ApiResponse<Planet>> {
    const params = new URLSearchParams({ page: String(page), limit: String(limit) })
    return fetchJson(`${BASE_URL}/planets?${params}`)
  },

  getPlanet(id: number): Promise<Planet> {
    return fetchJson(`${BASE_URL}/planets/${id}`)
  },
}
