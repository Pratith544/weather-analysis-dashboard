"use client"

import { useState } from "react"
import { Search, Loader } from "lucide-react"
import { searchCitiesAction, getWeatherByCityAction } from "@/app/actions/weather-actions"

interface SearchBarProps {
  onAddCity: (city: any) => void
}

export function SearchBar({ onAddCity }: SearchBarProps) {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<any[]>([])
  const [showResults, setShowResults] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSearch = async (q: string) => {
    setQuery(q)
    setError("")

    if (q.length < 2) {
      setResults([])
      setShowResults(false)
      return
    }

    setIsLoading(true)
    try {
      const searchResults = await searchCitiesAction(q)

      if (Array.isArray(searchResults)) {
        setResults(searchResults)
        setShowResults(true)
      } else {
        setError("No cities found")
        setResults([])
      }
    } catch (error) {
      console.error("Search error:", error)
      setError("Failed to search cities")
      setResults([])
    } finally {
      setIsLoading(false)
    }
  }

  const handleSelectCity = async (city: any) => {
    setIsLoading(true)
    setError("")
    try {
      const weatherData = await getWeatherByCityAction(city.name, 7)

      const current = weatherData?.current || {}
      const forecast = weatherData?.forecast || {}

      onAddCity({
        id: `${city.id || city.name}`,
        name: city.name,
        region: city.region || "",
        country: city.country || "",
        lat: current.lat || city.lat || 0,
        lon: current.lon || city.lon || 0,
        current: {
          tempC: current.temp_c || 20,
          tempF: current.temp_f || 68,
          condition: current.condition?.text || "Clear",
          icon: current.condition?.code || "1000",
          humidity: current.humidity || 60,
          windKph: current.wind_kph || 10,
          windMph: current.wind_mph || 6,
          visibility: current.vis_km || 10,
          pressure: current.pressure_mb || 1013,
          feelsLikeC: current.feelslike_c || current.temp_c || 20,
          feelsLikeF: current.feelslike_f || current.temp_f || 68,
          uvIndex: current.uv || 5,
        },
        forecast: forecast.forecastday || [],
        isFavorite: false,
      })

      setQuery("")
      setResults([])
      setShowResults(false)
    } catch (error) {
      console.error("Error fetching weather:", error)
      setError("Failed to fetch weather for this city")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="relative">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground pointer-events-none" />
        {isLoading && (
          <Loader className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-primary animate-spin" />
        )}
        <input
          type="text"
          placeholder="Search cities... (e.g., London, Tokyo, New York)"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          onFocus={() => results.length > 0 && setShowResults(true)}
          className="w-full pl-12 pr-12 py-3 rounded-xl border border-border/50 bg-card/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
        />
      </div>

      {/* Error message */}
      {error && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-destructive/10 border border-destructive/50 rounded-xl p-3 text-sm text-destructive">
          {error}
        </div>
      )}

      {/* Search Results Dropdown */}
      {showResults && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-xl shadow-lg z-50 overflow-hidden max-h-80 overflow-y-auto">
          {results.map((result) => (
            <button
              key={`${result.id}-${result.name}`}
              onClick={() => handleSelectCity(result)}
              disabled={isLoading}
              className="w-full px-4 py-3 text-left hover:bg-muted/50 transition-colors border-b border-border/30 last:border-b-0 disabled:opacity-50"
            >
              <p className="font-semibold text-foreground">{result.name}</p>
              <p className="text-sm text-muted-foreground">
                {result.region && `${result.region}, `}
                {result.country}
              </p>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
