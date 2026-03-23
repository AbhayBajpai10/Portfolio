import { ExternalLink, Github, Folder } from "lucide-react"
import { Button } from "@/components/ui/button"

const projects = [
  {
    title: "SOKO – Multi-Vendor E-Commerce Platform",
    period: "Oct 2025 – Feb 2026",
    description: [
      "Built a full-stack multi-vendor e-commerce platform supporting Admin, Vendor, and Customer roles managing 50+ products.",
      "Developed a high-performance React + Vite frontend with 20+ reusable components, charts, dashboard analytics, and smooth animations using GSAP and Lenis.",
      "Implemented production-level security including JWT authentication, bcrypt password hashing, rate limiting, XSS protection, MongoDB sanitization, and Stripe payments.",
    ],
    tech: ["React", "Express.js", "MongoDB", "GSAP", "Lenis", "Stripe"],
    github: "https://github.com/jhaanurag/multivendor-ecom",
    demo: "https://sokoo.vercel.app/",
  },
  {
    title: "Bingo – Real-Time Multiplayer Game",
    period: "Dec 2025 – Jan 2026",
    description: [
      "Developed a scalable real-time multiplayer Bingo game supporting 50+ simultaneous players.",
      "Implemented event-driven communication using Socket.IO for real-time updates and low latency gameplay.",
      "Designed a responsive and engaging React interface focusing on component reusability and intuitive user experience.",
    ],
    tech: ["React", "Node.js", "Socket.IO"],
    github: "https://github.com/AbhayBajpai10/Bingo",
    demo: "https://abhay-bingo.vercel.app/",
  },
]

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="py-24 px-6 bg-card/30"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <span className="text-primary font-mono text-sm">04.</span>
          <h2 className="text-3xl md:text-4xl font-bold">
            Projects
          </h2>
          <div className="flex-1 h-px bg-border" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group gradient-border rounded-xl p-6 bg-card hover:bg-card/80 transition-all duration-300 hover:-translate-y-2 glass-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Folder className="w-6 h-6" />
                </div>
                <div className="flex gap-3">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-primary"
                    asChild
                  >
                    <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="View GitHub">
                      <Github className="w-5 h-5" />
                    </a>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-primary"
                    asChild
                  >
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label="View Demo">
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </Button>
                </div>
              </div>

              <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-muted-foreground font-mono mb-4">
                {project.period}
              </p>

              <ul className="space-y-2 mb-6">
                {project.description.map((desc, descIndex) => (
                  <li
                    key={descIndex}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <span className="text-primary mt-1 text-xs">▹</span>
                    <span>{desc}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
