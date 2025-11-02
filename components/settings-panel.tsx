"use client"

import { X } from "lucide-react"

interface SettingsPanelProps {
  isCelsius: boolean
  theme: "light" | "dark"
  onSave: (prefs: any) => void
  onClose: () => void
}

export function SettingsPanel({ isCelsius, theme, onSave, onClose }: SettingsPanelProps) {
  const handleSave = () => {
    const tempUnit = (document.getElementById("temp-unit") as HTMLSelectElement)?.value === "celsius"
    const selectedTheme = (document.getElementById("theme") as HTMLSelectElement)?.value as "light" | "dark"

    onSave({
      isCelsius: tempUnit,
      theme: selectedTheme,
    })
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end md:items-center justify-center">
      <div className="w-full md:w-96 rounded-t-2xl md:rounded-2xl bg-card border border-border shadow-lg">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">Preferences</h2>
          <button onClick={onClose} className="p-2 hover:bg-muted rounded-lg transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Temperature Unit */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-3">Temperature Unit</label>
            <div className="flex gap-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  id="temp-unit"
                  name="temp-unit"
                  value="celsius"
                  defaultChecked={isCelsius}
                  className="w-4 h-4"
                />
                <span className="text-sm text-foreground">Celsius (°C)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="temp-unit"
                  value="fahrenheit"
                  defaultChecked={!isCelsius}
                  className="w-4 h-4"
                />
                <span className="text-sm text-foreground">Fahrenheit (°F)</span>
              </label>
            </div>
          </div>

          {/* Theme */}
          <div>
            <label htmlFor="theme" className="block text-sm font-medium text-foreground mb-3">
              Theme
            </label>
            <select
              id="theme"
              defaultValue={theme}
              className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </div>
        </div>

        <div className="flex gap-3 p-6 border-t border-border">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 rounded-lg border border-border text-foreground hover:bg-muted transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  )
}
