"use client";

import { useState, useEffect } from "react";
import { usePortfolioConfig } from "@/lib/useConfig";
import { saveConfig, type SocialLink } from "@/lib/config";
import { showToast } from "@/components/admin/Toast";
import { Mail, Plus, X, Globe } from "lucide-react";

const PLATFORM_OPTIONS = ["github", "linkedin", "behance", "dribbble", "twitter", "youtube", "instagram", "website"];

export default function ContactEditor() {
  const config = usePortfolioConfig();
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [heading, setHeading] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([]);

  useEffect(() => {
    if (config) {
      setEmail(config.contact?.email || "");
      setPhone(config.contact?.phone || "");
      setHeading(config.contact?.heading || "");
      setSubtitle(config.contact?.subtitle || "");
      setSocialLinks(config.socialLinks || []);
    }
  }, [config]);

  const addSocialLink = () => {
    setSocialLinks((prev) => [...prev, { platform: "github", url: "", label: "" }]);
  };

  const updateSocialLink = (index: number, field: keyof SocialLink, value: string) => {
    setSocialLinks((prev) =>
      prev.map((l, i) => (i === index ? { ...l, [field]: value } : l))
    );
  };

  const removeSocialLink = (index: number) => {
    setSocialLinks((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    if (!config) return;
    const newConfig = {
      ...config,
      contact: {
        ...config.contact,
        email,
        phone,
        heading,
        subtitle,
      },
      socialLinks,
    };
    saveConfig(newConfig);
    showToast("Contact section saved!", "success");
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="font-sora text-2xl font-bold text-[color:var(--text-primary)] flex items-center gap-2">
          <Mail className="h-6 w-6 text-[color:var(--accent-primary)]" />
          Contact Section
        </h2>
        <p className="mt-1 text-sm text-[color:var(--text-secondary)]">
          Edit contact details, social links, and section text.
        </p>
      </div>

      {/* Contact Info */}
      <div className="space-y-4">
        <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[color:var(--text-secondary)]">
          Contact Details
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-[color:var(--text-primary)]">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="input-shell w-full rounded-xl px-4 py-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-[color:var(--text-primary)]">
              Phone Number
            </label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+92 300 1234567"
              className="input-shell w-full rounded-xl px-4 py-3 text-sm"
            />
          </div>
        </div>
      </div>

      {/* Section Text */}
      <div className="space-y-4">
        <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[color:var(--text-secondary)]">
          Section Text
        </label>
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-[color:var(--text-primary)]">
            Heading
          </label>
          <input
            type="text"
            value={heading}
            onChange={(e) => setHeading(e.target.value)}
            placeholder="Let's Work Together"
            className="input-shell w-full rounded-xl px-4 py-3 text-sm"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-[color:var(--text-primary)]">
            Subtitle
          </label>
          <textarea
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            rows={2}
            placeholder="Ready to bring your ideas to life?..."
            className="input-shell w-full resize-none rounded-xl px-4 py-3 text-sm"
          />
        </div>
      </div>

      {/* Social Links */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <label className="block text-xs font-bold uppercase tracking-wider text-[color:var(--text-secondary)]">
            Social Links ({socialLinks.length})
          </label>
          <button onClick={addSocialLink} className="btn-secondary flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold">
            <Plus className="h-3.5 w-3.5" /> Add Link
          </button>
        </div>
        <div className="space-y-3">
          {socialLinks.map((link, i) => (
            <div key={i} className="flex flex-col gap-3 rounded-xl border border-[color:var(--card-border)] bg-[color:var(--surface-strong)] p-4 sm:flex-row sm:items-center">
              <select
                value={link.platform}
                onChange={(e) => updateSocialLink(i, "platform", e.target.value)}
                className="input-shell rounded-lg px-3 py-2 text-sm capitalize w-36 shrink-0"
              >
                {PLATFORM_OPTIONS.map((p) => (
                  <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>
                ))}
              </select>
              <input
                value={link.url}
                onChange={(e) => updateSocialLink(i, "url", e.target.value)}
                placeholder="https://..."
                className="input-shell flex-1 rounded-lg px-3 py-2 text-sm"
              />
              <input
                value={link.label}
                onChange={(e) => updateSocialLink(i, "label", e.target.value)}
                placeholder="Label"
                className="input-shell rounded-lg px-3 py-2 text-sm w-28 shrink-0"
              />
              <button
                onClick={() => removeSocialLink(i)}
                className="shrink-0 rounded-md p-1.5 text-red-400 transition-colors hover:bg-red-500/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Save */}
      <button
        onClick={handleSave}
        className="btn-primary rounded-xl px-8 py-3 text-sm font-bold shadow-lg transition-all duration-200 hover:scale-[1.02]"
      >
        Save Contact Section
      </button>
    </div>
  );
}
