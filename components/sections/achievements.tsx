import { Trophy, Code, Award, Medal, Star } from "lucide-react"

const achievements = [
  {
    icon: Code,
    title: "1000+ DSA Problems",
    description: "Solved across coding platforms",
  },
  {
    icon: Trophy,
    title: "60+ Contests",
    description: "Competitive programming contests participated",
  },
  {
    icon: Star,
    title: "LeetCode 1700+",
    description: "Top 10% globally",
  },
  {
    icon: Medal,
    title: "Global Rank 3433",
    description: "LeetCode Weekly Contest 474 among 30k+ participants",
  },
  {
    icon: Award,
    title: "Letter of Appreciation",
    description: "From DM Auraiya for academic performance",
  },
  {
    icon: Trophy,
    title: "District Rank Holder",
    description: "10th rank in High School, 7th rank in Intermediate",
  },
]

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <span className="text-primary font-mono text-sm">05.</span>
          <h2 className="text-3xl md:text-4xl font-bold">
            Achievements
          </h2>
          <div className="flex-1 h-px bg-border" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon
            return (
              <div
                key={index}
                className="group gradient-border rounded-xl p-6 bg-card hover:bg-card/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5 glass-shadow"
              >
                <div className="flex items-center gap-4 mb-3">
                  <div className="p-3 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors group-hover:glow">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold text-foreground">
                    {achievement.title}
                  </h3>
                </div>
                <p className="text-muted-foreground text-sm pl-16">
                  {achievement.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
