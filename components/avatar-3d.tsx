"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"

export function Avatar3D() {
  const containerRef = useRef<HTMLDivElement>(null)
  const leftPupilRef = useRef<SVGCircleElement>(null)
  const rightPupilRef = useRef<SVGCircleElement>(null)
  const leftHighlightRef = useRef<SVGCircleElement>(null)
  const rightHighlightRef = useRef<SVGCircleElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const leftPupil = leftPupilRef.current
    const rightPupil = rightPupilRef.current
    const leftHighlight = leftHighlightRef.current
    const rightHighlight = rightHighlightRef.current

    if (!container || !leftPupil || !rightPupil) return

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      
      const mouseX = e.clientX - centerX
      const mouseY = e.clientY - centerY
      
      // Limit eye movement range (pupils can move max 3px in any direction)
      const maxMove = 3
      const moveX = Math.max(-maxMove, Math.min(maxMove, (mouseX / rect.width) * 8))
      const moveY = Math.max(-maxMove, Math.min(maxMove, (mouseY / rect.height) * 8))

      // Animate left pupil (base position: cx=82, cy=82)
      gsap.to(leftPupil, {
        attr: { cx: 82 + moveX, cy: 82 + moveY },
        duration: 0.15,
        ease: "power2.out",
      })

      // Animate right pupil (base position: cx=118, cy=82)
      gsap.to(rightPupil, {
        attr: { cx: 118 + moveX, cy: 82 + moveY },
        duration: 0.15,
        ease: "power2.out",
      })

      // Animate highlights to follow
      if (leftHighlight && rightHighlight) {
        gsap.to(leftHighlight, {
          attr: { cx: 83 + moveX, cy: 81 + moveY },
          duration: 0.15,
          ease: "power2.out",
        })
        gsap.to(rightHighlight, {
          attr: { cx: 119 + moveX, cy: 81 + moveY },
          duration: 0.15,
          ease: "power2.out",
        })
      }
    }

    const handleMouseLeave = () => {
      // Reset pupils to center
      gsap.to(leftPupil, {
        attr: { cx: 82, cy: 82 },
        duration: 0.3,
        ease: "power2.out",
      })
      gsap.to(rightPupil, {
        attr: { cx: 118, cy: 82 },
        duration: 0.3,
        ease: "power2.out",
      })
      if (leftHighlight && rightHighlight) {
        gsap.to(leftHighlight, {
          attr: { cx: 83, cy: 81 },
          duration: 0.3,
          ease: "power2.out",
        })
        gsap.to(rightHighlight, {
          attr: { cx: 119, cy: 81 },
          duration: 0.3,
          ease: "power2.out",
        })
      }
    }

    window.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96"
    >
      {/* Glow effect */}
      <div className="absolute inset-0 rounded-full bg-primary/30 blur-3xl" />
      
      {/* Avatar Container */}
      <div className="relative w-full h-full rounded-full gradient-border bg-card overflow-hidden">
        {/* Avatar SVG - Male figure */}
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Background gradient */}
          <defs>
            <radialGradient id="avatarBg" cx="50%" cy="30%" r="70%">
              <stop offset="0%" stopColor="oklch(0.2 0.02 260)" />
              <stop offset="100%" stopColor="oklch(0.08 0.01 260)" />
            </radialGradient>
            <linearGradient id="skinGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#d4a574" />
              <stop offset="100%" stopColor="#c49a6c" />
            </linearGradient>
            <linearGradient id="hairGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1a1a2e" />
              <stop offset="100%" stopColor="#0f0f1a" />
            </linearGradient>
            <linearGradient id="shirtGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="oklch(0.7 0.15 180)" />
              <stop offset="100%" stopColor="oklch(0.5 0.12 180)" />
            </linearGradient>
          </defs>
          
          <circle cx="100" cy="100" r="100" fill="url(#avatarBg)" />
          
          {/* Neck */}
          <ellipse cx="100" cy="145" rx="20" ry="25" fill="url(#skinGradient)" />
          
          {/* Shirt/Body */}
          <path
            d="M60 160 Q60 140 80 135 L100 130 L120 135 Q140 140 140 160 L140 200 L60 200 Z"
            fill="url(#shirtGradient)"
          />
          <path
            d="M85 135 L100 145 L115 135"
            stroke="oklch(0.6 0.12 180)"
            strokeWidth="2"
            fill="none"
          />
          
          {/* Face */}
          <ellipse cx="100" cy="85" rx="45" ry="50" fill="url(#skinGradient)" />
          
          {/* Hair */}
          <path
            d="M55 75 Q55 35 100 35 Q145 35 145 75 Q145 55 130 50 Q115 45 100 45 Q85 45 70 50 Q55 55 55 75 Z"
            fill="url(#hairGradient)"
          />
          <path
            d="M55 75 Q50 85 55 95"
            stroke="url(#hairGradient)"
            strokeWidth="8"
            fill="none"
          />
          <path
            d="M145 75 Q150 85 145 95"
            stroke="url(#hairGradient)"
            strokeWidth="8"
            fill="none"
          />
          
          {/* Eyebrows */}
          <path d="M75 70 Q82 67 90 70" stroke="#1a1a2e" strokeWidth="2.5" fill="none" />
          <path d="M110 70 Q118 67 125 70" stroke="#1a1a2e" strokeWidth="2.5" fill="none" />
          
          {/* Eyes */}
          <ellipse cx="82" cy="82" rx="8" ry="6" fill="white" />
          <ellipse cx="118" cy="82" rx="8" ry="6" fill="white" />
          {/* Pupils - these will follow the cursor */}
          <circle ref={leftPupilRef} cx="82" cy="82" r="4" fill="#2d3748" />
          <circle ref={rightPupilRef} cx="118" cy="82" r="4" fill="#2d3748" />
          {/* Highlights */}
          <circle ref={leftHighlightRef} cx="83" cy="81" r="1.5" fill="white" />
          <circle ref={rightHighlightRef} cx="119" cy="81" r="1.5" fill="white" />
          
          {/* Nose */}
          <path d="M100 82 L100 98 L95 100" stroke="#b8956e" strokeWidth="2" fill="none" />
          
          {/* Smile */}
          <path d="M88 110 Q100 120 112 110" stroke="#8b6f5c" strokeWidth="2" fill="none" />
          
          {/* Ears */}
          <ellipse cx="55" cy="85" rx="5" ry="8" fill="url(#skinGradient)" />
          <ellipse cx="145" cy="85" rx="5" ry="8" fill="url(#skinGradient)" />
        </svg>

        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-primary rounded-full animate-pulse"
              style={{
                left: `${20 + i * 12}%`,
                top: `${15 + (i % 3) * 25}%`,
                animationDelay: `${i * 0.3}s`,
                opacity: 0.6,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
