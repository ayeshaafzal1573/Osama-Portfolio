"use client"

import { useEffect, useRef, useState } from "react"
import {
  Megaphone,
  BarChart3,
  Palette,
  Users, Sparkles, Linkedin
} from "lucide-react"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { usePortfolioConfig } from "@/lib/useConfig"
import Image from "next/image"

function HeroSkeleton() {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden px-6 pt-24 pb-4">
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 py-2 lg:grid-cols-2">
        <div className="space-y-8">
          <div className="h-6 w-64 rounded-full bg-gray-300 dark:bg-gray-700 animate-pulse" />
          <div className="space-y-4">
            <div className="h-4 w-40 bg-gray-300 dark:bg-gray-700 rounded animate-pulse" />
            <div className="h-12 w-80 bg-gray-300 dark:bg-gray-700 rounded animate-pulse" />
            <div className="h-10 w-60 bg-gray-300 dark:bg-gray-700 rounded animate-pulse" />
            <div className="space-y-2 mt-4">
              <div className="h-4 w-full bg-gray-300 dark:bg-gray-700 rounded animate-pulse" />
              <div className="h-4 w-3/4 bg-gray-300 dark:bg-gray-700 rounded animate-pulse" />
            </div>
          </div>
          <div className="flex gap-4">
            <div className="h-10 w-24 rounded-xl bg-gray-300 dark:bg-gray-700 animate-pulse" />
            <div className="h-10 w-24 rounded-xl bg-gray-300 dark:bg-gray-700 animate-pulse" />
            <div className="h-10 w-24 rounded-xl bg-gray-300 dark:bg-gray-700 animate-pulse" />
          </div>
          <div className="flex gap-4">
            <div className="h-12 w-48 rounded-full bg-gray-300 dark:bg-gray-700 animate-pulse" />
            <div className="h-12 w-12 rounded-full bg-gray-300 dark:bg-gray-700 animate-pulse" />
          </div>
        </div>
        <div className="flex justify-center lg:justify-end">
          <div className="h-[28rem] w-72 rounded-[2rem] bg-gray-300 dark:bg-gray-700 animate-pulse" />
        </div>
      </div>
    </section>
  )
}

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const config = usePortfolioConfig()
  const hero = config?.hero

  const [typedText, setTypedText] = useState("")
  const [roleIndex, setRoleIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useScrollReveal()

  // Read from config, fallback to defaults
  const heroName = hero?.name || "Muhammad Osama"
  const heroTitle = hero?.title || "Hi, My Name Is"
  const heroRoles = hero?.roles || ["Social Media Manager"]
  const heroDescription = hero?.description || "Social Media Manager with 2+ years of experience in managing and optimizing social media accounts for businesses. Skilled in content creation, community management, and social media strategy."
  const heroCtaText = hero?.ctaText || "Let's Build Together"
  const heroProfileImage = hero?.profileImage || "/Osama.jpeg"

  // Typing effect
  useEffect(() => {
    if (!config) return

    let timer: NodeJS.Timeout
    const currentFullText = heroRoles[roleIndex] || ""

    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedText(currentFullText.substring(0, typedText.length - 1))
      }, 35)
    } else {
      timer = setTimeout(() => {
        setTypedText(currentFullText.substring(0, typedText.length + 1))
      }, 70)
    }

    if (!isDeleting && typedText === currentFullText) {
      timer = setTimeout(() => setIsDeleting(true), 2000)
    } else if (isDeleting && typedText === "") {
      setIsDeleting(false)
      setRoleIndex((prev) => (prev + 1) % heroRoles.length)
    }

    return () => clearTimeout(timer)
  }, [typedText, isDeleting, roleIndex, heroRoles, config])

  // Reset typing when roles change from config
  useEffect(() => {
    if (!config) return
    setTypedText("")
    setRoleIndex(0)
    setIsDeleting(false)
  }, [JSON.stringify(heroRoles), config])

  // Mouse parallax movement using requestAnimationFrame & Lerp for buttery smoothness
  useEffect(() => {
    let animationFrameId: number
    const targetCoords = { x: 0, y: 0 }
    const currentCoords = { x: 0, y: 0 }

    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 1024) return

      // Max offset range in pixels (-15px to 15px)
      const x = (e.clientX / window.innerWidth - 0.5) * 30
      const y = (e.clientY / window.innerHeight - 0.5) * 30
      targetCoords.x = x
      targetCoords.y = y
    }

    const updatePosition = () => {
      // Linear interpolation to smooth out the movement
      currentCoords.x += (targetCoords.x - currentCoords.x) * 0.08
      currentCoords.y += (targetCoords.y - currentCoords.y) * 0.08

      if (containerRef.current) {
        containerRef.current.style.transform = `translate3d(${currentCoords.x}px, ${currentCoords.y}px, 0)`
      }

      animationFrameId = requestAnimationFrame(updatePosition)
    }

    window.addEventListener("mousemove", handleMouseMove)
    updatePosition()

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  if (!config) return <HeroSkeleton />

  return (
    <section id="home" className="relative flex min-h-[80vh] items-center justify-center overflow-hidden px-6 pt-24 pb-4">
      {/* Styles injection for smooth floating code drifting */}
      <style>{`
        @keyframes float-drift {
          0% { transform: translateY(0px) translateX(0px) rotate(0deg); }
          50% { transform: translateY(-24px) translateX(12px) rotate(4deg); }
          100% { transform: translateY(0px) translateX(0px) rotate(0deg); }
        }
        .animate-float-drift {
          animation: float-drift infinite ease-in-out;
        }
      `}
      </style>

      {/* Dynamic background blurs */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[20%] left-[10%] h-[350px] w-[350px] rounded-full bg-gradient-to-tr from-[var(--accent-primary)] to-[var(--accent-secondary)] opacity-20 blur-[80px] pulse-glow-bg" />
        <div className="absolute bottom-[20%] right-[10%] h-[400px] w-[400px] rounded-full bg-gradient-to-br from-[var(--accent-secondary)] to-[var(--accent-primary)] opacity-25 blur-[100px] pulse-glow-bg" style={{ animationDelay: "3s" }} />
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />
      </div>

      {/* Floating Coding Elements in the Background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none font-mono text-[9px] sm:text-xs text-[color:var(--text-secondary)] opacity-[0.15]">
        <div className="absolute top-[12%] left-[8%] animate-float-drift select-none" style={{ animationDuration: '24s' }}>const [data, setData] = useState(null)</div>
        <div className="absolute top-[18%] right-[12%] animate-float-drift select-none" style={{ animationDuration: '28s', animationDelay: '2s' }}>async function getPayload()</div>
        <div className="absolute top-[55%] left-[4%] animate-float-drift select-none" style={{ animationDuration: '22s', animationDelay: '4s' }}>import &#123; NextRequest &#125; from &quot;next/server&quot;</div>
        <div className="absolute top-[72%] right-[15%] animate-float-drift select-none" style={{ animationDuration: '26s', animationDelay: '6s' }}>db.insert(users).values(&#123; name &#125;)</div>
        <div className="absolute top-[82%] left-[30%] animate-float-drift select-none" style={{ animationDuration: '30s', animationDelay: '8s' }}>return &lt;div className=&quot;flex&quot;&gt;</div>
        <div className="absolute top-[38%] left-[22%] animate-float-drift select-none" style={{ animationDuration: '25s', animationDelay: '1s' }}>await model.generate(prompt)</div>
        <div className="absolute top-[48%] right-[8%] animate-float-drift select-none" style={{ animationDuration: '27s', animationDelay: '3s' }}>npm install framer-motion</div>
        <div className="absolute top-[10%] left-[45%] animate-float-drift select-none" style={{ animationDuration: '29s', animationDelay: '5s' }}>git commit -m &quot;feat: ai-copilot&quot;</div>
      </div>

      <div className="floating-dot right-16 top-36 h-24 w-24 opacity-40" style={{ background: "var(--accent-primary)" }} />
      <div className="floating-dot bottom-32 left-10 h-20 w-20 opacity-30" style={{ background: "var(--accent-secondary)", animationDelay: "1.5s" }} />

      <div
        ref={containerRef}
        className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 py-2 lg:grid-cols-2"
      >
        {/* Text Area */}
        <div className="space-y-8 text-left reveal-left active">
          <div className="inline-flex items-center gap-2 rounded-full chip px-4 py-1.5 text-sm font-semibold tracking-wide backdrop-blur-md shadow-sm">
            <Sparkles className="h-4 w-4 text-[color:var(--accent-primary)] animate-pulse" />
            <span>Available for Freelance &amp; Full-time Roles</span>
          </div>

          <div className="space-y-4">
            {/* Mobile Profile Image */}
            <div className="flex lg:hidden justify-center mb-6 mt-2 relative">
              <div className="absolute -inset-2 rounded-full opacity-40 blur-xl" style={{ background: "var(--gradient-main)" }} />
              <div className="relative h-36 w-36 overflow-hidden rounded-full border-4 shadow-xl" style={{ borderColor: "var(--accent-primary)" }}>
                <Image
                  src={heroProfileImage}
                  fill
                  alt={heroName}
                  className="object-cover"
                />
              </div>
            </div>

            <p className="text-sm font-bold uppercase tracking-[0.25em]" style={{ color: "var(--accent-primary)" }}>
              {heroTitle}
            </p>
            <h1 className="font-sora text-5xl font-extrabold leading-[1.1] md:text-6xl lg:text-7xl tracking-tight text-[color:var(--text-primary)] bg-clip-text text-transparent bg-gradient-to-r from-[color:var(--hero-text-start)] via-[color:var(--hero-text-mid)] to-[color:var(--accent-primary)]">
              {heroName}
            </h1>

            {/* Dynamic Typing Title */}
            <div className="h-10 sm:h-12 flex items-center mt-4">
              <span className="text-xl font-bold md:text-3xl font-sora" style={{ color: "var(--accent-secondary)" }}>
                {typedText}
              </span>
              <span className="ml-1 w-[3px] h-7 bg-[color:var(--accent-secondary)] animate-pulse" />
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-[color:var(--text-secondary)] md:text-lg mt-2">
              {heroDescription.split("MERN Stack, Next.js, FastAPI").length > 1 ? (
                <>
                  {heroDescription.split("MERN Stack, Next.js, FastAPI")[0]}
                  <strong className="text-[color:var(--text-primary)]">MERN Stack, Next.js, FastAPI</strong>
                  {heroDescription.split("MERN Stack, Next.js, FastAPI")[1]?.split("React Native").length > 1 ? (
                    <>
                      {heroDescription.split("MERN Stack, Next.js, FastAPI")[1].split("React Native")[0]}
                      <strong className="text-[color:var(--text-primary)]">React Native</strong>
                      {heroDescription.split("MERN Stack, Next.js, FastAPI")[1].split("React Native")[1]}
                    </>
                  ) : (
                    heroDescription.split("MERN Stack, Next.js, FastAPI")[1]
                  )}
                </>
              ) : (
                heroDescription
              )}
            </p>
          </div>

          {/* Quick  Badges */}
          <div className="flex flex-wrap gap-4 py-2">
            <div className="flex items-center gap-2 rounded-xl glass-card px-4 py-2 text-xs font-semibold">
              <Megaphone className="h-4 w-4 text-[color:var(--accent-primary)]" />
              <span>Social Media Management</span>
            </div>

            <div className="flex items-center gap-2 rounded-xl glass-card px-4 py-2 text-xs font-semibold">
              <BarChart3 className="h-4 w-4 text-[color:var(--accent-secondary)]" />
              <span>Meta Ads Management</span>
            </div>

            <div className="flex items-center gap-2 rounded-xl glass-card px-4 py-2 text-xs font-semibold">
              <Palette className="h-4 w-4 text-[color:var(--accent-primary)]" />
              <span>Graphic Design</span>
            </div>

            <div className="flex items-center gap-2 rounded-xl glass-card px-4 py-2 text-xs font-semibold">
              <Users className="h-4 w-4 text-[color:var(--accent-secondary)]" />
              <span>Lead Generation</span>
            </div>
          </div>

          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center pt-2">
            <button
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-bold btn-primary transition-all duration-300 hover:scale-[1.05] hover:shadow-lg hover:shadow-[var(--ring-soft)] cursor-pointer"
            >
              {heroCtaText}
              <Sparkles className="h-4 w-4" />
            </button>

            <a
              href="https://www.linkedin.com/in/muhammad-osama-alam-807140141"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full p-4 text-[color:var(--text-primary)] hover:text-[#0077B5] bg-[color:var(--surface)] hover:bg-white border border-[color:var(--card-border)] transition-all duration-300 hover:scale-[1.05] hover:shadow-lg cursor-pointer"
              title="LinkedIn Profile"
            >
              <Linkedin className="h-6 w-6" />
            </a>
          </div>
        </div>

        {/* Beautiful Image Display */}
        <div className="flex justify-center lg:justify-end reveal-right active">
          <div className="relative group animate-float">
            {/* Ambient Backlight */}
            <div className="absolute -inset-4 rounded-[2.5rem] opacity-40 blur-3xl group-hover:opacity-60 transition-opacity duration-500" style={{ background: "var(--gradient-main)" }} />

            <div className="relative h-[28rem] w-72 overflow-hidden rounded-[2rem] p-2.5 glass-card shadow-2xl hover:scale-[1.03] transition-transform duration-300">
              <Image
                src={heroProfileImage}
                width={420}
                height={560}
                alt={`${heroName} - Full Stack & Mobile Software Engineer`}
                className="h-full w-full rounded-[1.6rem] object-cover filter brightness-[1.02]"
                priority // Tells Next.js and Google this is a critical above-the-fold asset
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
