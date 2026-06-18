"use client";

import { useState, useEffect } from "react";
import { usePortfolioConfig } from "@/lib/useConfig";
import { saveConfig, type HeroConfig } from "@/lib/config";
import { showToast } from "@/components/admin/Toast";
import { ImageIcon, Plus, X, Eye } from "lucide-react";

const defaultHero: HeroConfig = {
  name: "",
  title: "Hi, My Name Is",
  subtitle: "",
  roles: [],
  description: "",
  ctaText: "Let's Build Together",
  profileImage: "",
  backgroundImage: "",
};

export default function HeroEditor() {
  const config = usePortfolioConfig();
  const [hero, setHero] = useState<HeroConfig>({ ...defaultHero });
  const [newRole, setNewRole] = useState("");
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    if (config?.hero) {
      setHero({
        ...defaultHero,
        ...config.hero,
        roles: config.hero.roles || [],
      });
    }
  }, [config]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setHero((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (field: "profileImage" | "backgroundImage") => (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setHero((prev) => ({ ...prev, [field]: result }));
    };
    reader.readAsDataURL(file);
  };

  const addRole = () => {
    const trimmed = newRole.trim();
    if (!trimmed) return;
    setHero((prev) => ({ ...prev, roles: [...(prev.roles || []), trimmed] }));
    setNewRole("");
  };

  const removeRole = (index: number) => {
    setHero((prev) => ({
      ...prev,
      roles: (prev.roles || []).filter((_, i) => i !== index),
    }));
  };

  const handleSave = () => {
    if (!config) return;
    if (!hero.name?.trim()) {
      showToast("Name is required", "error");
      return;
    }
    const newConfig = { ...config, hero };
    saveConfig(newConfig);
    showToast("Hero section saved and updated!", "success");
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-sora text-2xl font-bold text-[color:var(--text-primary)] flex items-center gap-2">
            <ImageIcon className="h-6 w-6 text-[color:var(--accent-primary)]" />
            Hero Section
          </h2>
          <p className="mt-1 text-sm text-[color:var(--text-secondary)]">
            Edit the headline, roles, description, and images shown on the landing page.
          </p>
        </div>
        <button
          onClick={() => setShowPreview(!showPreview)}
          className="btn-secondary flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold"
        >
          <Eye className="h-4 w-4" />
          {showPreview ? "Hide" : "Show"} Preview
        </button>
      </div>

      {/* Identity */}
      <div className="space-y-4">
        <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[color:var(--text-secondary)]">
          Identity
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-[color:var(--text-primary)]">
              Full Name <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={hero.name}
              onChange={handleChange}
              placeholder="Muhammad Osama"
              className="input-shell w-full rounded-xl px-4 py-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-[color:var(--text-primary)]">
              Intro Label
            </label>
            <input
              type="text"
              name="title"
              value={hero.title}
              onChange={handleChange}
              placeholder="Hi, My Name Is"
              className="input-shell w-full rounded-xl px-4 py-3 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-[color:var(--text-primary)]">
            Subtitle / Tagline
          </label>
          <input
            type="text"
            name="subtitle"
            value={hero.subtitle}
            onChange={handleChange}
            placeholder="Premium Web & Mobile Solutions for Luxury Brands"
            className="input-shell w-full rounded-xl px-4 py-3 text-sm"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-[color:var(--text-primary)]">
            Description
          </label>
          <textarea
            name="description"
            value={hero.description}
            onChange={handleChange}
            rows={3}
            placeholder="A brief paragraph about your expertise..."
            className="input-shell w-full resize-none rounded-xl px-4 py-3 text-sm"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-[color:var(--text-primary)]">
            CTA Button Text
          </label>
          <input
            type="text"
            name="ctaText"
            value={hero.ctaText}
            onChange={handleChange}
            placeholder="Let's Build Together"
            className="input-shell w-full rounded-xl px-4 py-3 text-sm"
          />
        </div>
      </div>

      {/* Typing Roles */}
      <div>
        <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[color:var(--text-secondary)]">
          Typing Animation Roles
        </label>
        <p className="mb-3 text-[11px] text-[color:var(--text-secondary)]">
          These cycle in the hero with a typewriter effect.
        </p>
        <div className="space-y-2">
          {(hero.roles || []).map((role, i) => (
            <div
              key={i}
              className="flex items-center gap-2 rounded-lg border border-[color:var(--card-border)] bg-[color:var(--surface-strong)] px-3 py-2"
            >
              <span className="flex-1 text-sm text-[color:var(--text-primary)]">{role}</span>
              <button
                onClick={() => removeRole(i)}
                className="shrink-0 rounded-md p-1 text-red-400 transition-colors hover:bg-red-500/10 hover:text-red-500"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
        <div className="mt-2 flex gap-2">
          <input
            type="text"
            value={newRole}
            onChange={(e) => setNewRole(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addRole())}
            placeholder="e.g. MERN Stack Specialist"
            className="input-shell flex-1 rounded-lg px-3 py-2 text-sm"
          />
          <button
            onClick={addRole}
            className="btn-secondary flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold"
          >
            <Plus className="h-4 w-4" /> Add
          </button>
        </div>
      </div>

      {/* Images */}
      <div className="space-y-4">
        <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[color:var(--text-secondary)]">
          Images
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-[color:var(--text-primary)]">
              Profile Photo
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload("profileImage")}
              className="block w-full text-sm text-[color:var(--text-secondary)] file:mr-3 file:rounded-lg file:border-0 file:bg-[color:var(--accent-soft)] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-[color:var(--text-primary)] hover:file:bg-[color:var(--accent-primary)] hover:file:text-white file:transition-colors file:cursor-pointer"
            />
            {hero.profileImage && (
              <img
                src={hero.profileImage}
                alt="Profile preview"
                className="mt-3 h-32 w-24 rounded-xl border border-[color:var(--card-border)] object-cover shadow-sm"
              />
            )}
          </div>
       
        </div>
      </div>

      {/* Live Preview */}
      {showPreview && (
        <div>
          <label className="mb-3 block text-xs font-bold uppercase tracking-wider text-[color:var(--text-secondary)]">
            Preview
          </label>
          <div className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--surface-strong)] p-6 overflow-hidden">
            <div className="flex items-start gap-6">
              {hero.profileImage && (
                <img
                  src={hero.profileImage}
                  alt="Preview"
                  className="h-24 w-20 shrink-0 rounded-xl object-cover shadow-md"
                />
              )}
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-widest text-[color:var(--accent-primary)]">
                  {hero.title || "Hi, My Name Is"}
                </p>
                <h3 className="font-sora text-2xl font-extrabold text-[color:var(--text-primary)]">
                  {hero.name || "Your Name"}
                </h3>
                <p className="text-sm font-bold text-[color:var(--accent-secondary)]">
                  {(hero.roles || [])[0] || "Your Role"}
                </p>
                <p className="text-xs text-[color:var(--text-secondary)] line-clamp-2">
                  {hero.description || "Your description will appear here..."}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Save */}
      <button
        onClick={handleSave}
        className="btn-primary rounded-xl px-8 py-3 text-sm font-bold shadow-lg transition-all duration-200 hover:scale-[1.02]"
      >
        Save Hero Section
      </button>
    </div>
  );
}
