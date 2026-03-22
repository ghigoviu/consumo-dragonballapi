import { Link } from 'react-router-dom'

const STARS = Array.from({ length: 80 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 2 + 1,
  delay: Math.random() * 3,
}))

const FEATURES = [
  {
    icon: '⚡',
    title: 'Personajes',
    desc: '58 guerreros con estadísticas de Ki, razas, afiliaciones y transformaciones completas.',
    to: '/characters',
    label: 'Ver personajes',
  },
  {
    icon: '🌍',
    title: 'Planetas',
    desc: '20 planetas del universo Dragon Ball con sus historias y estados actuales.',
    to: '/planets',
    label: 'Explorar planetas',
  },
  {
    icon: '💫',
    title: 'Transformaciones',
    desc: 'Descubre las formas y niveles de poder de cada guerrero a lo largo de la saga.',
    to: '/characters',
    label: 'Ver transformaciones',
  },
]

export function Home() {
  return (
    <div className="min-h-screen bg-db-blue-darker overflow-hidden">
      {/* Stars background */}
      <div className="fixed inset-0 pointer-events-none">
        {STARS.map(star => (
          <div
            key={star.id}
            className="absolute rounded-full bg-white"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: 0.3 + Math.random() * 0.5,
              animationDelay: `${star.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Hero */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 pt-16">
        {/* Glow orb */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-db-orange/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-db-gold/5 rounded-full blur-2xl pointer-events-none" />

        {/* Dragon Ball sphere */}
        <div className="relative mb-8 animate-float">
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-db-gold via-db-orange to-db-orange-dark shadow-ki-lg flex items-center justify-center relative">
            {/* Star pattern */}
            <div className="absolute inset-0 flex items-center justify-center">
              <svg width="60" height="60" viewBox="0 0 60 60" className="opacity-80">
                {[0,1,2,3,4].map(i => (
                  <circle
                    key={i}
                    cx={30 + 12 * Math.cos((i * 72 - 90) * Math.PI / 180)}
                    cy={30 + 12 * Math.sin((i * 72 - 90) * Math.PI / 180)}
                    r="4"
                    fill="#CC5500"
                  />
                ))}
                <circle cx="30" cy="30" r="4" fill="#CC5500" />
              </svg>
            </div>
            {/* Shine */}
            <div className="absolute top-4 left-6 w-6 h-4 bg-white/30 rounded-full blur-sm rotate-[-30deg]" />
          </div>
        </div>

        <h1 className="font-bangers text-7xl sm:text-8xl md:text-9xl text-white tracking-wider mb-4 leading-none">
          Dragon Ball
          <span className="block text-db-orange drop-shadow-[0_0_20px_rgba(255,107,0,0.8)]">
            Universe
          </span>
        </h1>

        <p className="font-rajdhani text-lg sm:text-xl text-gray-300 max-w-2xl mb-10 leading-relaxed">
          Explora el universo completo de Dragon Ball. Descubre guerreros, planetas y transformaciones
          de la saga más icónica del anime.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <Link
            to="/characters"
            className="group relative px-8 py-4 bg-db-orange hover:bg-db-orange-light rounded-xl font-orbitron font-bold text-white text-sm tracking-wider transition-all duration-300 hover:shadow-ki hover:-translate-y-0.5"
          >
            <span className="relative z-10">Explorar Personajes</span>
          </Link>
          <Link
            to="/planets"
            className="px-8 py-4 border-2 border-db-orange/50 hover:border-db-orange rounded-xl font-orbitron font-bold text-db-orange text-sm tracking-wider transition-all duration-300 hover:shadow-ki-sm hover:-translate-y-0.5"
          >
            Ver Planetas
          </Link>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 animate-bounce">
          <span className="font-rajdhani text-xs tracking-widest uppercase">Descubre más</span>
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* Features */}
      <section className="relative py-24 px-4 max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="font-bangers text-5xl text-white tracking-wider mb-3">
            El Universo te espera
          </h2>
          <p className="font-rajdhani text-gray-400 text-lg">
            Toda la información del universo Dragon Ball en un solo lugar
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEATURES.map(feat => (
            <div
              key={feat.title}
              className="group bg-card-gradient border border-db-orange/20 rounded-2xl p-8 hover:border-db-orange/50 hover:shadow-ki transition-all duration-300"
            >
              <div className="text-5xl mb-5">{feat.icon}</div>
              <h3 className="font-bangers text-3xl text-white tracking-wider mb-3 group-hover:text-db-gold transition-colors">
                {feat.title}
              </h3>
              <p className="font-rajdhani text-gray-400 leading-relaxed mb-6">{feat.desc}</p>
              <Link
                to={feat.to}
                className="font-orbitron text-xs font-bold text-db-orange hover:text-db-gold transition-colors flex items-center gap-2"
              >
                {feat.label}
                <svg className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Stats strip */}
      <section className="bg-db-blue-dark/50 border-y border-db-orange/10 py-12 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: '58', label: 'Personajes' },
            { value: '20', label: 'Planetas' },
            { value: '∞', label: 'Transformaciones' },
            { value: '7', label: 'Esferas del dragón' },
          ].map(stat => (
            <div key={stat.label}>
              <div className="font-bangers text-5xl text-db-orange tracking-wider mb-1">
                {stat.value}
              </div>
              <div className="font-rajdhani text-gray-400 uppercase tracking-wider text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 text-center">
        <p className="font-rajdhani text-gray-600 text-sm">
          Desarrollado con{' '}
          <span className="text-db-orange">Dragon Ball API</span> · Proyecto de portafolio
        </p>
      </footer>
    </div>
  )
}
