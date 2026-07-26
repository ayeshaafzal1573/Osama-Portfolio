"use client"

import type React from "react"
import { useState } from "react"
import { Send, Github, Linkedin, Dribbble, CheckCircle, AlertCircle, Mail } from "lucide-react"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { saveContactSubmission } from "@/lib/config"
import { usePortfolioConfig } from "@/lib/useConfig"

interface ContactSubmission {
  name: string
  email: string
  subject: string
  message: string
}

function ContactSkeleton() {
  return (
    <section className="section-shell relative overflow-hidden pb-0">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <div className="h-6 w-28 rounded-full bg-gray-300 dark:bg-gray-700 animate-pulse mx-auto mb-4" />
          <div className="h-10 w-56 bg-gray-300 dark:bg-gray-700 rounded animate-pulse mx-auto mb-3" />
          <div className="h-5 w-96 bg-gray-300 dark:bg-gray-700 rounded animate-pulse mx-auto" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <div className="glass-card rounded-2xl p-6 md:p-8 space-y-6 animate-pulse">
              <div className="h-6 w-32 bg-gray-300 dark:bg-gray-700 rounded" />
              <div className="h-4 w-full bg-gray-300 dark:bg-gray-700 rounded" />
              <div className="h-4 w-3/4 bg-gray-300 dark:bg-gray-700 rounded" />
              <div className="h-10 w-48 bg-gray-300 dark:bg-gray-700 rounded-xl" />
            </div>
          </div>
          <div className="lg:col-span-8">
            <div className="glass-card rounded-2xl p-6 md:p-8 space-y-6 animate-pulse">
              <div className="grid grid-cols-2 gap-6">
                <div className="h-14 bg-gray-300 dark:bg-gray-700 rounded-2xl" />
                <div className="h-14 bg-gray-300 dark:bg-gray-700 rounded-2xl" />
              </div>
              <div className="h-14 bg-gray-300 dark:bg-gray-700 rounded-2xl" />
              <div className="h-32 bg-gray-300 dark:bg-gray-700 rounded-2xl" />
              <div className="h-14 bg-gray-300 dark:bg-gray-700 rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function ContactSection() {
  const config = usePortfolioConfig()

  const [formData, setFormData] = useState<ContactSubmission>({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useScrollReveal()

  if (!config) return <ContactSkeleton />

  const contactEmail = config?.contact?.email || "Osamaafzal1573@gmail.com"
  const contactHeading = config?.contact?.heading || "Let's Work Together"
  const contactSubtitle =
    config?.contact?.subtitle ||
    "Ready to bring your ideas to life? Let's discuss your project and create something outstanding together."
  const socialLinks = config?.socialLinks ?? [
    { platform: "github", url: "https://github.com/Osamaafzal1573/", label: "GitHub" },
    { platform: "linkedin", url: "https://www.linkedin.com/in/Osamaafzalqadir/", label: "LinkedIn" },
    { platform: "behance", url: "https://www.behance.net/Osamaafzal14", label: "Behance" },
  ]

  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || ""
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || ""
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || ""

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    try {
      await new Promise((resolve) => setTimeout(resolve, 1400))

      if (serviceId && templateId && publicKey) {
        try {
          await fetch("https://api.emailjs.com/api/v1.0/email/send", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              service_id: serviceId,
              template_id: templateId,
              user_id: publicKey,
              template_params: {
                from_name: formData.name,
                from_email: formData.email,
                subject: formData.subject,
                message: formData.message,
                to_email: contactEmail,
              },
            }),
          })
        } catch {
          // Keep the experience seamless if the external service is unavailable.
        }
      }

      await saveContactSubmission(formData)
      setIsSubmitted(true)
      setFormData({ name: "", email: "", subject: "", message: "" })
      setTimeout(() => setIsSubmitted(false), 6000)
    } catch {
      setError("Something went wrong. Please try again or email me directly.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const socialIconMap: Record<string, React.ComponentType<any>> = {
    github: Github,
    linkedin: Linkedin,
    behance: Dribbble,
    dribbble: Dribbble,
  }

  return (
    <section id="contact" className="section-shell relative overflow-hidden pb-0">
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[color-mix(in_srgb,var(--accent-primary)_10%,transparent)] blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10 reveal">
          <div className="inline-flex items-center gap-2 rounded-full chip px-4 py-1.5 text-xs font-bold uppercase tracking-wider mb-4">
            <Mail className="w-4 h-4 text-[color:var(--accent-primary)]" />
            Get In Touch
          </div>
          <h2 className="section-title">{contactHeading}</h2>
          <p className="section-subtitle text-xl max-w-2xl mx-auto">
            {contactSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-6 reveal-left">
            <div className="glass-card rounded-2xl p-6 md:p-8 space-y-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-[color:var(--accent-primary)]" />
              <h3 className="font-sora text-xl font-bold">Contact Info</h3>
              <p className="text-sm text-[color:var(--text-secondary)] leading-relaxed">
                Fill out the form and I will get back to you within 24 hours to schedule a consultation call.
              </p>

              <div className="space-y-4">
                <a
                  href={`mailto:${contactEmail}`}
                  className="flex items-center gap-3 text-sm font-semibold hover:text-[color:var(--accent-primary)] transition-colors duration-300"
                >
                  <div className="p-2.5 rounded-xl chip">
                    <Mail className="w-4 h-4 text-[color:var(--accent-primary)]" />
                  </div>
                  <span>{contactEmail}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 reveal-right">
            <div className="glass-card rounded-2xl p-6 md:p-8">
              {isSubmitted && (
                <div className="mb-6 flex items-start gap-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-4 text-emerald-800 dark:text-emerald-300">
                  <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-sm">Message Sent Successfully!</p>
                    <p className="text-xs text-[color:var(--text-secondary)] mt-1">
                      Thank you for reaching out. I&apos;ll review your message and get back to you shortly.
                    </p>
                  </div>
                </div>
              )}

              {error && (
                <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-3 text-red-800 dark:text-red-300">
                  <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
                  <span className="text-sm font-semibold">{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative">
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="peer w-full rounded-2xl px-6 py-4 outline-none transition-all duration-300 input-shell"
                      placeholder=" "
                    />
                    <label className="pointer-events-none absolute left-6 top-4 text-sm text-[color:var(--text-secondary)] transition-all duration-300 peer-focus:-translate-y-7 peer-focus:scale-90 peer-[:not(:placeholder-shown)]:-translate-y-7 peer-[:not(:placeholder-shown)]:scale-90">
                      Your Name
                    </label>
                  </div>

                  <div className="relative">
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="peer w-full rounded-2xl px-6 py-4 outline-none transition-all duration-300 input-shell"
                      placeholder=" "
                    />
                    <label className="pointer-events-none absolute left-6 top-4 text-sm text-[color:var(--text-secondary)] transition-all duration-300 peer-focus:-translate-y-7 peer-focus:scale-90 peer-[:not(:placeholder-shown)]:-translate-y-7 peer-[:not(:placeholder-shown)]:scale-90">
                      Email Address
                    </label>
                  </div>
                </div>

                <div className="relative">
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="peer w-full rounded-2xl px-6 py-4 outline-none transition-all duration-300 input-shell"
                    placeholder=" "
                  />
                  <label className="pointer-events-none absolute left-6 top-4 text-sm text-[color:var(--text-secondary)] transition-all duration-300 peer-focus:-translate-y-7 peer-focus:scale-90 peer-[:not(:placeholder-shown)]:-translate-y-7 peer-[:not(:placeholder-shown)]:scale-90">
                    Subject
                  </label>
                </div>

                <div className="relative">
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="peer w-full resize-none rounded-2xl px-6 py-4 outline-none transition-all duration-300 input-shell"
                    placeholder=" "
                  />
                  <label className="pointer-events-none absolute left-6 top-4 text-sm text-[color:var(--text-secondary)] transition-all duration-300 peer-focus:-translate-y-7 peer-focus:scale-90 peer-[:not(:placeholder-shown)]:-translate-y-7 peer-[:not(:placeholder-shown)]:scale-90">
                    Your Message
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary flex w-full items-center justify-center gap-3 rounded-full px-8 py-4 font-sora font-extrabold transition-all duration-300 hover:scale-[1.01] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-8 border-t border-[color:var(--card-border)] pt-8">
                <div className="flex justify-center gap-4">
                  {socialLinks.map((link: any) => {
                    const Icon = socialIconMap[link.platform?.toLowerCase()] || Github
                    return (
                      <a
                        key={link.platform}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group rounded-full p-3 btn-secondary transition-all duration-300 hover:scale-110"
                        aria-label={link.label || link.platform}
                      >
                        <Icon className="h-5 w-5 transition-colors group-hover:text-[color:var(--accent-primary)]" />
                      </a>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
