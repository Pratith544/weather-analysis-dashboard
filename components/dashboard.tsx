"use client"

import { useState, useEffect } from "react"
import { Cloud, Settings } from "lucide-react"
import { CityCard } from "./city-card"
import { SearchBar } from "./search-bar"
import { DetailView } from "./detail-view"
import { SettingsPanel } from "./settings-panel"
import { AuthButton } from "./auth-button"
import { ThemeToggle } from "./theme-toggle"

interface City {
  id: string
  name: string
  region: string
  country: string
  lat: number
  lon: number
  current: WeatherData
  isFavorite: boolean
  forecast?: any[]
}

interface WeatherData {
  tempC: number
  tempF: number
  condition: string
  icon: string
  humidity: number
  windKph: number
  windMph: number
  visibility: number
  pressure: number
  feelsLikeC: number
  feelsLikeF: number
  uvIndex: number
}

export function Dashboard() {
  const [cities, setCities] = useState<City[]>([])
  const [selectedCity, setSelectedCity] = useState<City | null>(null)
  const [showSettings, setShowSettings] = useState(false)
  const [isCelsius, setIsCelsius] = useState(true)
  const [theme, setTheme] = useState<"light" | "dark">("light")
  const [currentUser, setCurrentUser] = useState<any>(null)

  // Initialize dashboard
  useEffect(() => {
    // Load user preferences from localStorage
    const savedCities = localStorage.getItem("favoritesCities")
    const savedPrefs = localStorage.getItem("userPrefs")

    if (savedPrefs) {
      const prefs = JSON.parse(savedPrefs)
      setIsCelsius(prefs.isCelsius ?? true)
      setTheme(prefs.theme ?? "light")
    }

    // Load default cities or favorites
    if (savedCities) {
      setCities(JSON.parse(savedCities))
    } else {
      loadDefaultCities()
    }
  }, [])

  // Apply theme
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [theme])

  const loadDefaultCities = async () => {
    const defaultCities = ["London", "New York", "Tokyo", "Sydney", "Paris", "Dubai"]
    setCities(
      defaultCities.map((name, i) => ({
        id: `${i}`,
        name,
        region: "",
        country: "",
        lat: 0,
        lon: 0,
        current: {
          tempC: 20 + Math.random() * 10,
          tempF: 68 + Math.random() * 18,
          condition: "Partly Cloudy",
          icon: "02d",
          humidity: 60 + Math.random() * 30,
          windKph: 10 + Math.random() * 20,
          windMph: 6 + Math.random() * 12,
          visibility: 10,
          pressure: 1013,
          feelsLikeC: 20,
          feelsLikeF: 68,
          uvIndex: 5,
        },
        isFavorite: i < 2,
      })),
    )
  }

  const handleAddCity = (city: City) => {
    const exists = cities.some(
      (c) =>
        (c.lat === city.lat && c.lon === city.lon && city.lat !== 0 && city.lon !== 0) ||
        c.name.toLowerCase() === city.name.toLowerCase(),
    )
    if (!exists) {
      const newCities = [...cities, city]
      setCities(newCities)
      localStorage.setItem("favoritesCities", JSON.stringify(newCities))
      setSelectedCity(city) // Auto-select the newly added city to show details
    }
  }

  const handleRemoveCity = (cityId: string) => {
    const updated = cities.filter((c) => c.id !== cityId)
    setCities(updated)
    localStorage.setItem("favoritesCities", JSON.stringify(updated))
  }

  const handleToggleFavorite = (cityId: string) => {
    const updated = cities.map((c) => (c.id === cityId ? { ...c, isFavorite: !c.isFavorite } : c))
    setCities(updated)
    localStorage.setItem("favoritesCities", JSON.stringify(updated))
  }

  const handleSettingsSave = (prefs: any) => {
    setIsCelsius(prefs.isCelsius)
    setTheme(prefs.theme)
    localStorage.setItem("userPrefs", JSON.stringify(prefs))
    setShowSettings(false)
  }

  const handleThemeToggle = (newTheme: "light" | "dark") => {
    setTheme(newTheme)
    localStorage.setItem("userPrefs", JSON.stringify({ isCelsius, theme: newTheme }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4 rounded-none opacity-100 shadow-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-gradient-to-br from-primary to-accent p-2">
                <Cloud className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Weather Analytics</h1>
                <p className="text-sm text-muted-foreground">Real-time insights & forecasts</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <AuthButton onAuthChange={setCurrentUser} />
              <ThemeToggle theme={theme} onToggle={handleThemeToggle} />
              <button
                onClick={() => setShowSettings(!showSettings)}
                className="rounded-lg p-2 hover:bg-muted transition-colors"
                aria-label="Settings"
              >
                <Settings className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 bg-background">
        {selectedCity ? (
          <DetailView city={selectedCity} onBack={() => setSelectedCity(null)} isCelsius={isCelsius} />
        ) : (
          <>
            {/* Search Section */}
            <div className="mb-8">
              <SearchBar onAddCity={handleAddCity} />
            </div>

            {/* Settings Panel */}
            {showSettings && (
              <SettingsPanel
                isCelsius={isCelsius}
                theme={theme}
                onSave={handleSettingsSave}
                onClose={() => setShowSettings(false)}
              />
            )}

            {/* Cities Grid */}
            <div>
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-foreground">Your Cities</h2>
                <p className="text-sm text-muted-foreground">Track weather across multiple locations</p>
              </div>

              {cities.length === 0 ? (
                <div className="rounded-lg border-2 border-dashed border-border bg-muted/20 p-12 text-center">
                  <Cloud className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">No cities added yet. Search to get started.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {cities.map((city) => (
                    <div
                      key={city.id}
                      className="group cursor-pointer transition-transform hover:scale-102"
                      onClick={() => setSelectedCity(city)}
                    >
                      <CityCard
                        city={city}
                        isCelsius={isCelsius}
                        onFavoriteToggle={handleToggleFavorite}
                        onRemove={handleRemoveCity}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  )
}
