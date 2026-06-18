"use client";

import { useState, useEffect } from "react";
import { usePortfolioConfig } from "@/lib/useConfig";
import { saveConfig, type ThemeConfig, type ThemeColors } from "@/lib/config";
import { showToast } from "@/components/admin/Toast";
import { Sparkles, Sun, Moon } from "lucide-react";

const PRESETS = [
  {
    name: "Classic Red (Default)",
    emoji: "🔴",
    theme: {
      light: {
        primaryColor: "#E60000",
        secondaryColor: "#990000",
        backgroundColor: "#FFFFFF",
        textColor: "#000000",
        accentColor: "#FF0000",
      },
      dark: {
        primaryColor: "#E60000",
        secondaryColor: "#990000",
        backgroundColor: "#0A0A0A",
        textColor: "#F3F4F6",
        accentColor: "#FF0000",
      }
    },
  },
  {
    name: "Midnight Blue",
    emoji: "🌌",
    theme: {
      light: {
        primaryColor: "#1E3A8A",
        secondaryColor: "#1E40AF",
        backgroundColor: "#F0F4F8",
        textColor: "#0F172A",
        accentColor: "#2563EB",
      },
      dark: {
        primaryColor: "#3B82F6",
        secondaryColor: "#1D4ED8",
        backgroundColor: "#0B1120",
        textColor: "#F8FAFC",
        accentColor: "#60A5FA",
      }
    },
  },
  {
    name: "Monochrome",
    emoji: "⬛",
    theme: {
      light: {
        primaryColor: "#475569",
        secondaryColor: "#334155",
        backgroundColor: "#F8FAFC",
        textColor: "#0F172A",
        accentColor: "#1E293B",
      },
      dark: {
        primaryColor: "#94A3B8",
        secondaryColor: "#64748B",
        backgroundColor: "#0F172A",
        textColor: "#F8FAFC",
        accentColor: "#CBD5E1",
      }
    },
  },
  {
    name: "Forest Green",
    emoji: "🌲",
    theme: {
      light: {
        primaryColor: "#166534",
        secondaryColor: "#14532D",
        backgroundColor: "#F0FDF4",
        textColor: "#064E3B",
        accentColor: "#15803D",
      },
      dark: {
        primaryColor: "#22C55E",
        secondaryColor: "#16A34A",
        backgroundColor: "#022C22",
        textColor: "#ECFDF5",
        accentColor: "#4ADE80",
      }
    },
  },
  {
    name: "Slate & Orange",
    emoji: "🔥",
    theme: {
      light: {
        primaryColor: "#EA580C",
        secondaryColor: "#C2410C",
        backgroundColor: "#F1F5F9",
        textColor: "#0F172A",
        accentColor: "#F97316",
      },
      dark: {
        primaryColor: "#F97316",
        secondaryColor: "#EA580C",
        backgroundColor: "#0F172A",
        textColor: "#F8FAFC",
        accentColor: "#FB923C",
      }
    },
  },
];

const COLOR_FIELDS = [
  { key: "primaryColor", label: "Primary Color", description: "Main brand color used for gradients" },
  { key: "secondaryColor", label: "Secondary Color", description: "Supporting accent for gradient ends" },
  { key: "accentColor", label: "Accent Color", description: "Buttons, links, and interactive highlights" },
  { key: "backgroundColor", label: "Background Color", description: "Page background across the portfolio" },
  { key: "textColor", label: "Text Color", description: "Main heading and body text color" },
];

export default function ThemeEditor() {
  const config = usePortfolioConfig();
  const [theme, setTheme] = useState<ThemeConfig>(PRESETS[0].theme);
  const [editMode, setEditMode] = useState<"light" | "dark">("dark");

  useEffect(() => {
    if (config?.theme && config.theme.light && config.theme.dark) {
      setTheme(config.theme);
    }
  }, [config]);

  const handleChange = (key: keyof ThemeColors, value: string) => {
    setTheme((prev) => ({
      ...prev,
      [editMode]: {
        ...prev[editMode],
        [key]: value,
      },
    }));
  };

  const applyPreset = (preset: typeof PRESETS[0]) => {
    setTheme(preset.theme);
    showToast(`${preset.name} preset applied — click Save to keep it`, "info");
  };

  const handleSave = () => {
    if (!config) return;
    const newConfig = { ...config, theme };
    saveConfig(newConfig);
    showToast("Theme saved and applied to portfolio!", "success");
  };

  const currentColors = theme[editMode];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="font-sora text-2xl font-bold text-[color:var(--text-primary)] flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-[color:var(--accent-primary)]" />
          Theme Settings
        </h2>
        <p className="mt-1 text-sm text-[color:var(--text-secondary)]">
          Choose a preset or customize individual colors. Changes apply to the entire portfolio.
        </p>
      </div>

      {/* Preset Buttons */}
      <div>
        <label className="mb-3 block text-xs font-bold uppercase tracking-wider text-[color:var(--text-secondary)]">
          Quick Presets (Men's Decent Colors)
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {PRESETS.map((preset) => (
            <button
              key={preset.name}
              onClick={() => applyPreset(preset)}
              className="group relative flex items-center gap-3 rounded-xl border border-[color:var(--card-border)] bg-[color:var(--surface-strong)] p-3 text-left transition-all duration-200 hover:scale-[1.02] hover:shadow-md"
            >
              <div
                className="h-8 w-8 shrink-0 rounded-lg shadow-inner"
                style={{
                  background: `linear-gradient(135deg, ${preset.theme.light.primaryColor}, ${preset.theme.dark.backgroundColor})`,
                }}
              />
              <div>
                <p className="text-sm font-bold text-[color:var(--text-primary)]">
                  {preset.emoji} {preset.name}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Mode Toggle */}
      <div className="flex items-center gap-2 rounded-xl bg-slate-200/50 p-1 dark:bg-slate-800/50 w-fit">
        <button
          onClick={() => setEditMode("light")}
          className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition-all duration-200 ${
            editMode === "light"
              ? "bg-white text-black shadow-sm dark:bg-slate-700 dark:text-white"
              : "text-[color:var(--text-secondary)] hover:text-[color:var(--text-primary)]"
          }`}
        >
          <Sun className="h-4 w-4" /> Editing Light Mode
        </button>
        <button
          onClick={() => setEditMode("dark")}
          className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition-all duration-200 ${
            editMode === "dark"
              ? "bg-white text-black shadow-sm dark:bg-slate-700 dark:text-white"
              : "text-[color:var(--text-secondary)] hover:text-[color:var(--text-primary)]"
          }`}
        >
          <Moon className="h-4 w-4" /> Editing Dark Mode
        </button>
      </div>

      {/* Color Fields */}
      <div>
        <label className="mb-3 block text-xs font-bold uppercase tracking-wider text-[color:var(--text-secondary)]">
          Custom Colors ({editMode === "light" ? "Light" : "Dark"} Palette)
        </label>
        <div className="space-y-3">
          {COLOR_FIELDS.map(({ key, label, description }) => (
            <div
              key={key}
              className="flex flex-col gap-2 rounded-xl border border-[color:var(--card-border)] bg-[color:var(--surface-strong)] p-4 sm:flex-row sm:items-center"
            >
              <div className="w-44 shrink-0">
                <p className="text-sm font-bold text-[color:var(--text-primary)]">{label}</p>
                <p className="text-[11px] text-[color:var(--text-secondary)]">{description}</p>
              </div>
              <div className="flex flex-1 items-center gap-3">
                <div className="relative">
                  <input
                    type="color"
                    value={currentColors[key as keyof ThemeColors] || "#000000"}
                    onChange={(e) => handleChange(key as keyof ThemeColors, e.target.value)}
                    className="h-10 w-14 cursor-pointer rounded-lg border border-[color:var(--card-border)] bg-transparent p-0.5"
                  />
                </div>
                <input
                  type="text"
                  value={currentColors[key as keyof ThemeColors] || ""}
                  onChange={(e) => handleChange(key as keyof ThemeColors, e.target.value)}
                  className="input-shell flex-1 rounded-lg px-3 py-2 text-sm font-mono"
                  placeholder="#000000"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Preview */}
      <div>
        <label className="mb-3 block text-xs font-bold uppercase tracking-wider text-[color:var(--text-secondary)]">
          Preview ({editMode === "light" ? "Light" : "Dark"} Mode)
        </label>
        <div
          className="rounded-2xl border p-6 transition-all duration-300"
          style={{
            background: currentColors.backgroundColor,
            borderColor: `${currentColors.accentColor}33`,
          }}
        >
          <div className="flex items-center gap-4 mb-4">
            <div
              className="h-12 w-12 rounded-xl"
              style={{
                background: `linear-gradient(135deg, ${currentColors.primaryColor}, ${currentColors.secondaryColor})`,
              }}
            />
            <div>
              <h4 className="text-lg font-bold" style={{ color: currentColors.textColor }}>
                Sample Heading
              </h4>
              <p className="text-sm" style={{ color: currentColors.textColor, opacity: 0.6 }}>
                This is how text will look
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              className="rounded-lg px-4 py-2 text-sm font-bold text-white"
              style={{
                background: `linear-gradient(115deg, ${currentColors.secondaryColor}, ${currentColors.accentColor})`,
              }}
            >
              Primary Button
            </button>
            <button
              className="rounded-lg border px-4 py-2 text-sm font-bold"
              style={{
                borderColor: `${currentColors.accentColor}44`,
                color: currentColors.textColor,
              }}
            >
              Secondary
            </button>
          </div>
        </div>
      </div>

      {/* Save */}
      <button
        onClick={handleSave}
        className="btn-primary rounded-xl px-8 py-3 text-sm font-bold shadow-lg transition-all duration-200 hover:scale-[1.02]"
      >
        Save & Apply Theme
      </button>
    </div>
  );
}
