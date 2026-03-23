"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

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

      gsap.from(contentRef.current?.children || [], {
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        y: 40,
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
      id="about"
      className="py-24 px-6"
    >
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <span className="text-primary font-mono text-sm">01.</span>
          <h2 ref={titleRef} className="text-3xl md:text-4xl font-bold">
            About Me
          </h2>
          <div className="flex-1 h-px bg-border" />
        </div>

        <div ref={contentRef} className="space-y-6 text-muted-foreground leading-relaxed">
          <p className="text-lg">
            I am a Computer Science student at{" "}
            <span className="text-primary">Lovely Professional University</span> with a
            strong focus on problem solving, algorithms, and modern web development.
            Throughout my academic journey, I have actively strengthened my
            understanding of data structures and algorithms by solving over{" "}
            <span className="text-foreground font-medium">1000 problems</span> and
            participating in more than{" "}
            <span className="text-foreground font-medium">60 competitive programming contests</span>{" "}
            across various platforms.
          </p>

          <p className="text-lg">
            Alongside competitive programming, I build responsive and
            performance-oriented web applications using{" "}
            <span className="text-primary">React</span>,{" "}
            <span className="text-primary">JavaScript</span>, and{" "}
            <span className="text-primary">Tailwind CSS</span>. While developing
            projects, I focus on writing clean, scalable code and creating smooth
            user experiences using modern tools such as{" "}
            <span className="text-primary">GSAP</span> and{" "}
            <span className="text-primary">Lenis</span>.
          </p>

          <p className="text-lg">
            These experiences have helped me develop a strong analytical mindset and
            practical development skills. I am currently seeking software engineering
            internship opportunities where I can apply my technical knowledge,
            contribute to impactful projects, and continue growing as a developer.
          </p>
        </div>
      </div>
    </section>
  )
}
