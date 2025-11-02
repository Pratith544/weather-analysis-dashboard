import { jwtDecode } from "jwt-decode"

interface DecodedToken {
  sub: string
  email: string
  name: string
  picture?: string
  iat: number
  exp: number
}

export const googleAuthConfig = {
  clientId: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "",
}

export function initializeGoogleAuth() {
  if (typeof window === "undefined") return

  // Initialize Google Sign-In
  if (window.google && !window.google.accounts.id) {
    console.error("Google Sign-In library not loaded")
    return
  }
}

export function decodeGoogleToken(token: string): DecodedToken | null {
  try {
    return jwtDecode<DecodedToken>(token)
  } catch (error) {
    console.error("Failed to decode token:", error)
    return null
  }
}

export function saveAuthToken(token: string) {
  localStorage.setItem("google_auth_token", token)
}

export function getAuthToken(): string | null {
  if (typeof window === "undefined") return null
  return localStorage.getItem("google_auth_token")
}

export function clearAuthToken() {
  localStorage.removeItem("google_auth_token")
}

export function isTokenExpired(token: string): boolean {
  const decoded = decodeGoogleToken(token)
  if (!decoded) return true
  return Date.now() >= decoded.exp * 1000
}

export function getCurrentUser() {
  const token = getAuthToken()
  if (!token || isTokenExpired(token)) return null
  return decodeGoogleToken(token)
}
