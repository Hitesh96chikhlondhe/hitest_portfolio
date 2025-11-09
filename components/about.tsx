export default function About() {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-transparent via-accent/5 to-transparent">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - About text */}
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-4xl font-bold mb-4">About Me</h2>

            <div className="border-l-2 border-accent/50 pl-6 space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                I'm a passionate mobile application developer with 3+ years of hands-on experience building innovative
                solutions for the fintech industry. My journey in mobile development has been defined by a commitment to
                creating intuitive, secure, and performant applications.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                Specializing in Flutter, I've developed expertise in crafting cross-platform applications that deliver
                exceptional user experiences. Whether it's building payment systems, investment platforms, or personal
                finance apps, I bring a deep understanding of fintech requirements and security best practices.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                Beyond code, I'm driven by the intersection of design and technology—creating apps that are not just
                functional but beautiful and delightful to use.
              </p>
            </div>

            <div className="pt-4 flex gap-4">
              <div>
                <div className="text-3xl font-bold text-accent">3+</div>
                <p className="text-sm text-muted-foreground">Years Experience</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent">15+</div>
                <p className="text-sm text-muted-foreground">Projects Completed</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent">100%</div>
                <p className="text-sm text-muted-foreground">Client Satisfied</p>
              </div>
            </div>
          </div>

          {/* Right side - Timeline */}
          <div className="space-y-8 animate-fade-in-delayed">
            <div className="relative pl-8 pb-8 border-l-2 border-accent/30">
              <div className="absolute left-[-13px] top-0 w-6 h-6 bg-accent rounded-full" />
              <h3 className="text-xl font-bold mb-2">Senior Mobile Developer</h3>
              <p className="text-sm text-accent mb-2">FinTech Solutions Inc. | 2023 - Present</p>
              <p className="text-sm text-muted-foreground">
                Leading mobile app development initiatives, mentoring junior developers, and architecting scalable
                fintech solutions.
              </p>
            </div>

            <div className="relative pl-8 pb-8 border-l-2 border-accent/30">
              <div className="absolute left-[-13px] top-0 w-6 h-6 bg-accent rounded-full" />
              <h3 className="text-xl font-bold mb-2">Flutter Developer</h3>
              <p className="text-sm text-accent mb-2">Digital Innovations Ltd. | 2022 - 2023</p>
              <p className="text-sm text-muted-foreground">
                Developed cross-platform mobile applications, implemented payment integrations, and optimized app
                performance.
              </p>
            </div>

            <div className="relative pl-8 border-l-2 border-accent/30">
              <div className="absolute left-[-13px] top-0 w-6 h-6 bg-accent rounded-full" />
              <h3 className="text-xl font-bold mb-2">Junior Mobile Developer</h3>
              <p className="text-sm text-accent mb-2">StartupHub | 2021 - 2022</p>
              <p className="text-sm text-muted-foreground">
                Built native Android apps, collaborated with design teams, and contributed to mobile app backend
                integration.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
