import type React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Code2, Database, Layout, Server } from "lucide-react"

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
        <div className="relative max-w-4xl mx-auto text-center space-y-8 animate-fade-up">
          <div className="inline-block">
            <span className="text-sm font-mono text-primary tracking-wider">FULL-STACK DEVELOPER</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-balance">Naksh Yadav</h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed">
            Building exceptional digital experiences with modern web technologies
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button asChild size="lg" className="group">
              <Link href="/projects">
                View Projects
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-24 px-6 lg:px-8 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Tech Stack</h2>
            <p className="text-muted-foreground text-lg">Specialized in modern, scalable technologies</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <SkillCard
              icon={<Layout className="h-8 w-8" />}
              title="Frontend"
              skills={["React", "Next.js", "Tailwind CSS", "TypeScript"]}
            />
            <SkillCard
              icon={<Server className="h-8 w-8" />}
              title="Backend"
              skills={["Node.js", "Express", "REST APIs", "GraphQL"]}
            />
            <SkillCard
              icon={<Database className="h-8 w-8" />}
              title="Database"
              skills={["MongoDB", "PostgreSQL", "Redis", "Prisma"]}
            />
            <SkillCard icon={<Code2 className="h-8 w-8" />} title="Tools" skills={["Git", "Docker", "AWS", "Vercel"]} />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 lg:px-8 border-t border-border">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-balance">
            Ready to build something amazing?
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground text-balance leading-relaxed">
            {`Let's collaborate on your next project and create exceptional digital solutions that drive results.`}
          </p>
          <div className="pt-4">
            <Button asChild size="lg" className="group">
              <Link href="/contact">
                {`Let's Talk`}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}

function SkillCard({ icon, title, skills }: { icon: React.ReactNode; title: string; skills: string[] }) {
  return (
    <div className="group relative bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
      <div className="text-primary mb-4 transition-transform group-hover:scale-110">{icon}</div>
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <ul className="space-y-2">
        {skills.map((skill) => (
          <li key={skill} className="text-sm text-muted-foreground flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-primary/50" />
            {skill}
          </li>
        ))}
      </ul>
    </div>
  )
}
