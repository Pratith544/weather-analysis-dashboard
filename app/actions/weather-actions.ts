"use server"

import { apiClient } from "@/lib/api-client"

export async function searchCitiesAction(query: string) {
  try {
    return await apiClient.searchCities(query)
  } catch (error) {
    console.error("Error searching cities:", error)
    throw new Error("Failed to search cities")
  }
}

export async function getWeatherByCityAction(city: string, days = 7) {
  try {
    return await apiClient.getWeatherByCity(city, days)
  } catch (error) {
    console.error("Error fetching weather:", error)
    throw new Error("Failed to fetch weather data")
  }
}

export async function getWeatherByCoordinatesAction(lat: number, lon: number, days = 7) {
  try {
    return await apiClient.getWeatherByCoordinates(lat, lon, days)
  } catch (error) {
    console.error("Error fetching weather:", error)
    throw new Error("Failed to fetch weather data")
  }
}
