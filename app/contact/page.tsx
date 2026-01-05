import type React from "react"
import { Button } from "@/components/ui/button"
import { Mail, MessageSquare } from "lucide-react"
import Link from "next/link"

export default function Contact() {
  return (
    <main className="min-h-screen pt-24 px-6 lg:px-8 pb-24">
      <div className="max-w-4xl mx-auto">
        <div className="space-y-12 animate-fade-up">
          <div className="space-y-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-balance">{`Let's Work Together`}</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-balance">
              Have a project in mind? Whether you need a full-stack application or technical consultation, {`I'd`} love
              to hear from you.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 pt-8">
            <ContactCard
              icon={<Mail className="h-8 w-8" />}
              title="Email"
              description="Drop me an email and I'll get back to you within 24 hours."
              action="Send Email"
              href="mailto:nakshyadav210411@gmail.com"
            />
            <ContactCard
              icon={<MessageSquare className="h-8 w-8" />}
              title="WhatsApp"
              description="Prefer instant messaging? Reach out on WhatsApp for quick responses."
              action="Message on WhatsApp"
              href="https://wa.me/9897582566?text=Hey%20Naksh,%20I%20saw%20your%20work%20and%20I%20have%20a%20project%20in%20mind.%20Let%E2%80%99s%20connect."
            />
          </div>

          <div className="border-t border-border pt-12 mt-12">
            <div className="bg-card border border-border rounded-lg p-8 md:p-12 text-center space-y-6">
              <h2 className="text-2xl md:text-3xl font-bold">Available for New Projects</h2>
              <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
                {`I'm currently accepting new projects and would love to help bring your ideas to life. Let's create something exceptional together.`}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button asChild size="lg">
                  <Link href="mailto:nakshyadav210411@gmail.com">Get Started</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/projects">View My Work</Link>
                </Button>
              </div>
            </div>
          </div>

          <div className="text-center pt-8">
            <p className="text-sm text-muted-foreground">
              Response time: Within 24 hours • Available: Monday - Saturday, 9AM - 7PM IST
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}

function ContactCard({
  icon,
  title,
  description,
  action,
  href,
}: {
  icon: React.ReactNode
  title: string
  description: string
  action: string
  href: string
}) {
  return (
    <div className="group bg-card border border-border rounded-lg p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
      <div className="text-primary mb-4 transition-transform group-hover:scale-110">{icon}</div>
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="text-muted-foreground mb-6 leading-relaxed">{description}</p>
      <Button asChild variant="outline" className="w-full bg-transparent">
        <Link href={href}>{action}</Link>
      </Button>
    </div>
  )
}
