import { Award, Calendar } from "lucide-react"

const certificates = [
  {
    title: "Cloud Computing",
    issuer: "NPTEL Online Certification (IIT Kharagpur)",
    date: "Nov' 25",
  },
  {
    title: "Developing Front-End Apps with React",
    issuer: "Coursera (IBM)",
    date: "Oct' 25",
  },
  {
    title: "Complete Interview Preparation - Self-Paced (C++)",
    issuer: "GeeksforGeeks (GFG)",
    date: "Oct' 24",
  },
]

export function CertificatesSection() {
  return (
    <section
      id="certificates"
      className="py-24 px-6 bg-card"
    >
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <span className="text-primary font-mono text-sm">06.</span>
          <h2 className="text-3xl md:text-4xl font-bold">
            Certificates
          </h2>
          <div className="flex-1 h-px bg-border" />
        </div>

        <div className="space-y-4">
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="group flex items-center gap-6 gradient-border rounded-xl p-6 bg-card hover:bg-card/80 transition-all duration-300 glass-shadow"
            >
              <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <Award className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {cert.title}
                </h3>
                <p className="text-muted-foreground text-sm">{cert.issuer}</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="w-4 h-4" />
                <span className="font-mono">{cert.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
