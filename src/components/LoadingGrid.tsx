export function LoadingGrid({ count = 12 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="bg-card-gradient border border-db-orange/10 rounded-2xl overflow-hidden animate-pulse">
          <div className="h-56 bg-db-blue/40" />
          <div className="p-4 space-y-3">
            <div className="h-7 bg-db-blue/60 rounded-lg w-3/4" />
            <div className="h-4 bg-db-blue/40 rounded-full w-1/2" />
            <div className="space-y-2">
              <div className="h-3 bg-db-blue/40 rounded w-full" />
              <div className="h-3 bg-db-blue/40 rounded w-full" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
