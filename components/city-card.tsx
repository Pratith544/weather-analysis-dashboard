"use client"

import { Heart, Trash2, Droplets, Wind, Eye } from "lucide-react"

interface City {
  id: string
  name: string
  region: string
  country: string
  current: {
    tempC: number
    tempF: number
    condition: string
    icon: string
    humidity: number
    windKph: number
    windMph: number
    visibility: number
  }
  isFavorite: boolean
}

interface CityCardProps {
  city: City
  isCelsius: boolean
  onFavoriteToggle: (id: string) => void
  onRemove: (id: string) => void
}

export function CityCard({ city, isCelsius, onFavoriteToggle, onRemove }: CityCardProps) {
  const temp = isCelsius ? Math.round(city.current.tempC) : Math.round(city.current.tempF)
  const unit = isCelsius ? "°C" : "°F"
  const windSpeed = isCelsius ? city.current.windKph : city.current.windMph
  const windUnit = isCelsius ? "km/h" : "mph"

  return (
    <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-card to-card/80 border border-border/50 p-6 hover:shadow-lg hover:border-accent/50 transition-all shadow-xl">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />

      <div className="relative z-10">
        {/* Header with location and controls */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-foreground">{city.name}</h3>
            <p className="text-sm text-muted-foreground">{city.region || city.country}</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation()
                onFavoriteToggle(city.id)
              }}
              className="p-2 rounded-lg hover:bg-muted transition-colors opacity-0 group-hover:opacity-100"
              aria-label="Toggle favorite"
            >
              <Heart
                className="h-5 w-5"
                fill={city.isFavorite ? "currentColor" : "none"}
                color={city.isFavorite ? "#ef4444" : "currentColor"}
              />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                onRemove(city.id)
              }}
              className="p-2 rounded-lg hover:bg-destructive/10 text-destructive transition-colors opacity-0 group-hover:opacity-100"
              aria-label="Remove city"
            >
              <Trash2 className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Temperature */}
        <div className="mb-6">
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              {temp}
            </span>
            <span className="text-lg text-muted-foreground">{unit}</span>
          </div>
          <p className="text-sm text-muted-foreground mt-1">{city.current.condition}</p>
        </div>

        {/* Weather metrics */}
        <div className="grid grid-cols-3 gap-4">
          <div className="rounded-lg bg-muted/50 p-3 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Droplets className="h-4 w-4 text-accent" />
            </div>
            <p className="text-xs text-muted-foreground">Humidity</p>
            <p className="text-sm font-semibold text-foreground">{Math.round(city.current.humidity)}%</p>
          </div>
          <div className="rounded-lg bg-muted/50 p-3 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Wind className="h-4 w-4 text-primary" />
            </div>
            <p className="text-xs text-muted-foreground">Wind</p>
            <p className="text-sm font-semibold text-foreground">
              {Math.round(windSpeed)} {windUnit}
            </p>
          </div>
          <div className="rounded-lg bg-muted/50 p-3 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Eye className="h-4 w-4 text-secondary" />
            </div>
            <p className="text-xs text-muted-foreground">Visibility</p>
            <p className="text-sm font-semibold text-foreground">{city.current.visibility} km</p>
          </div>
        </div>
      </div>
    </div>
  )
}
