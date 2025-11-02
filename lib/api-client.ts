const BASE_URL = process.env.NEXT_PUBLIC_WEATHER_API_URL || "https://api.weatherapi.com/v1"
const API_KEY = process.env.WEATHER_API_KEY || ""

if (!API_KEY) {
  console.warn("[v0] WEATHER_API_KEY environment variable is not set. Weather API calls will fail.")
}

interface ApiOptions {
  cache?: boolean
  cacheDuration?: number
  retries?: number
}

const weatherCache = new Map()

export class ApiClient {
  private retryCount = 0
  private maxRetries = 3
  private retryDelay = 1000

  async fetchWithRetry(endpoint: string, options: ApiOptions = {}): Promise<any> {
    const { cache = true, cacheDuration = 300, retries = this.maxRetries } = options

    if (cache) {
      const cachedData = weatherCache.get(endpoint)
      if (cachedData) {
        return cachedData
      }
    }

    try {
      const url = `${BASE_URL}${endpoint}`
      console.log("[v0] Fetching URL:", url.replace(API_KEY, "***"))

      const response = await fetch(url)

      if (!response.ok) {
        const text = await response.text()
        console.log("[v0] Response status:", response.status, "Body:", text.substring(0, 200))
        throw new Error(`API error: ${response.status}`)
      }

      const data = await response.json()

      if (cache) {
        weatherCache.set(endpoint, data)
      }

      return data
    } catch (error) {
      if (retries > 0) {
        await new Promise((resolve) => setTimeout(resolve, this.retryDelay))
        this.retryDelay *= 2
        return this.fetchWithRetry(endpoint, { ...options, retries: retries - 1 })
      }
      throw error
    }
  }

  async searchCities(query: string) {
    if (!API_KEY) {
      console.error("[v0] API_KEY is missing. Cannot search cities.")
      throw new Error("API key not configured")
    }
    const endpoint = `/search.json?q=${encodeURIComponent(query)}&key=${API_KEY}`
    console.log("[v0] Searching cities with endpoint:", endpoint.replace(API_KEY, "***"))
    const response = await this.fetchWithRetry(endpoint, {
      cache: false,
    })
    return response
  }

  async getWeatherByCoordinates(lat: number, lon: number, days = 7) {
    if (!API_KEY) {
      throw new Error("API key not configured")
    }
    return this.fetchWithRetry(`/forecast.json?q=${lat},${lon}&days=${days}&aqi=yes&alerts=yes&key=${API_KEY}`, {
      cacheDuration: 600,
    })
  }

  async getWeatherByCity(city: string, days = 7) {
    if (!API_KEY) {
      throw new Error("API key not configured")
    }
    return this.fetchWithRetry(
      `/forecast.json?q=${encodeURIComponent(city)}&days=${days}&aqi=yes&alerts=yes&key=${API_KEY}`,
      { cacheDuration: 600 },
    )
  }
}

export const apiClient = new ApiClient()
