"use client"

import { useState, useEffect } from "react"
import { LogOut } from "lucide-react"
import { saveAuthToken, getCurrentUser, clearAuthToken } from "@/lib/auth"

interface AuthButtonUser {
  sub: string
  email: string
  name: string
  picture?: string
}

interface AuthButtonProps {
  onAuthChange?: (user: AuthButtonUser | null) => void
}

declare global {
  interface Window {
    google: {
      accounts: {
        id: {
          initialize: (config: any) => void
          renderButton: (element: HTMLElement | null, config: any) => void
          disableAutoSelect: () => void
        }
      }
    }
  }
}

export function AuthButton({ onAuthChange }: AuthButtonProps) {
  const [user, setUser] = useState<AuthButtonUser | null>(null)
  const [showDropdown, setShowDropdown] = useState(false)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    if (!isClient) return

    // Check if user is already logged in
    const currentUser = getCurrentUser()
    if (currentUser) {
      setUser(currentUser as AuthButtonUser)
      onAuthChange?.(currentUser as AuthButtonUser)
    }

    // Wait for Google Sign-In script to load
    const checkGoogleLoaded = setInterval(() => {
      if (window.google?.accounts?.id) {
        clearInterval(checkGoogleLoaded)

        const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID
        if (!clientId) {
          console.error("[v0] NEXT_PUBLIC_GOOGLE_CLIENT_ID is not set")
          return
        }

        window.google.accounts.id.initialize({
          client_id: clientId,
          callback: handleCredentialResponse,
        })

        // Render the button
        const buttonElement = document.getElementById("google-signin-button")
        if (buttonElement) {
          window.google.accounts.id.renderButton(buttonElement, {
            theme: "outline",
            size: "large",
            text: "signin_with",
          })
        }
      }
    }, 100)

    return () => clearInterval(checkGoogleLoaded)
  }, [isClient])

  const handleCredentialResponse = (response: any) => {
    if (response.credential) {
      console.log("[v0] Google Sign-In successful")
      // Save token to localStorage
      saveAuthToken(response.credential)

      // Decode and set user
      const jwt = response.credential
      try {
        const base64Url = jwt.split(".")[1]
        const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/")
        const decoded = JSON.parse(atob(base64))
        setUser(decoded)
        onAuthChange?.(decoded)
      } catch (error) {
        console.error("Failed to decode JWT:", error)
      }
    }
  }

  const handleSignOut = () => {
    clearAuthToken()
    setUser(null)
    onAuthChange?.(null)
    setShowDropdown(false)

    if (window.google?.accounts?.id) {
      window.google.accounts.id.disableAutoSelect()
    }
  }

  if (!isClient) {
    return null
  }

  if (user) {
    return (
      <div className="relative">
        <button
          onClick={() => setShowDropdown(!showDropdown)}
          className="flex items-center gap-2 rounded-lg px-4 py-2 hover:bg-muted transition-colors"
        >
          {user.picture && (
            <img src={user.picture || "/placeholder.svg"} alt={user.name} className="h-8 w-8 rounded-full" />
          )}
          {!user.picture && (
            <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
              <span className="text-xs font-bold text-primary-foreground">{user.name.charAt(0).toUpperCase()}</span>
            </div>
          )}
          <span className="text-sm font-medium text-foreground">{user.name}</span>
        </button>

        {showDropdown && (
          <div className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-lg z-50">
            <div className="px-4 py-3 border-b border-border/50">
              <p className="text-sm font-semibold text-foreground">{user.name}</p>
              <p className="text-xs text-muted-foreground">{user.email}</p>
            </div>
            <button
              onClick={handleSignOut}
              className="w-full px-4 py-2 text-left text-sm text-foreground hover:bg-muted transition-colors flex items-center gap-2"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>
        )}
      </div>
    )
  }

  return (
    <div id="google-signin-button" className="flex justify-center">
      {/* Google Sign-In button will be rendered here by the Google library */}
    </div>
  )
}
