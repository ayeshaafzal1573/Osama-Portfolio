// lib/useConfig.ts
"use client"

import { useEffect, useState } from "react"
import { loadConfig, type PortfolioConfig } from "@/lib/config"

/**
 * Hook that loads the portfolio configuration from localStorage (or default JSON)
 * and updates when the configuration is saved via `saveConfig`.
 * Components can use this hook to reactively render the latest data.
 */
export function usePortfolioConfig() {
  const [config, setConfig] = useState<PortfolioConfig | null>(null)

  useEffect(() => {
    // Initial load
    loadConfig().then(setConfig).catch(console.error)
    // Listen for updates dispatched by saveConfig
    const handler = () => {
      loadConfig().then(setConfig).catch(console.error)
    }
    window.addEventListener("portfolioConfigUpdated", handler)
    return () => {
      window.removeEventListener("portfolioConfigUpdated", handler)
    }
  }, [])

  return config
}
