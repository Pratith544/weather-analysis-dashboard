// Local storage utilities with typed access
export const StorageKeys = {
  FAVORITE_CITIES: "weather_favorites",
  USER_PREFERENCES: "weather_prefs",
  RECENT_SEARCHES: "weather_recent",
  CACHED_WEATHER: "weather_cache",
} as const

export interface UserPreferences {
  isCelsius: boolean
  theme: "light" | "dark"
  refreshInterval: number // seconds
  refreshEnabled: boolean
}

export const storage = {
  getFavorites: (): any[] => {
    try {
      const data = localStorage.getItem(StorageKeys.FAVORITE_CITIES)
      return data ? JSON.parse(data) : []
    } catch {
      return []
    }
  },

  saveFavorites: (favorites: any[]): void => {
    localStorage.setItem(StorageKeys.FAVORITE_CITIES, JSON.stringify(favorites))
  },

  getPreferences: (): UserPreferences => {
    try {
      const data = localStorage.getItem(StorageKeys.USER_PREFERENCES)
      return data ? JSON.parse(data) : { isCelsius: true, theme: "light", refreshInterval: 60, refreshEnabled: true }
    } catch {
      return { isCelsius: true, theme: "light", refreshInterval: 60, refreshEnabled: true }
    }
  },

  savePreferences: (prefs: UserPreferences): void => {
    localStorage.setItem(StorageKeys.USER_PREFERENCES, JSON.stringify(prefs))
  },

  getRecentSearches: (): string[] => {
    try {
      const data = localStorage.getItem(StorageKeys.RECENT_SEARCHES)
      return data ? JSON.parse(data) : []
    } catch {
      return []
    }
  },

  addRecentSearch: (query: string): void => {
    const searches = storage.getRecentSearches()
    const filtered = searches.filter((s) => s !== query)
    const updated = [query, ...filtered].slice(0, 10)
    localStorage.setItem(StorageKeys.RECENT_SEARCHES, JSON.stringify(updated))
  },

  clearAll: (): void => {
    Object.values(StorageKeys).forEach((key) => localStorage.removeItem(key))
  },
}
