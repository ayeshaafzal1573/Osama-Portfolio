"use client";

import { useState, useEffect } from "react";
import { usePortfolioConfig } from "@/lib/useConfig";
import { saveConfig, type TimelineItem, type SkillItem } from "@/lib/config";
import { showToast } from "@/components/admin/Toast";
import { User, Plus, X, GripVertical, ChevronDown, ChevronUp, Megaphone, BarChart3, PenTool, Palette, Users, Briefcase, MessageSquare, LineChart, Camera, Building2, UtensilsCrossed, Dumbbell } from "lucide-react";

const ICON_OPTIONS = [
  "Megaphone",
  "BarChart3",
  "PenTool",
  "Palette",
  "Users",
  "Briefcase",
  "MessageSquare",
  "LineChart",
  "Camera",
  "Building2",
  "UtensilsCrossed",
  "Dumbbell",
];

const ICON_MAP: Record<string, React.ComponentType<any>> = {
  Megaphone, BarChart3, PenTool, Palette, Users, Briefcase, MessageSquare, LineChart, Camera, Building2, UtensilsCrossed, Dumbbell
};

const emptyTimeline: TimelineItem = { year: "", title: "", description: "", skills: [] };
const emptySkill: SkillItem = { name: "", level: 75, icon: "Megaphone" };

export default function AboutEditor() {
  const config = usePortfolioConfig();
  const [description, setDescription] = useState("");
  const [timeline, setTimeline] = useState<TimelineItem[]>([]);
  const [skills, setSkills] = useState<SkillItem[]>([]);
  const [expandedTimeline, setExpandedTimeline] = useState<number | null>(null);

  useEffect(() => {
    if (config?.about) {
      setDescription(config.about.description || "");
      setTimeline(config.about.timeline || []);
      setSkills(
        (config.about.skills || []).map((s: any) => ({
          name: s.name || "",
          level: s.level || 75,
          icon: typeof s.icon === "string" ? s.icon : "Code",
        }))
      );
    }
  }, [config]);

  // Timeline handlers
  const addTimeline = () => {
    setTimeline((prev) => [...prev, { ...emptyTimeline }]);
    setExpandedTimeline(timeline.length);
  };

  const updateTimeline = (index: number, field: keyof TimelineItem, value: any) => {
    setTimeline((prev) => prev.map((t, i) => (i === index ? { ...t, [field]: value } : t)));
  };

  const removeTimeline = (index: number) => {
    setTimeline((prev) => prev.filter((_, i) => i !== index));
    setExpandedTimeline(null);
  };

  const addTimelineSkill = (index: number) => {
    const current = timeline[index];
    updateTimeline(index, "skills", [...(current.skills || []), ""]);
  };

  const updateTimelineSkill = (timelineIdx: number, skillIdx: number, value: string) => {
    const current = timeline[timelineIdx];
    const skills = [...(current.skills || [])];
    skills[skillIdx] = value;
    updateTimeline(timelineIdx, "skills", skills);
  };

  const removeTimelineSkill = (timelineIdx: number, skillIdx: number) => {
    const current = timeline[timelineIdx];
    updateTimeline(timelineIdx, "skills", (current.skills || []).filter((_, i) => i !== skillIdx));
  };

  // Skills handlers
  const addSkill = () => setSkills((prev) => [...prev, { ...emptySkill }]);

  const updateSkill = (index: number, field: keyof SkillItem, value: any) => {
    setSkills((prev) => prev.map((s, i) => (i === index ? { ...s, [field]: value } : s)));
  };

  const removeSkill = (index: number) => setSkills((prev) => prev.filter((_, i) => i !== index));

  const handleSave = () => {
    if (!config) return;
    const newConfig = {
      ...config,
      about: { description, timeline, skills },
    };
    saveConfig(newConfig);
    showToast("About section saved!", "success");
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="font-sora text-2xl font-bold text-[color:var(--text-primary)] flex items-center gap-2">
          <User className="h-6 w-6 text-[color:var(--accent-primary)]" />
          About Section
        </h2>
        <p className="mt-1 text-sm text-[color:var(--text-secondary)]">
          Edit your bio, professional journey, and core skills.
        </p>
      </div>

      {/* Description */}
      <div>
        <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[color:var(--text-secondary)]">
          Bio / Description
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
          placeholder="Write about yourself, your experience, and what you specialize in..."
          className="input-shell w-full resize-none rounded-xl px-4 py-3 text-sm"
        />
      </div>

      {/* Timeline */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <label className="block text-xs font-bold uppercase tracking-wider text-[color:var(--text-secondary)]">
            Professional Journey ({timeline.length} entries)
          </label>
          <button onClick={addTimeline} className="btn-secondary flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold">
            <Plus className="h-3.5 w-3.5" /> Add Entry
          </button>
        </div>
        <div className="space-y-3">
          {timeline.map((item, i) => (
            <div key={i} className="rounded-xl border border-[color:var(--card-border)] bg-[color:var(--surface-strong)] overflow-hidden">
              <button
                onClick={() => setExpandedTimeline(expandedTimeline === i ? null : i)}
                className="flex w-full items-center gap-3 p-4 text-left"
              >
                <GripVertical className="h-4 w-4 shrink-0 text-[color:var(--text-secondary)]" />
                <span className="flex-1 text-sm font-bold text-[color:var(--text-primary)]">
                  {item.year ? `${item.year} — ` : ""}{item.title || "Untitled Entry"}
                </span>
                <button
                  onClick={(e) => { e.stopPropagation(); removeTimeline(i); }}
                  className="shrink-0 rounded-md p-1 text-red-400 hover:bg-red-500/10"
                >
                  <X className="h-4 w-4" />
                </button>
                {expandedTimeline === i ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>

              {expandedTimeline === i && (
                <div className="border-t border-[color:var(--card-border)] p-4 space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[color:var(--text-secondary)]">Year</label>
                      <input
                        value={item.year}
                        onChange={(e) => updateTimeline(i, "year", e.target.value)}
                        placeholder="2024"
                        className="input-shell w-full rounded-lg px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[color:var(--text-secondary)]">Title</label>
                      <input
                        value={item.title}
                        onChange={(e) => updateTimeline(i, "title", e.target.value)}
                        placeholder="Software Engineer at..."
                        className="input-shell w-full rounded-lg px-3 py-2 text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[color:var(--text-secondary)]">Description</label>
                    <textarea
                      value={item.description}
                      onChange={(e) => updateTimeline(i, "description", e.target.value)}
                      rows={2}
                      placeholder="What did you accomplish?"
                      className="input-shell w-full resize-none rounded-lg px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[color:var(--text-secondary)]">
                      Skills / Tags
                    </label>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {(item.skills || []).map((skill, si) => (
                        <div key={si} className="flex items-center gap-1 rounded-full chip px-2.5 py-1">
                          <input
                            value={skill}
                            onChange={(e) => updateTimelineSkill(i, si, e.target.value)}
                            className="bg-transparent text-xs font-semibold outline-none w-20"
                            placeholder="Skill"
                          />
                          <button onClick={() => removeTimelineSkill(i, si)} className="text-red-400 hover:text-red-500">
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                    <button onClick={() => addTimelineSkill(i)} className="text-xs font-semibold text-[color:var(--accent-primary)] hover:underline">
                      + Add Skill Tag
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Core Skills */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <label className="block text-xs font-bold uppercase tracking-wider text-[color:var(--text-secondary)]">
            Core Skills ({skills.length})
          </label>
          <button onClick={addSkill} className="btn-secondary flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold">
            <Plus className="h-3.5 w-3.5" /> Add Skill
          </button>
        </div>
        <div className="space-y-3">
          {skills.map((skill, i) => (
            <div key={i} className="flex flex-col gap-3 rounded-xl border border-[color:var(--card-border)] bg-[color:var(--surface-strong)] p-4 sm:flex-row sm:items-center">
              <input
                value={skill.name}
                onChange={(e) => updateSkill(i, "name", e.target.value)}
                placeholder="Skill name"
                className="input-shell flex-1 rounded-lg px-3 py-2 text-sm"
              />
              <div className="flex items-center gap-2">
                <div className="flex shrink-0 items-center justify-center h-9 w-9 rounded-lg bg-[color:var(--accent-soft)]">
                  {(() => {
                    const SelectedIcon = ICON_MAP[skill.icon] || Megaphone;
                    return <SelectedIcon className="h-4 w-4 text-[color:var(--accent-primary)]" />;
                  })()}
                </div>
                <select
                  value={skill.icon}
                  onChange={(e) => updateSkill(i, "icon", e.target.value)}
                  className="input-shell rounded-lg px-2 py-2 text-sm w-36"
                >
                  {ICON_OPTIONS.map((icon) => (
                    <option key={icon} value={icon}>{icon}</option>
                  ))}
                </select>
              </div>
              <div className="flex items-center gap-2 w-40">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={skill.level}
                  onChange={(e) => updateSkill(i, "level", Number(e.target.value))}
                  className="flex-1 accent-[color:var(--accent-primary)]"
                />
                <span className="text-xs font-bold text-[color:var(--accent-primary)] w-8 text-right">{skill.level}%</span>
              </div>
              <button
                onClick={() => removeSkill(i)}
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
        Save About Section
      </button>
    </div>
  );
}
