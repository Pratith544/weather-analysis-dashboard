"use client"

import { Cloud, CloudRain, Sun } from "lucide-react"

interface ForecastDay {
  date: string
  maxTemp: number
  minTemp: number
  condition: string
  chanceOfRain: number
  sunrise: string
  sunset: string
}

interface ForecastCardProps {
  day: ForecastDay
  isCelsius: boolean
}

export function ForecastCard({ day, isCelsius }: ForecastCardProps) {
  const maxTemp = isCelsius ? Math.round(day.maxTemp) : Math.round((day.maxTemp * 9) / 5 + 32)
  const minTemp = isCelsius ? Math.round(day.minTemp) : Math.round((day.minTemp * 9) / 5 + 32)
  const unit = isCelsius ? "°C" : "°F"

  const getWeatherIcon = () => {
    if (day.chanceOfRain > 50) {
      return <CloudRain className="h-8 w-8 text-accent" />
    }
    if (day.condition.toLowerCase().includes("cloud")) {
      return <Cloud className="h-8 w-8 text-muted-foreground" />
    }
    return <Sun className="h-8 w-8 text-secondary" />
  }

  return (
    <div className="rounded-xl bg-gradient-to-br from-card to-card/80 border border-border/50 p-4 hover:shadow-lg transition-shadow">
      <p className="text-sm font-semibold text-foreground mb-3">{day.date}</p>

      <div className="flex items-center justify-between mb-3">
        {getWeatherIcon()}
        <div>
          <p className="text-xs text-muted-foreground">{day.condition}</p>
          {day.chanceOfRain > 0 && (
            <p className="text-xs text-accent flex items-center gap-1">
              <span>💧</span> {day.chanceOfRain}%
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-xs text-muted-foreground">High</span>
          <span className="font-semibold text-foreground">
            {maxTemp}
            {unit}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-xs text-muted-foreground">Low</span>
          <span className="font-semibold text-foreground">
            {minTemp}
            {unit}
          </span>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-border/50">
        <div className="text-xs text-muted-foreground space-y-1">
          <p>Sunrise: {day.sunrise}</p>
          <p>Sunset: {day.sunset}</p>
        </div>
      </div>
    </div>
  )
}
