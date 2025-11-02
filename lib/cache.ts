// Simple caching utility for weather data
interface CacheEntry<T> {
  data: T
  timestamp: number
  expiresIn: number // milliseconds
}

class WeatherCache {
  private cache: Map<string, CacheEntry<any>> = new Map()

  set<T>(key: string, data: T, expiresInSeconds = 300): void {
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      expiresIn: expiresInSeconds * 1000,
    })
  }

  get<T>(key: string): T | null {
    const entry = this.cache.get(key)
    if (!entry) return null

    if (Date.now() - entry.timestamp > entry.expiresIn) {
      this.cache.delete(key)
      return null
    }

    return entry.data as T
  }

  clear(): void {
    this.cache.clear()
  }

  has(key: string): boolean {
    const entry = this.cache.get(key)
    if (!entry) return false

    if (Date.now() - entry.timestamp > entry.expiresIn) {
      this.cache.delete(key)
      return false
    }

    return true
  }
}

export const weatherCache = new WeatherCache()
