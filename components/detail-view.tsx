"use client"

import { ArrowLeft, Cloud, CloudRain, Sun, Wind, Droplets } from "lucide-react"
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

interface City {
  id: string
  name: string
  region: string
  country: string
  current: any
}

interface DetailViewProps {
  city: City
  onBack: () => void
  isCelsius: boolean
}

export function DetailView({ city, onBack, isCelsius }: DetailViewProps) {
  // Mock forecast data
  const forecastData = [
    { time: "00:00", temp: 18, condition: "Clear" },
    { time: "04:00", temp: 16, condition: "Clear" },
    { time: "08:00", temp: 14, condition: "Cloudy" },
    { time: "12:00", temp: 22, condition: "Sunny" },
    { time: "16:00", temp: 25, condition: "Sunny" },
    { time: "20:00", temp: 20, condition: "Cloudy" },
    { time: "24:00", temp: 17, condition: "Clear" },
  ]

  const precipitationData = [
    { day: "Mon", rain: 2, snow: 0 },
    { day: "Tue", rain: 5, snow: 0 },
    { day: "Wed", rain: 0, snow: 2 },
    { day: "Thu", rain: 1, snow: 0 },
    { day: "Fri", rain: 0, snow: 0 },
    { day: "Sat", rain: 3, snow: 0 },
    { day: "Sun", rain: 1, snow: 0 },
  ]

  const fiveDayForecast = [
    {
      day: "Monday",
      date: "Jan 15",
      highTemp: 24,
      lowTemp: 18,
      condition: "Sunny",
      chanceOfRain: 5,
      icon: "sun",
      wind: 12,
    },
    {
      day: "Tuesday",
      date: "Jan 16",
      highTemp: 22,
      lowTemp: 17,
      condition: "Cloudy",
      chanceOfRain: 15,
      icon: "cloud",
      wind: 15,
    },
    {
      day: "Wednesday",
      date: "Jan 17",
      highTemp: 19,
      lowTemp: 14,
      condition: "Rainy",
      chanceOfRain: 85,
      icon: "rain",
      wind: 20,
    },
    {
      day: "Thursday",
      date: "Jan 18",
      highTemp: 20,
      lowTemp: 15,
      condition: "Partly Cloudy",
      chanceOfRain: 25,
      icon: "cloud",
      wind: 14,
    },
    {
      day: "Friday",
      date: "Jan 19",
      highTemp: 23,
      lowTemp: 17,
      condition: "Sunny",
      chanceOfRain: 10,
      icon: "sun",
      wind: 11,
    },
  ]

  const getWeatherIcon = (iconType: string) => {
    const iconClass = "h-10 w-10"
    switch (iconType) {
      case "rain":
        return <CloudRain className={`${iconClass} text-accent`} />
      case "cloud":
        return <Cloud className={`${iconClass} text-muted-foreground`} />
      case "sun":
      default:
        return <Sun className={`${iconClass} text-secondary`} />
    }
  }

  const temp = isCelsius ? Math.round(city.current.tempC) : Math.round(city.current.tempF)
  const unit = isCelsius ? "°C" : "°F"

  const convertTemp = (celsius: number): number => {
    return Math.round((celsius * 9) / 5 + 32)
  }

  const convertedForecast = fiveDayForecast.map((forecast) => ({
    ...forecast,
    highTemp: isCelsius ? forecast.highTemp : convertTemp(forecast.highTemp),
    lowTemp: isCelsius ? forecast.lowTemp : convertTemp(forecast.lowTemp),
  }))

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-4"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to Dashboard
        </button>

        <div className="rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 p-8">
          <h2 className="text-4xl font-bold text-foreground mb-2">{city.name}</h2>
          <p className="text-lg text-muted-foreground mb-6">
            {city.region}, {city.country}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <div className="flex items-baseline gap-3 mb-4">
                <span className="text-6xl font-bold text-primary">{temp}</span>
                <span className="text-2xl text-muted-foreground">{unit}</span>
              </div>
              <p className="text-lg text-muted-foreground">{city.current.condition}</p>
              <p className="text-sm text-muted-foreground mt-2">
                Feels like {isCelsius ? Math.round(city.current.feelsLikeC) : Math.round(city.current.feelsLikeF)}
                {unit}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card rounded-lg p-4 border border-border/50">
                <p className="text-sm text-muted-foreground mb-1">Humidity</p>
                <p className="text-2xl font-bold text-foreground">{Math.round(city.current.humidity)}%</p>
              </div>
              <div className="bg-card rounded-lg p-4 border border-border/50">
                <p className="text-sm text-muted-foreground mb-1">UV Index</p>
                <p className="text-2xl font-bold text-foreground">{city.current.uvIndex}</p>
              </div>
              <div className="bg-card rounded-lg p-4 border border-border/50">
                <p className="text-sm text-muted-foreground mb-1">Visibility</p>
                <p className="text-2xl font-bold text-foreground">{city.current.visibility} km</p>
              </div>
              <div className="bg-card rounded-lg p-4 border border-border/50">
                <p className="text-sm text-muted-foreground mb-1">Pressure</p>
                <p className="text-2xl font-bold text-foreground">{city.current.pressure} mb</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Temperature Trend */}
        <div className="rounded-2xl bg-card border border-border/50 p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Temperature Trend</h3>
          <ChartContainer config={{}} className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={forecastData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="time" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line
                  type="monotone"
                  dataKey="temp"
                  stroke="var(--color-primary)"
                  strokeWidth={2}
                  dot={{ fill: "var(--color-primary)", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>

        {/* Precipitation */}
        <div className="rounded-2xl bg-card border border-border/50 p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Weekly Precipitation</h3>
          <ChartContainer config={{}} className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={precipitationData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="day" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Legend />
                <Bar dataKey="rain" fill="var(--color-accent)" />
                <Bar dataKey="snow" fill="var(--color-chart-1)" />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
      </div>

      {/* 5-Day Forecast */}
      <div className="rounded-2xl bg-card border border-border/50 p-6">
        <h3 className="text-lg font-semibold text-foreground mb-6">5-Day Forecast</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {convertedForecast.map((forecast, i) => (
            <div
              key={i}
              className="rounded-xl bg-gradient-to-br from-primary/5 to-accent/5 border border-border/50 p-5 hover:shadow-md transition-shadow flex flex-col"
            >
              {/* Day and Date */}
              <div className="mb-4">
                <p className="font-semibold text-foreground text-sm">{forecast.day}</p>
                <p className="text-xs text-muted-foreground">{forecast.date}</p>
              </div>

              {/* Weather Icon */}
              <div className="flex justify-center mb-4">{getWeatherIcon(forecast.icon)}</div>

              {/* Weather Condition */}
              <p className="text-xs text-muted-foreground text-center mb-4">{forecast.condition}</p>

              {/* Temperature Range */}
              <div className="bg-background/50 rounded-lg p-3 mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-muted-foreground">High</span>
                  <span className="font-bold text-foreground">
                    {forecast.highTemp}
                    {unit}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-muted-foreground">Low</span>
                  <span className="font-semibold text-foreground">
                    {forecast.lowTemp}
                    {unit}
                  </span>
                </div>
              </div>

              {/* Rain Chance and Wind */}
              <div className="space-y-2 text-xs">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Droplets className="h-4 w-4 text-accent" />
                  <span>{forecast.chanceOfRain}%</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Wind className="h-4 w-4 text-primary" />
                  <span>{forecast.wind} km/h</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
