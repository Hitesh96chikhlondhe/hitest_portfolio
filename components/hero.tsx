"use client"

import { ChevronDown } from "lucide-react"
import { useEffect, useState } from "react"

export default function Hero() {
  const [offsetY, setOffsetY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setOffsetY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Animated background elements */}
      <div
        className="absolute top-20 right-20 w-72 h-72 bg-accent/20 rounded-full blur-3xl opacity-30 animate-pulse"
        style={{ transform: `translateY(${offsetY * 0.5}px)` }}
      />
      <div
        className="absolute bottom-20 left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-20 animate-pulse"
        style={{ transform: `translateY(${offsetY * 0.3}px)` }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in-up">
          <div className="inline-block mb-6 px-4 py-2 bg-accent/10 border border-accent/30 rounded-full">
            <span className="text-sm font-medium text-accent">Welcome to my portfolio</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 text-balance leading-tight">
            Hitesh Chiklonde
          </h1>

          <p className="text-xl sm:text-2xl text-muted-foreground mb-8 text-balance max-w-3xl mx-auto">
            Mobile Application Developer | Flutter Specialist | FinTech Innovator
          </p>

          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
            3+ years crafting beautiful, performant mobile apps with expertise in fintech solutions. Transforming ideas
            into seamless digital experiences.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <a
              href="#projects"
              className="px-8 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-accent/90 transition-all hover:shadow-lg hover:shadow-accent/25 inline-block"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-8 py-3 border border-accent/50 text-accent font-semibold rounded-lg hover:bg-accent/10 transition-all inline-block"
            >
              Get in Touch
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="animate-bounce">
          <ChevronDown className="mx-auto text-accent/50" size={32} />
        </div>
      </div>
    </section>
  )
}
