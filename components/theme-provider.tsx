"use client"

import React, { createContext, useContext, useEffect, useState } from "react"
import { loadConfig, saveConfig, type ThemeConfig, type ThemeColors } from "@/lib/config"

interface ThemeContextType {
  theme: ThemeConfig;
  setTheme: (theme: ThemeConfig) => void;
  mode: "light" | "dark";
  toggleMode: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

const fallbackTheme: ThemeConfig = {
  light: {
    primaryColor: "#E60000",
    secondaryColor: "#990000",
    backgroundColor: "#FFFFFF",
    textColor: "#1c1917",
    accentColor: "#FF0000",
  },
  dark: {
    primaryColor: "#E60000",
    secondaryColor: "#990000",
    backgroundColor: "#0A0A0A",
    textColor: "#F3F4F6",
    accentColor: "#FF0000",
  }
}

function getInitialMode(): "light" | "dark" {
  if (typeof document !== "undefined") {
    if (document.documentElement.classList.contains("dark")) return "dark"
    if (document.documentElement.classList.contains("light")) return "light"
  }
  return "dark"
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeConfig>(fallbackTheme)
  const [mode, setMode] = useState<"light" | "dark">(getInitialMode)

  useEffect(() => {
    // Initial mode detection
    try {
      const savedMode = localStorage.getItem("portfolio-theme-mode") as "light" | "dark"
      if (savedMode) {
        setMode(savedMode)
      } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
        setMode("light")
      }
    } catch (e) {
      console.warn("localStorage not available, using default mode", e)
    }

    // Initial theme load
    loadConfig()
      .then((cfg) => {
        if (cfg.theme && cfg.theme.light && cfg.theme.dark) {
          setThemeState(cfg.theme)
        }
      })
      .catch((e) => console.error("Failed to load config", e))
  }, [])

  // Listen for config updates from admin panel
  useEffect(() => {
    const handleConfigUpdate = () => {
      loadConfig()
        .then((cfg) => {
          if (cfg.theme && cfg.theme.light && cfg.theme.dark) {
            setThemeState(cfg.theme)
          }
        })
        .catch(console.error)
    }
    window.addEventListener("portfolioConfigUpdated", handleConfigUpdate)
    return () => window.removeEventListener("portfolioConfigUpdated", handleConfigUpdate)
  }, [])

  // Apply CSS variables whenever theme OR mode changes
  useEffect(() => {
    const currentColors = mode === "light" ? theme.light : theme.dark
    applyCssVariables(currentColors)
    
    // Also toggle a class on the body for standard tailwind dark mode if needed
    if (mode === "dark") {
      document.documentElement.classList.add("dark")
      document.documentElement.classList.remove("light")
    } else {
      document.documentElement.classList.add("light")
      document.documentElement.classList.remove("dark")
    }
  }, [theme, mode])

  const toggleMode = () => {
    setMode(prev => {
      const newMode = prev === "light" ? "dark" : "light"
      try {
        localStorage.setItem("portfolio-theme-mode", newMode)
      } catch (e) {
        console.warn("localStorage not available, mode saved in memory only", e)
      }
      return newMode
    })
  }

  const setTheme = (newTheme: ThemeConfig) => {
    setThemeState(newTheme)
    // Update config in localStorage
    loadConfig().then((cfg) => {
      const updated = { ...cfg, theme: newTheme }
      saveConfig(updated)
    })
  }

  const applyCssVariables = (t: ThemeColors) => {
    const root = document.documentElement
    // Core accent colors
    root.style.setProperty("--primary", t.primaryColor)
    root.style.setProperty("--secondary", t.secondaryColor)
    root.style.setProperty("--bg", t.backgroundColor)
    root.style.setProperty("--text", t.textColor)
    root.style.setProperty("--accent", t.accentColor)
    root.style.setProperty("--accent-primary", t.accentColor || t.primaryColor)
    root.style.setProperty("--accent-secondary", t.secondaryColor || t.accentColor)
    root.style.setProperty("--hero-text-start", mode === "dark" ? "#ffffff" : t.textColor)
    root.style.setProperty("--hero-text-mid", mode === "dark" ? "#ffffff" : t.textColor)

    // Background & surface colors derived from background
    root.style.setProperty("--bg-primary", t.backgroundColor)
    root.style.setProperty("--bg-secondary", lightenColor(t.backgroundColor, mode === "dark" ? 0.03 : -0.03))
    root.style.setProperty("--text-primary", t.textColor)
    // Text secondary is a mix of text and background for softer contrast
    root.style.setProperty("--text-secondary", mixColors(t.textColor, t.backgroundColor, 0.45))

    // Surface / glass layers based on background
    root.style.setProperty("--surface", addAlpha(lightenColor(t.backgroundColor, mode === "dark" ? 0.05 : -0.02), 0.72))
    root.style.setProperty("--surface-strong", addAlpha(lightenColor(t.backgroundColor, mode === "dark" ? 0.08 : -0.04), 0.92))
    root.style.setProperty("--glass-bg", addAlpha(lightenColor(t.backgroundColor, mode === "dark" ? 0.04 : -0.02), 0.65))
    // Accent soft — a very light tint of the accent color mapped over the background
    root.style.setProperty("--accent-soft", mixColors(t.accentColor, t.backgroundColor, mode === "dark" ? 0.85 : 0.90))

    // Gradient
    root.style.setProperty(
      "--gradient-main",
      `linear-gradient(115deg, ${t.secondaryColor || t.accentColor} 0%, ${t.accentColor || t.primaryColor} 45%, ${t.primaryColor} 100%)`
    )
    root.style.setProperty("--ring-soft", `color-mix(in srgb, ${t.accentColor} 28%, transparent)`)
    root.style.setProperty("--card-border", `color-mix(in srgb, ${t.accentColor} 22%, transparent)`)
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme, mode, toggleMode }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }
  return context
}

// --- Color utility helpers ---

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "")
  const bigint = parseInt(h.length === 3 ? h.split("").map(c => c + c).join("") : h, 16)
  return [(bigint >> 16) & 255, (bigint >> 8) & 255, bigint & 255]
}

function rgbToHex(r: number, g: number, b: number): string {
  return "#" + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("")
}

function lightenColor(hex: string, amount: number): string {
  try {
    const [r, g, b] = hexToRgb(hex)
    return rgbToHex(
      r + (255 - r) * amount,
      g + (255 - g) * amount,
      b + (255 - b) * amount
    )
  } catch {
    return hex
  }
}

function mixColors(color1: string, color2: string, weight: number): string {
  try {
    const [r1, g1, b1] = hexToRgb(color1)
    const [r2, g2, b2] = hexToRgb(color2)
    return rgbToHex(
      r1 * (1 - weight) + r2 * weight,
      g1 * (1 - weight) + g2 * weight,
      b1 * (1 - weight) + b2 * weight
    )
  } catch {
    return color1
  }
}

function addAlpha(hex: string, alpha: number): string {
  try {
    const [r, g, b] = hexToRgb(hex)
    return `rgba(${r}, ${g}, ${b}, ${alpha})`
  } catch {
    return hex
  }
}
