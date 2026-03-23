import { Code2, Layout, Database, Wrench, Brain, Users } from "lucide-react"

const skillCategories = [
  {
    title: "Languages",
    icon: Code2,
    skills: ["C++", "C", "Java", "JavaScript", "PHP"],
  },
  {
    title: "Development",
    icon: Layout,
    skills: ["HTML & CSS", "Tailwind CSS", "Node.js", "React"],
  },
  {
    title: "Tools/Platforms",
    icon: Wrench,
    skills: ["MySQL", "MongoDB", "Git"],
  },
  {
    title: "CS Fundamentals",
    icon: Brain,
    skills: ["DSA", "DBMS", "OOPS", "Operating System", "Computer Networks", "System Design"],
  },
  {
    title: "Soft Skills",
    icon: Users,
    skills: ["Problem-Solving Skills", "Team Player", "Quick Learner", "Adaptability"],
  },
]

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-24 px-6 bg-card"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <span className="text-primary font-mono text-sm">02.</span>
          <h2 className="text-3xl md:text-4xl font-bold">
            Skills
          </h2>
          <div className="flex-1 h-px bg-border" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon
            return (
              <div
                key={index}
                className="group gradient-border rounded-xl p-6 bg-card hover:bg-card/80 transition-all duration-300 hover:-translate-y-1 glass-shadow"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold text-foreground">
                    {category.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="text-xs px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground hover:bg-primary/20 hover:text-primary transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
