"use client"

import type React from "react"

import { Mail, Linkedin, Github, Twitter } from "lucide-react"
import { useState } from "react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log(formData)
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: "", email: "", message: "" })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-transparent via-accent/5 to-transparent">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
          <p className="text-muted-foreground text-lg">Let's connect and discuss your next mobile project</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 bg-background border border-accent/20 rounded-lg focus:outline-none focus:border-accent/50 transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 bg-background border border-accent/20 rounded-lg focus:outline-none focus:border-accent/50 transition-colors"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  className="w-full px-4 py-2 bg-background border border-accent/20 rounded-lg focus:outline-none focus:border-accent/50 transition-colors resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-accent/90 transition-all hover:shadow-lg hover:shadow-accent/25"
              >
                {submitted ? "Message Sent! ✓" : "Send Message"}
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div className="p-6 bg-accent/5 border border-accent/20 rounded-2xl hover:border-accent/40 transition-all">
              <Mail className="text-accent mb-4" size={24} />
              <h3 className="text-lg font-bold mb-2">Email</h3>
              <a href="mailto:hitesh@example.com" className="text-accent hover:text-accent/80 transition-colors">
                hitesh@example.com
              </a>
            </div>

            <div className="p-6 bg-accent/5 border border-accent/20 rounded-2xl hover:border-accent/40 transition-all">
              <Linkedin className="text-accent mb-4" size={24} />
              <h3 className="text-lg font-bold mb-2">LinkedIn</h3>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-accent/80 transition-colors"
              >
                linkedin.com/in/hiteshchiklonde
              </a>
            </div>

            <div className="p-6 bg-accent/5 border border-accent/20 rounded-2xl hover:border-accent/40 transition-all">
              <Github className="text-accent mb-4" size={24} />
              <h3 className="text-lg font-bold mb-2">GitHub</h3>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-accent/80 transition-colors"
              >
                github.com/hiteshchiklonde
              </a>
            </div>

            <div className="flex gap-4 pt-4">
              <a href="#" className="p-3 bg-accent/10 hover:bg-accent/20 text-accent rounded-lg transition-all">
                <Twitter size={20} />
              </a>
              <a href="#" className="p-3 bg-accent/10 hover:bg-accent/20 text-accent rounded-lg transition-all">
                <Github size={20} />
              </a>
              <a href="#" className="p-3 bg-accent/10 hover:bg-accent/20 text-accent rounded-lg transition-all">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
