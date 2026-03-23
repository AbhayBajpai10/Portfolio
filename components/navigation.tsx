"use client"

import { useState, useEffect, useRef } from "react"
import { Menu, X } from "lucide-react"

const navItems = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Achievements", href: "#achievements" },
  { name: "Certificates", href: "#certificates" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
]

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activeSection, setActiveSection] = useState("")
  const progressBarRef = useRef<HTMLDivElement>(null)

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId)
    if (!target) return

    const targetRect = target.getBoundingClientRect()
    const offsetTop = window.pageYOffset + targetRect.top
    const start = window.innerHeight / 2 - targetRect.height / 2
    const position = Math.max(offsetTop - start, 0)

    window.history.pushState(null, '', `#${sectionId}`)
    window.scrollTo({ top: position, behavior: 'smooth' })
    setActiveSection(sectionId)
  }

  useEffect(() => {
    let ticking = false

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollTop = window.scrollY
          const docHeight = document.documentElement.scrollHeight - window.innerHeight
          const scrollPercent = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100))
          
          setIsScrolled(scrollTop > 50)
          setScrollProgress(scrollPercent)

          // Update progress bar directly for real-time effect
          if (progressBarRef.current) {
            progressBarRef.current.style.width = `${scrollPercent}%`
          }

          // Update active section based on scroll position (throttled)
          const sections = navItems.map(item => item.href.substring(1))
          const currentSection = sections.find(section => {
            const element = document.getElementById(section)
            if (element) {
              const rect = element.getBoundingClientRect()
              return rect.top <= 100 && rect.bottom >= 100
            }
            return false
          })
          
          if (currentSection) {
            setActiveSection(currentSection)
          }

          ticking = false
        })
        ticking = true
      }
    }

    // Use passive listener for better performance
    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll() // Initial call
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        isScrolled 
          ? "bg-gradient-to-r from-background/25 via-primary/5 to-accent/5 backdrop-blur-2xl border border-primary/20 shadow-2xl shadow-primary/10 rounded-2xl mx-6 mt-6" 
          : "bg-gradient-to-r from-background/15 via-primary/3 to-accent/3 backdrop-blur-2xl border border-primary/10 shadow-xl shadow-primary/5 rounded-2xl mx-6 mt-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 py-6">
        <div className="flex items-center justify-between">
          <a href="#" className="text-3xl font-bold text-primary">
            . ABHAY BAJPAI
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`nav-link text-base transition-all duration-300 font-medium relative ${
                  activeSection === item.href.substring(1)
                    ? "active text-primary"
                    : "text-muted-foreground"
                }`}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection(item.href.substring(1))
                }}
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-6 pb-6">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={`text-base transition-all duration-300 font-medium relative ${
                    activeSection === item.href.substring(1)
                      ? "text-primary"
                      : "text-muted-foreground hover:text-primary"
                  }`}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(item.href.substring(1))
                    setIsMobileMenuOpen(false)
                  }}
                >
                  {item.name}
                  {/* Active underline for mobile */}
                  <span 
                    className={`absolute bottom-0 left-0 h-0.5 bg-primary transition-all duration-500 ease-out ${
                      activeSection === item.href.substring(1) ? "w-full" : "w-0"
                    }`}
                  />
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Scroll Progress Indicator */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10 rounded-b-2xl overflow-hidden">
          <div 
            ref={progressBarRef}
            className="h-full bg-gradient-to-r from-primary to-accent transition-none"
            style={{ width: '0%' }}
          />
        </div>
      </div>
    </nav>
  )
}
