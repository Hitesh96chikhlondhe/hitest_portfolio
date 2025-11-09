"use client"

import { ExternalLink, Github } from "lucide-react"
import { useState } from "react"

const projectsData = [
  {
    title: "PayFlow - Digital Payment Platform",
    description:
      "A comprehensive fintech app enabling peer-to-peer payments, bill splitting, and investment management with real-time notifications.",
    tags: ["Flutter", "Node.js", "Firebase", "Stripe"],
    image: "/payment-app-dashboard.jpg",
    link: "#",
    github: "#",
  },
  {
    title: "WealthManager - Investment Portfolio",
    description:
      "An investment tracking app with real-time market data, portfolio analytics, and AI-powered investment recommendations.",
    tags: ["Flutter", "REST API", "Charts", "Real-time Data"],
    image: "/investment-portfolio-app.jpg",
    link: "#",
    github: "#",
  },
  {
    title: "SecureWallet - Crypto Management",
    description:
      "Secure cryptocurrency wallet app with advanced encryption, multi-signature support, and seamless exchange integration.",
    tags: ["Flutter", "Blockchain", "Security", "Dart"],
    image: "/cryptocurrency-wallet-app.jpg",
    link: "#",
    github: "#",
  },
  {
    title: "LoanSync - Lending Platform",
    description:
      "Mobile lending platform connecting borrowers and lenders with KYC verification, document management, and smart contracts.",
    tags: ["Flutter", "Firebase", "KYC/AML", "Backend Integration"],
    image: "/lending-platform-app.jpg",
    link: "#",
    github: "#",
  },
  {
    title: "BudgetPro - Personal Finance",
    description:
      "Intelligent expense tracking app with AI-powered budget recommendations, bill reminders, and spending analytics.",
    tags: ["Flutter", "Analytics", "Notifications", "Local Storage"],
    image: "/budget-finance-tracking-app.jpg",
    link: "#",
    github: "#",
  },
  {
    title: "TradeHub - Stock Trading",
    description:
      "Real-time stock trading app with live market data, technical analysis, portfolio tracking, and social trading features.",
    tags: ["Flutter", "WebSocket", "Charts", "API Integration"],
    image: "/stock-trading-app.png",
    link: "#",
    github: "#",
  },
]

export default function Projects() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section id="projects" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-muted-foreground text-lg">Showcasing my best work in mobile and fintech development</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, idx) => (
            <div
              key={idx}
              className="group relative overflow-hidden rounded-2xl bg-accent/5 border border-accent/20 transition-all hover:border-accent/50 hover:shadow-lg hover:shadow-accent/20 animate-fade-in"
              style={{ animationDelay: `${idx * 50}ms` }}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Image */}
              <div className="aspect-video overflow-hidden bg-muted">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">{project.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{project.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="text-xs px-2 py-1 bg-accent/10 text-accent rounded-full border border-accent/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <a
                    href={project.link}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-accent/10 hover:bg-accent/20 text-accent rounded-lg transition-colors text-sm font-medium"
                  >
                    <ExternalLink size={16} /> View
                  </a>
                  <a
                    href={project.github}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-accent/10 hover:bg-accent/20 text-accent rounded-lg transition-colors text-sm font-medium"
                  >
                    <Github size={16} /> Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
