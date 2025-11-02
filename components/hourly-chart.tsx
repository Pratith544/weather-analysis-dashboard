"use client"

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

interface HourlyData {
  time: string
  temp: number
  condition: string
}

interface HourlyChartProps {
  data: HourlyData[]
  isCelsius: boolean
}

export function HourlyChart({ data, isCelsius }: HourlyChartProps) {
  const chartData = data.map((item) => ({
    time: item.time,
    temp: isCelsius ? item.temp : (item.temp * 9) / 5 + 32,
    condition: item.condition,
  }))

  return (
    <div className="rounded-2xl bg-card border border-border/50 p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">Hourly Temperature</h3>
      <ChartContainer config={{}} className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.8} />
                <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="time" stroke="var(--color-muted-foreground)" />
            <YAxis stroke="var(--color-muted-foreground)" />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Area
              type="monotone"
              dataKey="temp"
              stroke="var(--color-primary)"
              fillOpacity={1}
              fill="url(#colorTemp)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </ChartContainer>
    </div>
  )
}
