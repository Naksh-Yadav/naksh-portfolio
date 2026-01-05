import type React from "react"
import { Code2, Rocket, Users, Zap } from "lucide-react"

export default function About() {
  return (
    <main className="min-h-screen pt-24 px-6 lg:px-8 pb-24">
      <div className="max-w-4xl mx-auto">
        <div className="space-y-8 animate-fade-up">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">About Me</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Full-stack developer crafting premium digital experiences
            </p>
          </div>

          <div className="prose prose-invert prose-lg max-w-none">
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                {`I'm Naksh Yadav, a full-stack developer specializing in building exceptional digital products that combine elegant design with robust engineering. My focus is on creating scalable, performant applications using modern web technologies.`}
              </p>
              <p>
                With expertise in React, Node.js, and MongoDB, I build full-stack solutions that solve real problems for
                startups and established businesses. I believe in writing clean, maintainable code and staying current
                with industry best practices.
              </p>
              <p>
                My approach combines technical excellence with user-centered design, ensuring that every project not
                only functions flawlessly but also delivers an outstanding user experience. I thrive in collaborative
                environments and enjoy turning complex challenges into elegant solutions.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 pt-8">
            <ValueCard
              icon={<Code2 className="h-6 w-6" />}
              title="Clean Code"
              description="Writing maintainable, scalable code following industry best practices and modern standards."
            />
            <ValueCard
              icon={<Zap className="h-6 w-6" />}
              title="Performance"
              description="Optimizing applications for speed, efficiency, and exceptional user experience."
            />
            <ValueCard
              icon={<Rocket className="h-6 w-6" />}
              title="Innovation"
              description="Leveraging cutting-edge technologies to build future-proof solutions."
            />
            <ValueCard
              icon={<Users className="h-6 w-6" />}
              title="Collaboration"
              description="Working closely with teams to deliver projects that exceed expectations."
            />
          </div>

          <div className="border-t border-border pt-8 mt-12">
            <h2 className="text-2xl font-bold mb-6">Experience Highlights</h2>
            <div className="space-y-6">
              <ExperienceItem
                title="Full-Stack Development"
                description="Built and deployed 20+ production applications serving thousands of users worldwide."
              />
              <ExperienceItem
                title="Technical Leadership"
                description="Led development teams in delivering complex projects on time and within budget."
              />
              <ExperienceItem
                title="Performance Optimization"
                description="Improved application performance by up to 60% through strategic optimization techniques."
              />
              <ExperienceItem
                title="Client Collaboration"
                description="Partnered with startups and enterprises to transform ideas into successful digital products."
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

function ValueCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-all duration-300">
      <div className="text-primary mb-3">{icon}</div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </div>
  )
}

function ExperienceItem({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex gap-3">
      <div className="flex-shrink-0 mt-1">
        <div className="h-2 w-2 rounded-full bg-primary" />
      </div>
      <div>
        <h3 className="font-semibold mb-1">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </div>
  )
}
