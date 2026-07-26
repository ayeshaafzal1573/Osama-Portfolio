"use client"

import { usePortfolioConfig } from "@/lib/useConfig"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { Palette,   Megaphone,
  BarChart3,
  PenTool,
  Briefcase,
  MessageSquare,
  LineChart,
  Camera,
  Building2,
  UtensilsCrossed,
  Dumbbell, Users, User } from "lucide-react"

// Icon lookup map for serialization-safe icon references
const iconMap: Record<string, React.ComponentType<any>> = {
  Megaphone,
  BarChart3,
  PenTool,
  Palette,
  Users,
  Briefcase,
  MessageSquare,
  LineChart,
  Camera,
  Building2,
  UtensilsCrossed,
  Dumbbell,
  User
};

function AboutSkeleton() {
  return (
    <section className="section-shell relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <div className="h-6 w-32 rounded-full bg-gray-300 dark:bg-gray-700 animate-pulse mx-auto mb-4" />
          <div className="h-10 w-48 bg-gray-300 dark:bg-gray-700 rounded animate-pulse mx-auto" />
          <div className="mt-4 space-y-2 max-w-3xl mx-auto">
            <div className="h-4 w-full bg-gray-300 dark:bg-gray-700 rounded animate-pulse" />
            <div className="h-4 w-3/4 bg-gray-300 dark:bg-gray-700 rounded animate-pulse mx-auto" />
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-6">
            <div className="h-7 w-48 bg-gray-300 dark:bg-gray-700 rounded animate-pulse" />
            {[1, 2, 3].map((i) => (
              <div key={i} className="glass-card rounded-2xl p-6 space-y-3 animate-pulse">
                <div className="h-4 w-16 bg-gray-300 dark:bg-gray-700 rounded" />
                <div className="h-5 w-3/4 bg-gray-300 dark:bg-gray-700 rounded" />
                <div className="h-4 w-full bg-gray-300 dark:bg-gray-700 rounded" />
                <div className="flex gap-2">
                  <div className="h-5 w-16 bg-gray-300 dark:bg-gray-700 rounded-full" />
                  <div className="h-5 w-16 bg-gray-300 dark:bg-gray-700 rounded-full" />
                </div>
              </div>
            ))}
          </div>
          <div className="space-y-4">
            <div className="h-7 w-36 bg-gray-300 dark:bg-gray-700 rounded animate-pulse" />
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="glass-card rounded-2xl p-6 animate-pulse">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-gray-300 dark:bg-gray-700" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-3/4 bg-gray-300 dark:bg-gray-700 rounded" />
                    <div className="h-2 w-full bg-gray-300 dark:bg-gray-700 rounded-full" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function AboutSection() {
  useScrollReveal()
  const config = usePortfolioConfig()

  if (!config) return <AboutSkeleton />

  const aboutDescription = config?.about?.description ||
    "Full-Stack Developer & UI/UX Designer with 2+ years of experience building modern web and mobile applications. Specialized in scalable eCommerce platforms, admin dashboards, and intuitive user interfaces using MERN, Next.js, React Native, and FastAPI."
  const timeline = config?.about?.timeline ?? []
  const skills = config?.about?.skills ?? []

  return (
    <section id="about" className="section-shell relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 reveal">
          <div className="inline-flex items-center gap-2 rounded-full chip px-4 py-1.5 text-xs font-bold uppercase tracking-wider mb-4">
            <User className="w-4 h-4 text-[color:var(--accent-primary)]" />
            About Me
          </div>
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle text-xl max-w-3xl mx-auto">
            {aboutDescription}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="reveal-left">
            <h3 className="text-2xl font-sora font-extrabold mb-8 flex items-center gap-2">
              <span className="w-2.5 h-6 rounded-full bg-[color:var(--accent-primary)]" />
              Professional Journey
            </h3>
            <div className="space-y-8">
              {timeline.map((item: any, index: number) => (
                <div key={item.year || index} className="relative">
                  <div className="flex items-start gap-6">
                    <div className="flex flex-col items-center">
                      <div className="w-4 h-4 rounded-full border-2 border-[color:var(--accent-primary)] bg-[color:var(--bg-primary)] z-10 shrink-0" />
                      {index < timeline.length - 1 && (
                        <div className="w-0.5 h-24 mt-2 bg-gradient-to-b from-[color:var(--accent-primary)] to-transparent opacity-30" />
                      )}
                    </div>

                    <div className="glass-card rounded-2xl p-6 flex-1 hover:scale-[1.02] hover:shadow-lg transition-all duration-300 relative overflow-hidden group">
                      <div className="absolute top-0 left-0 w-1 h-full bg-[color:var(--accent-primary)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-sm font-extrabold tracking-wider" style={{ color: "var(--accent-primary)" }}>
                          {item.year}
                        </span>
                      </div>
                      <h4 className="text-lg font-sora font-extrabold mb-2">{item.title}</h4>
                      <p className="mb-4 text-sm leading-relaxed text-[color:var(--text-secondary)]">{item.description}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {(item.skills || []).map((skill: string) => (
                          <span
                            key={skill}
                            className="chip px-3 py-1 text-[10px] font-semibold rounded-full"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal-right">
            <h3 className="text-2xl font-sora font-extrabold mb-8 flex items-center gap-2">
              <span className="w-2.5 h-6 rounded-full bg-[color:var(--accent-secondary)]" />
              Core Skills
            </h3>
            <div className="space-y-6">
 {skills.map((skill: any) => {
                // Resolve icon from string name or fallback to Code
                const IconComponent = iconMap[skill.icon] || Megaphone;
                return (
                  <div
                    key={skill.name}
                    className="glass-card rounded-2xl p-6 hover:scale-[1.02] hover:shadow-lg transition-all duration-300 group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="chip p-3.5 rounded-xl transition-colors duration-300 group-hover:bg-[color:var(--accent-soft)]">
                        <IconComponent className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" style={{ color: "var(--accent-primary)" }} />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                          <h4 className="font-sora font-bold text-sm md:text-base">{skill.name}</h4>
                          <span className="text-xs font-extrabold" style={{ color: "var(--accent-primary)" }}>{skill.level}%</span>
                        </div>
                        <div className="w-full rounded-full h-2 bg-slate-300/40 dark:bg-slate-700/50 overflow-hidden">
                          <div
                            className="h-2 rounded-full transition-all duration-1000 ease-out"
                            style={{ width: `${skill.level}%`, background: "var(--gradient-main)" }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}             
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
