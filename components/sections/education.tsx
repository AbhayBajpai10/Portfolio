"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { GraduationCap, MapPin, Calendar } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const education = [
  {
    degree: "Bachelor of Technology",
    field: "Computer Science and Engineering",
    institution: "Lovely Professional University",
    location: "Punjab, India",
    period: "Since July 2023",
    grade: "CGPA: 8.34",
  },
  {
    degree: "Intermediate",
    field: "Science",
    institution: "Shri Gopal Inter College",
    location: "Auraiya, Uttar Pradesh",
    period: "April 2021 – April 2022",
    grade: "Percentage: 86%",
  },
  {
    degree: "Matriculation",
    field: "",
    institution: "Shri Gopal Inter College",
    location: "Auraiya, Uttar Pradesh",
    period: "April 2019 – April 2020",
    grade: "Percentage: 89%",
  },
]

export function EducationSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const timelineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
      })

      gsap.from(timelineRef.current?.children || [], {
        scrollTrigger: {
          trigger: timelineRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        y: 50,
        opacity: 0,
        duration: 0.6,
        stagger: 0.2,
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="education"
      className="py-24 px-6 bg-card"
    >
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <span className="text-primary font-mono text-sm">07.</span>
          <h2 ref={titleRef} className="text-3xl md:text-4xl font-bold">
            Education
          </h2>
          <div className="flex-1 h-px bg-border" />
        </div>

        <div ref={timelineRef} className="relative space-y-8">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-border" />

          {education.map((edu, index) => (
            <div key={index} className="relative pl-16 md:pl-20">
              {/* Timeline dot */}
              <div className="absolute left-6 md:left-8 -translate-x-1/2 w-4 h-4 rounded-full bg-primary glow" />
              
              <div className="gradient-border rounded-xl p-6 bg-card glass-shadow hover:bg-card/80 transition-all duration-300">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">
                        {edu.degree}
                      </h3>
                      {edu.field && (
                        <p className="text-primary text-sm">{edu.field}</p>
                      )}
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                    {edu.grade}
                  </span>
                </div>

                <p className="text-foreground font-medium mb-2">
                  {edu.institution}
                </p>
                
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {edu.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {edu.period}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
