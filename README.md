# Dragon Ball Universe

Aplicación web de portafolio que consume la [Dragon Ball API](https://dragonball-api.com) para explorar personajes y planetas del universo Dragon Ball. Construida con React 18 + TypeScript + Vite + Tailwind CSS.

## Demo

> Ejecutar localmente con `npm run dev` → [http://localhost:5173](http://localhost:5173)

## Características

- Listado paginado de **personajes** con búsqueda por nombre
- Listado paginado de **planetas**
- Vista de detalle para personajes y planetas
- Diseño temático con paleta de colores Dragon Ball (naranja, dorado, azul oscuro)
- Animaciones de "ki" y efectos de brillo
- Página 404 personalizada
- Totalmente tipado con TypeScript

## Tech Stack

| Tecnología | Versión |
|---|---|
| React | 18.2 |
| TypeScript | 5.2 |
| Vite | 5.2 |
| Tailwind CSS | 3.4 |
| React Router | 6.22 |

## Estructura del proyecto

```
src/
├── types/
│   └── api.ts            # Tipos TypeScript de la API
├── services/
│   └── dragonball.ts     # Cliente fetch (getCharacters, getCharacter, getPlanets, getPlanet)
├── hooks/
│   ├── useCharacters.ts  # Hook de personajes con paginación y búsqueda
│   └── usePlanets.ts     # Hook de planetas con paginación
├── components/
│   ├── Navbar.tsx
│   ├── CharacterCard.tsx
│   ├── PlanetCard.tsx
│   ├── Pagination.tsx
│   ├── SearchBar.tsx
│   └── LoadingGrid.tsx
└── pages/
    ├── Home.tsx
    ├── Characters.tsx
    ├── CharacterDetail.tsx
    ├── Planets.tsx
    └── PlanetDetail.tsx
```

## Rutas

| Ruta | Descripción |
|---|---|
| `/` | Home |
| `/characters` | Listado de personajes (paginado + búsqueda) |
| `/characters/:id` | Detalle de personaje |
| `/planets` | Listado de planetas (paginado) |
| `/planets/:id` | Detalle de planeta |

## API

Consume la API pública [https://dragonball-api.com/api](https://dragonball-api.com/api).

Endpoints utilizados:
- `GET /characters?page=&limit=&name=`
- `GET /characters/:id`
- `GET /planets?page=&limit=`
- `GET /planets/:id`

## Paleta de colores

| Token | Color | Hex |
|---|---|---|
| `db-orange` | Naranja principal | `#FF6B00` |
| `db-gold` | Dorado | `#FFD700` |
| `db-blue-darker` | Fondo oscuro | `#060E1A` |
| `db-blue-dark` | Fondo medio | `#0D1F33` |

## Instalación y uso

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Build de producción
npm run build

# Preview del build
npm run preview
```

## Scripts disponibles

| Script | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo con HMR |
| `npm run build` | Compilar TypeScript + bundle de producción |
| `npm run lint` | Linting con ESLint |
| `npm run preview` | Preview del build de producción |
