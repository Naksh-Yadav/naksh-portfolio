import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowUpRight, Github } from "lucide-react"
import Image from "next/image"

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "Full-stack e-commerce solution with real-time inventory management, payment integration, and admin dashboard. Built with React, Node.js, Express, and MongoDB.",
    tags: ["React", "Node.js", "MongoDB", "Stripe", "Tailwind CSS"],
    image: "/modern-dark-ecommerce-dashboard.jpg",
    link: "#",
    github: "#",
  },
  {
    title: "Task Management SaaS",
    description:
      "Collaborative project management tool with real-time updates, team collaboration features, and advanced analytics. Features drag-and-drop interface and webhook integrations.",
    tags: ["Next.js", "Express", "PostgreSQL", "Socket.io", "TypeScript"],
    image: "/dark-task-management-kanban-board.jpg",
    link: "#",
    github: "#",
  },
  {
    title: "AI Content Generator",
    description:
      "AI-powered content creation platform with natural language processing, template management, and export capabilities. Integrated with OpenAI API for intelligent content generation.",
    tags: ["React", "Node.js", "OpenAI", "MongoDB", "Redis"],
    image: "/dark-ai-content-generator-interface.jpg",
    link: "#",
    github: "#",
  },
]

export default function Projects() {
  return (
    <main className="min-h-screen pt-24 px-6 lg:px-8 pb-24">
      <div className="max-w-7xl mx-auto">
        <div className="space-y-4 mb-16 animate-fade-up">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Selected Projects</h1>
          <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
            A showcase of full-stack applications built with modern technologies and best practices.
          </p>
        </div>

        <div className="space-y-24">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="group grid md:grid-cols-2 gap-8 items-center animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div
                className={`relative aspect-[3/2] rounded-lg overflow-hidden border border-border ${index % 2 === 1 ? "md:order-2" : ""}`}
              >
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-mono bg-secondary text-secondary-foreground rounded-md border border-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}
