"use client"

import { useState } from "react"
import { ExternalLink, Github, Play } from "lucide-react"
import { usePortfolioConfig } from "@/lib/useConfig"
import { type Project } from "@/lib/config"
import { ProjectGalleryModal } from "@/components/project-gallery-modal"

function getProjectImage(project: Project) {
  return project.thumbnail || (project as Project & { image_url?: string }).image_url || "/Osama.jpeg"
}

function getProjectTech(project: Project) {
  return project.technologies || (project as Project & { tech_stack?: string[] }).tech_stack || []
}

function getLiveUrl(project: Project) {
  return project.liveUrl || (project as Project & { demo_url?: string }).demo_url || ""
}

function getGithubUrl(project: Project) {
  return project.githubUrl || (project as Project & { github_url?: string }).github_url || ""
}

export function ProjectsSection() {
  const config = usePortfolioConfig()
  const projects = config?.projects ?? []
  const loading = !config
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  if (loading) {
    return (
      <section id="projects" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-sora font-bold mb-6">Featured Projects</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="glass-card rounded-2xl overflow-hidden animate-pulse">
                <div className="h-48 bg-gray-300 dark:bg-gray-700" />
                <div className="p-6 space-y-4">
                  <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded" />
                  <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded" />
                  <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-3/4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-sora font-bold mb-6">Featured Projects</h2>
          <p className="text-xl text-opacity-80 max-w-3xl mx-auto">
            Premium digital experiences for luxury perfume brands, boutique hotels, and high-end clients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const techStack = getProjectTech(project)

            return (
              <div
                key={project.id}
                className="group glass-card rounded-2xl overflow-hidden hover:scale-105 hover:rotate-1 transition-all duration-500 cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={getProjectImage(project)}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-sora font-bold mb-3">{project.title}</h3>
                  <p className="text-opacity-80 mb-4 line-clamp-3">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-sm rounded-full pastel:bg-purple-100 pastel:text-purple-700 dark:bg-blue-900 dark:text-blue-300 girly-blue:bg-blue-100 girly-blue:text-blue-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.videoUrl && (
                    <div className="mt-4 pt-4 border-t border-[color:var(--card-border)]">
                      <a
                        href={project.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all duration-300 hover:scale-[1.02]"
                      >
                        <Play className="h-4 w-4" />
                        Watch Video
                      </a>
                    </div>
                  )}

                </div>
              </div>
            )
          })}
        </div>
      </div>

      <ProjectGalleryModal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        project={selectedProject}
      />
    </section>
  )
}
