"use client"

export function CityCardSkeleton() {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-card to-card/80 border border-border/50 p-6 animate-pulse">
      <div className="space-y-4">
        <div className="h-6 bg-muted rounded-lg w-2/3" />
        <div className="h-12 bg-muted rounded-lg w-full" />
        <div className="grid grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 bg-muted rounded-lg" />
          ))}
        </div>
      </div>
    </div>
  )
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="h-12 bg-muted rounded-xl w-full" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <CityCardSkeleton key={i} />
        ))}
      </div>
    </div>
  )
}
