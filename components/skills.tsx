"use client"

import { useEffect, useRef, useState } from "react"

const skillCategories = [
  {
    category: "Frontend",
    skills: [
      { name: "Flutter", level: 95 },
      { name: "Dart", level: 95 },
      { name: "UI/UX Implementation", level: 90 },
      { name: "GetX State Management", level: 90 },
      { name: "Firebase", level: 85 },
    ],
  },
  {
    category: "Backend & APIs",
    skills: [
      { name: "REST APIs", level: 90 },
      { name: "Node.js", level: 80 },
      { name: "Payment Integration", level: 90 },
      { name: "Database Design", level: 85 },
      { name: "GraphQL", level: 75 },
    ],
  },
  {
    category: "FinTech Expertise",
    skills: [
      { name: "Payment Systems", level: 95 },
      { name: "Security & Encryption", level: 90 },
      { name: "Compliance & Regulations", level: 85 },
      { name: "Wallet Integration", level: 90 },
      { name: "KYC/AML Implementation", level: 85 },
    ],
  },
]

export default function Skills() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
        observer.unobserve(entry.target)
      }
    })

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="skills" className="py-20 bg-accent/5 border-y border-accent/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Skills & Expertise</h2>
          <p className="text-muted-foreground text-lg">Specialized in mobile development with deep fintech knowledge</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <div
              key={idx}
              className="p-8 bg-background/50 border border-accent/20 rounded-2xl hover:border-accent/40 transition-all hover:shadow-lg hover:shadow-accent/10 animate-fade-in"
              style={{
                animationDelay: isVisible ? `${idx * 100}ms` : "0ms",
              }}
            >
              <h3 className="text-xl font-bold mb-6 text-accent">{category.category}</h3>

              <div className="space-y-6">
                {category.skills.map((skill, skillIdx) => (
                  <div key={skillIdx}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">{skill.name}</span>
                      <span className="text-xs text-accent">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-accent via-primary to-accent rounded-full transition-all duration-1000 ease-out"
                        style={{
                          width: isVisible ? `${skill.level}%` : "0%",
                          transitionDelay: isVisible ? `${skillIdx * 100}ms` : "0ms",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
