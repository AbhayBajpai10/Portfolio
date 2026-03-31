"use client"

import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import Image from "next/image"

import { ArrowDown, Download, Mail, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

const stats = [
  { value: "1000+", label: "DSA Problems Solved" },
  { value: "1700+", label: "LeetCode Rating" },
  { value: "60+", label: "Coding Contests" },
  { value: "MERN", label: "Stack Developer" },
]

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const taglineRef = useRef<HTMLParagraphElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)
  const buttonsRef = useRef<HTMLDivElement>(null)

  const roles = ["Fullstack Developer", "Problem Solver", "Frontend Developer"]
  const [roleIndex, setRoleIndex] = useState(0)
  const [roleText, setRoleText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    let timeout: NodeJS.Timeout
    const currentRole = roles[roleIndex]

    const updateText = () => {
      if (isDeleting) {
        setRoleText((prev) => currentRole.substring(0, prev.length - 1))
      } else {
        setRoleText((prev) => currentRole.substring(0, prev.length + 1))
      }

      if (!isDeleting && roleText === currentRole) {
        timeout = setTimeout(() => setIsDeleting(true), 1000)
      } else if (isDeleting && roleText === "") {
        setIsDeleting(false)
        setRoleIndex((prev) => (prev + 1) % roles.length)
      } else {
        timeout = setTimeout(updateText, isDeleting ? 80 : 120)
      }
    }

    timeout = setTimeout(updateText, isDeleting ? 80 : 120)

    return () => clearTimeout(timeout)
  }, [roleText, isDeleting, roleIndex])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } })

      tl.from(titleRef.current, {
        y: 100,
        opacity: 0,
        duration: 1,
        delay: 0.2,
      })
        .from(
          subtitleRef.current,
          {
            y: 50,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.5"
        )
        .from(
          taglineRef.current,
          {
            y: 30,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.4"
        )
        .from(
          statsRef.current?.children || [],
          {
            y: 40,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
          },
          "-=0.3"
        )
        .from(
          buttonsRef.current?.children || [],
          {
            y: 30,
            opacity: 0,
            duration: 0.5,
            stagger: 0.1,
          },
          "-=0.3"
        )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-20"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
      
      {/* Grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <p
              ref={subtitleRef}
              className="text-primary font-medium mb-4 tracking-wider uppercase text-sm"
            >
              Hey, I'm
            </p>
            <h1
              ref={titleRef}
              className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 text-balance"
            >
              <span className="text-foreground">Abhay </span>
              <span className="text-primary">Bajpai</span>
            </h1>

            <p className="text-2xl md:text-3xl font-semibold mb-4">
              I'm a <span className="text-primary">{roleText}</span>
              <span className="inline-block ml-1 animate-pulse">|</span>
            </p>

            <p
              ref={taglineRef}
              className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              Building scalable web applications through strong algorithms, clean
              architecture, and modern frontend engineering.
            </p>

            {/* Stats */}
            <div
              ref={statsRef}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10"
            >
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="gradient-border rounded-lg p-4 bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-colors"
                >
                  <div className="text-2xl md:text-3xl font-bold text-primary glow-text">
                    {stat.value}
                  </div>
                  <div className="text-xs md:text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div
              ref={buttonsRef}
              className="flex flex-wrap justify-center lg:justify-start gap-4"
            >
              <Button
                asChild
                variant="default"
                className="bg-primary text-primary-foreground hover:bg-primary/90 hover:glow-text glow"
              >
                <a href="#projects">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  View Projects
                </a>
              </Button>
              <Button
                asChild
                variant="default"
                className="border-primary/50 hover:bg-primary/10 hover:glow-text"
              >
                <a href="/resume.pdf" download>
                  <Download className="mr-2 h-4 w-4" />
                  Download CV
                </a>
              </Button>
              <Button
                asChild
                variant="default"
                className="bg-primary text-primary-foreground hover:bg-primary/90 hover:glow-text"
              >
                <a href="#contact">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Get in Touch
                </a>
              </Button>
            </div>
          </div>

          {/* Profile Picture */}
          <div className="flex justify-center order-1 lg:order-2">
            <div className="relative w-64 md:w-80 lg:w-96 aspect-4/5">
              {/* Apple-style Glow effect */}
              <div className="absolute -inset-2 rounded-4xl bg-linear-to-tr from-primary/40 via-primary/10 to-primary/40 blur-xl opacity-50 animate-pulse" />
              <div className="absolute inset-0 rounded-4xl bg-primary/20 blur-2xl" />
              
              {/* Image Container */}
              <div className="relative w-full h-full rounded-2xl bg-card overflow-hidden border border-primary/30 shadow-2xl shadow-primary/40">
                <Image
                  src="/images/abhay-profile.jpg"
                  alt="Abhay Bajpai"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <a href="#about" aria-label="Scroll to about section">
          <ArrowDown className="w-6 h-6 text-muted-foreground" />
        </a>
      </div>
    </section>
  )
}
