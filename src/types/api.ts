export interface Planet {
  id: number
  name: string
  isDestroyed: boolean
  description: string
  image: string
  deletedAt: string | null
}

export interface Transformation {
  id: number
  name: string
  image: string
  ki: string
  deletedAt: string | null
}

export interface Character {
  id: number
  name: string
  ki: string
  maxKi: string
  race: string
  gender: string
  description: string
  image: string
  affiliation: string
  deletedAt: string | null
}

export interface CharacterDetail extends Character {
  originPlanet: Planet
  transformations: Transformation[]
}

export interface PaginationMeta {
  totalItems: number
  itemCount: number
  itemsPerPage: number
  totalPages: number
  currentPage: number
}

export interface PaginationLinks {
  first: string
  previous: string
  next: string
  last: string
}

export interface ApiResponse<T> {
  items: T[]
  meta: PaginationMeta
  links: PaginationLinks
}
