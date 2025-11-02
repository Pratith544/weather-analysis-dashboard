"use client"

import { AlertCircle } from "lucide-react"

interface AirQualityIndicatorProps {
  aqi: number
  pm25: number
  pm10: number
  o3: number
}

export function AirQualityIndicator({ aqi, pm25, pm10, o3 }: AirQualityIndicatorProps) {
  const getAQILevel = (value: number) => {
    if (value <= 50) return { label: "Good", color: "bg-green-500", textColor: "text-green-600" }
    if (value <= 100) return { label: "Moderate", color: "bg-yellow-500", textColor: "text-yellow-600" }
    if (value <= 150) return { label: "Unhealthy for Sensitive", color: "bg-orange-500", textColor: "text-orange-600" }
    if (value <= 200) return { label: "Unhealthy", color: "bg-red-500", textColor: "text-red-600" }
    if (value <= 300) return { label: "Very Unhealthy", color: "bg-purple-600", textColor: "text-purple-700" }
    return { label: "Hazardous", color: "bg-red-800", textColor: "text-red-900" }
  }

  const aqiLevel = getAQILevel(aqi)

  return (
    <div className="rounded-2xl bg-card border border-border/50 p-6">
      <div className="flex items-center gap-3 mb-4">
        <AlertCircle className={`h-5 w-5 ${aqiLevel.textColor}`} />
        <h3 className="text-lg font-semibold text-foreground">Air Quality</h3>
      </div>

      <div className="mb-6">
        <div className={`${aqiLevel.color} h-3 rounded-full w-full mb-2`} />
        <p className="text-sm text-muted-foreground">Index: {aqi}</p>
        <p className={`font-semibold ${aqiLevel.textColor}`}>{aqiLevel.label}</p>
      </div>

      <div className="grid grid-cols-3 gap-3 text-sm">
        <div>
          <p className="text-muted-foreground text-xs">PM 2.5</p>
          <p className="font-semibold text-foreground">{pm25.toFixed(1)}</p>
        </div>
        <div>
          <p className="text-muted-foreground text-xs">PM 10</p>
          <p className="font-semibold text-foreground">{pm10.toFixed(1)}</p>
        </div>
        <div>
          <p className="text-muted-foreground text-xs">O3</p>
          <p className="font-semibold text-foreground">{o3.toFixed(1)}</p>
        </div>
      </div>
    </div>
  )
}
