"use client"

import { usePortfolioConfig } from "@/lib/useConfig"

export function Footer() {
  const config = usePortfolioConfig()
  const footerText = config?.footer?.text || "© 2026 Muhammad Osama. Crafting digital experiences with passion."

  return (
    <footer className="border-t border-[color:var(--card-border)] px-6 py-3">
      <div className="mx-auto ">
        <div className="flex items-center justify-center">
          <p className="text-center text-sm text-[color:var(--text-secondary)]">
            {footerText}
          </p>
        </div>
      </div>
    </footer>
  )
}
