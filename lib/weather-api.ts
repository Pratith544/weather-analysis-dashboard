// Weather API integration utilities
// Replace with actual WeatherAPI.com calls when API key is available

export interface WeatherResponse {
  current: {
    tempC: number
    tempF: number
    condition: { text: string; icon: string }
    humidity: number
    windKph: number
    windMph: number
    visibilityKm: number
    visMiles: number
    pressure_mb: number
    feels_like_c: number
    feels_like_f: number
    uv: number
  }
  forecast?: {
    forecastday: Array<{
      date: string
      day: {
        maxtemp_c: number
        maxtemp_f: number
        mintemp_c: number
        mintemp_f: number
        condition: { text: string; icon: string }
        daily_chance_of_rain: number
        daily_chance_of_snow: number
      }
      astro: {
        sunrise: string
        sunset: string
      }
      hour: Array<{
        time: string
        temp_c: number
        temp_f: number
        condition: { text: string }
      }>
    }>
  }
}

export interface SearchResult {
  id: string | number
  name: string
  region: string
  country: string
  lat: number
  lon: number
  url?: string
}

// Mock implementation - replace with actual API calls
export async function searchCities(query: string): Promise<SearchResult[]> {
  // In production, this would call WeatherAPI.com autocomplete
  // Example: https://api.weatherapi.com/v1/current.json?key=YOUR_KEY&q={query}&aqi=yes

  const mockResults: SearchResult[] = [
    { id: 1, name: "London", region: "England", country: "United Kingdom", lat: 51.51, lon: -0.13 },
    { id: 2, name: "Los Angeles", region: "California", country: "United States", lat: 34.05, lon: -118.24 },
    { id: 3, name: "Tokyo", region: "Tokyo", country: "Japan", lat: 35.67, lon: 139.65 },
    { id: 4, name: "Sydney", region: "New South Wales", country: "Australia", lat: -33.87, lon: 151.21 },
    { id: 5, name: "Paris", region: "Île-de-France", country: "France", lat: 48.86, lon: 2.29 },
  ].filter((r) => r.name.toLowerCase().includes(query.toLowerCase()))

  return mockResults
}

export async function getWeather(lat: number, lon: number, days = 7): Promise<WeatherResponse> {
  // In production, this would call WeatherAPI.com
  // Example: https://api.weatherapi.com/v1/forecast.json?key=YOUR_KEY&q={lat},{lon}&days={days}&aqi=yes

  // Mock response
  return {
    current: {
      tempC: 20 + Math.random() * 10,
      tempF: 68 + Math.random() * 18,
      condition: { text: "Partly Cloudy", icon: "02d" },
      humidity: 60 + Math.random() * 30,
      windKph: 10 + Math.random() * 20,
      windMph: 6 + Math.random() * 12,
      visibilityKm: 10,
      visMiles: 6,
      pressure_mb: 1013,
      feels_like_c: 20,
      feels_like_f: 68,
      uv: 5,
    },
  }
}

export async function getWeatherByQuery(query: string): Promise<WeatherResponse> {
  // In production, this would call WeatherAPI.com with city name
  return getWeather(0, 0)
}
