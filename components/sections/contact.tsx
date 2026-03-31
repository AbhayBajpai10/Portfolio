"use client"

import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Mail, Phone, Linkedin, Github, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import emailjs from "@emailjs/browser"
import { toast } from "sonner"
gsap.registerPlugin(ScrollTrigger)

const socialLinks = [
  {
    icon: Mail,
    label: "Email",
    href: "mailto:abhaybajpai0599@gmail.com",
    text: "abhaybajpai0599@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    href: "tel:+918923832426",
    text: "+91 8923832426",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://linkedin.com/in/abhay-bajpai10",
    text: "linkedin.com/in/abhay-bajpai10",
  },
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/abhaybajpai10",
    text: "github.com/abhaybajpai10",
  },
]

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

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

 const [loading, setLoading] = useState(false)

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()

  try {
    await emailjs.send(
      "service_7q2jfvq",   // your service id
      "template_08cyyyt",  // your template id
      {
        name: formData.name,
        email: formData.email,
        message: formData.message
      },
      "_LRny3-1kVV7owxcc" // your public key
    )

    toast.success("Message sent successfully 🚀", {
      style: {
        background: "#000",
        color: "#22c55e",
        border: "1px solid #22c55e"
      }
    })

    setFormData({
      name: "",
      email: "",
      message: ""
    })

  } catch (error) {
    toast.error("Failed to send message ❌", {
      style: {
        background: "#000",
        color: "#ef4444",
        border: "1px solid #ef4444"
      }
    })
    console.log(error)
  }
}

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-24 px-6 bg-card/30"
    >
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <span className="text-primary font-mono text-sm">08.</span>
          <h2 ref={titleRef} className="text-3xl md:text-4xl font-bold">
            Get In Touch
          </h2>
          <div className="flex-1 h-px bg-border" />
        </div>

        <div ref={contentRef} className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="gradient-border rounded-xl p-6 bg-card">
            <h3 className="text-xl font-semibold mb-6">Send me a message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm text-muted-foreground mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-lg bg-secondary border border-border focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors text-foreground"
                  placeholder="Your name"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm text-muted-foreground mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-lg bg-secondary border border-border focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors text-foreground"
                  placeholder="your @email.com"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm text-muted-foreground mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg bg-secondary border border-border focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors text-foreground resize-none"
                  placeholder="Dear Abhay Bajpai, I just went through your portfolio and would like to offer you a job..."
                  required
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 glow"
              >

                {loading ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>

          {/* Social Links */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold mb-6">Connect with me</h3>
            {socialLinks.map((link, index) => {
              const Icon = link.icon
              return (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl bg-card gradient-border hover:bg-card/80 transition-all duration-300 group"
                >
                  <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{link.label}</p>
                    <p className="text-foreground group-hover:text-primary transition-colors">
                      {link.text}
                    </p>
                  </div>
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
