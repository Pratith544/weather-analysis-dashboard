"use client"

import { Heart, X } from "lucide-react"

interface City {
  id: string
  name: string
  region: string
}

interface FavoritesListProps {
  favorites: City[]
  onSelect: (city: City) => void
  onRemove: (cityId: string) => void
}

export function FavoritesList({ favorites, onSelect, onRemove }: FavoritesListProps) {
  if (favorites.length === 0) return null

  return (
    <div className="rounded-2xl bg-card border border-border/50 p-6">
      <div className="flex items-center gap-2 mb-4">
        <Heart className="h-5 w-5 text-destructive fill-destructive" />
        <h3 className="text-lg font-semibold text-foreground">Favorites</h3>
      </div>

      <div className="space-y-2">
        {favorites.map((city) => (
          <button
            key={city.id}
            onClick={() => onSelect(city)}
            className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors text-left"
          >
            <div>
              <p className="font-medium text-foreground">{city.name}</p>
              <p className="text-sm text-muted-foreground">{city.region}</p>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation()
                onRemove(city.id)
              }}
              className="p-1 hover:bg-destructive/10 rounded-lg transition-colors"
            >
              <X className="h-4 w-4 text-destructive" />
            </button>
          </button>
        ))}
      </div>
    </div>
  )
}
