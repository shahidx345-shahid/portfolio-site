"use client"

import type React from "react"

import { Suspense, useEffect, useState } from "react"
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react"
import Image from "next/image"
import dynamic from "next/dynamic"
import { ClientOnly } from "@/utils/noop"

// Client-side only components
const ClientComponents = () => {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <>
      <ClientComponentsWrapper />
      <Navbar />
    </>
  )
}

// Dynamically import components that use browser APIs
const ProjectCard = dynamic(() => import("@/components/animated-project-card"), {
  ssr: false,
  loading: () => <div className="h-64 bg-gray-200 dark:bg-gray-800 rounded-lg animate-pulse"></div>,
})

const SkillOrb = dynamic(() => import("@/components/skill-orb"), {
  ssr: false,
  loading: () => <div className="h-64 w-64 rounded-full bg-gray-200 dark:bg-gray-800 animate-pulse"></div>,
})

const Navbar = dynamic(() => import("@/components/navbar"), {
  ssr: false,
})

const TypedText = dynamic(() => import("@/components/typed-text"), {
  ssr: false,
  loading: () => (
    <div className="h-12 md:h-14 lg:h-16 flex items-center">
      <span className="text-2xl md:text-3xl lg:text-4xl font-medium text-gray-400 animate-pulse">
        FRONTEND DEVELOPER
      </span>
    </div>
  ),
})

const ScrollReveal = dynamic(() => import("@/components/animations/scroll-reveal"), {
  ssr: false,
})

const ParallaxSection = dynamic(() => import("@/components/animations/parallax-section"), {
  ssr: false,
})

const Magnetic = dynamic(() => import("@/components/animations/magnetic"), {
  ssr: false,
})

const Card3D = dynamic(() => import("@/components/animations/3d-card"), {
  ssr: false,
  loading: () => <div className="h-64 bg-gray-200 dark:bg-gray-800 rounded-lg animate-pulse"></div>,
})

const LiquidButton = dynamic(() => import("@/components/animations/liquid-button"), {
  ssr: false,
})

const TextShimmer = dynamic(() => import("@/components/animations/text-shimmer"), {
  ssr: false,
})

const WaveDivider = dynamic(() => import("@/components/animations/wave-divider"), {
  ssr: false,
})

const ContactFormAlt = dynamic(() => import("@/components/contact-form-alt"), {
  ssr: false,
  loading: () => <div className="h-96 bg-gray-200 dark:bg-gray-800 rounded-lg animate-pulse"></div>,
})

const ClientComponentsWrapper = dynamic(() => import("@/components/client-components-wrapper"), {
  ssr: false,
})

const FloatingElements = dynamic(() => import("@/components/animations/floating-elements"), {
  ssr: false,
})

const ExperienceSection = dynamic(() => import("@/components/experience-section"), {
  ssr: false,
  loading: () => <div className="h-96 bg-gray-200 dark:bg-gray-800 rounded-lg animate-pulse mx-auto max-w-3xl"></div>,
})

const ServicesSection = dynamic(() => import("@/components/services-section"), {
  ssr: false,
  loading: () => <div className="h-96 bg-gray-200 dark:bg-gray-800 rounded-lg animate-pulse"></div>,
})

const WhyChooseMe = dynamic(() => import("@/components/why-choose-me"), {
  ssr: false,
  loading: () => <div className="h-80 bg-gray-200 dark:bg-gray-800 rounded-lg animate-pulse"></div>,
})

const TestimonialsSection = dynamic(() => import("@/components/testimonials-section"), {
  ssr: false,
  loading: () => <div className="h-96 bg-gray-200 dark:bg-gray-800 rounded-lg animate-pulse"></div>,
})

const CTABanner = dynamic(() => import("@/components/cta-banner"), {
  ssr: false,
})

const ProcessSection = dynamic(() => import("@/components/process-section"), {
  ssr: false,
  loading: () => <div className="h-[600px] bg-gray-200 dark:bg-gray-800 rounded-lg animate-pulse"></div>,
})

const FAQSection = dynamic(() => import("@/components/faq-section"), {
  ssr: false,
  loading: () => <div className="h-96 bg-gray-200 dark:bg-gray-800 rounded-lg animate-pulse"></div>,
})

const AvailabilityBadge = dynamic(() => import("@/components/availability-badge"), {
  ssr: false,
})

// Loading fallback
const LoadingFallback = () => <div className="w-full h-40 bg-gray-200 dark:bg-gray-800 animate-pulse rounded-lg"></div>

// Gmail click handler
const handleGmailClick = (e: React.MouseEvent) => {
  e.preventDefault()
  const email = "shahidx345@gmail.com"
  const subject = "Hello from your portfolio"
  const body = "Hi Shahid, I found your portfolio and would like to connect with you."

  // Try different methods to open email client
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

  // First try Gmail web interface
  const newWindow = window.open(gmailUrl, "_blank")

  // If popup is blocked, fallback to mailto
  if (!newWindow || newWindow.closed || typeof newWindow.closed === "undefined") {
    window.location.href = mailtoUrl
  }
}

export default function Home() {
  return (
    <main className="relative min-h-screen bg-gradient-to-br from-gray-100 via-gray-200 to-gray-100 dark:from-black dark:via-gray-900 dark:to-black text-gray-900 dark:text-white overflow-hidden">
      <ClientOnly>
        <ClientComponents />
      </ClientOnly>

      {/* Floating Elements Background */}
      <FloatingElements />

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-[100svh] flex items-center px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-12 border-b border-gray-200 dark:border-white/10"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-white dark:from-gray-900 dark:to-black opacity-80 z-0"></div>

        <div className="container mx-auto z-10">
          <div className="grid md:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
            <div className="order-2 md:order-1 text-center md:text-left">
              <AvailabilityBadge />
              <ScrollReveal>
                <div className="mb-6 sm:mb-8">
                  <TextShimmer className="block mb-4 sm:mb-6 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
                    SHAHID HUSSAIN
                  </TextShimmer>
                  <div className="relative">
                    <TypedText />
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.2}>
                <p className="text-sm sm:text-base lg:text-lg text-gray-600 dark:text-gray-300 max-w-xl mb-6 sm:mb-8 leading-relaxed mx-auto md:mx-0">
                  Full Stack Engineer driving innovation at <span className="text-emerald-400 font-semibold">FA Tech Solutions</span>, architecting scalable web
                  and mobile ecosystems. Deep focus on the <span className="text-cyan-400 font-semibold">MERN/Next.js stack</span> and Mobile Development
                  (Flutter/Kotlin), specializing in secure payment-integrated solutions and high-performance APIs.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.4}>
                <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mb-6 sm:mb-8">
                  <LiquidButton
                    href="#projects"
                    color="emerald"
                    className="flex items-center justify-center gap-2 w-full sm:w-auto h-11 text-sm font-medium"
                  >
                    View Projects
                    <ArrowRight className="ml-1 w-4 h-4" />
                  </LiquidButton>
                  <LiquidButton
                    href="#contact"
                    color="cyan"
                    className="flex items-center justify-center w-full sm:w-auto h-11 text-sm font-medium"
                  >
                    Hire Me
                  </LiquidButton>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.6}>
                <div className="flex flex-wrap gap-4">
                  <Magnetic strength={25}>
                    <a
                      href="https://github.com/shahidx345-shahid"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors"
                    >
                      <Github className="w-6 h-6" />
                    </a>
                  </Magnetic>
                  <Magnetic strength={25}>
                    <a
                      href="https://www.linkedin.com/in/shahid-hussain-dev"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors"
                    >
                      <Linkedin className="w-6 h-6" />
                    </a>
                  </Magnetic>

                  <Magnetic strength={25}>
                    <button
                      onClick={handleGmailClick}
                      className="text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors cursor-pointer"
                      title="Send Gmail"
                    >
                      <Mail className="w-6 h-6" />
                    </button>
                  </Magnetic>
                </div>
              </ScrollReveal>
            </div>

            <div className="order-1 md:order-2 flex justify-center">
              <ParallaxSection speed={0.1}>
                <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-emerald-400/20 dark:border-cyan-400/20 shadow-2xl">
                  <Image
                    src="/images/shahid-profile.jpg"
                    alt="Shahid Hussain"
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 768px) 256px, 320px"
                  />
                </div>
              </ParallaxSection>
            </div>
          </div>
        </div>
      </section>

      <WaveDivider color="rgba(16, 185, 129, 0.1)" className="dark:opacity-30" />

      {/* About Section - Consistent padding */}
      <section id="about" className="relative py-16 sm:py-20 md:py-24 lg:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
          <ParallaxSection speed={0.15} direction="down">
            <div className="flex justify-center">
              <Card3D className="aspect-square rounded-2xl overflow-hidden w-4/5">
                <div className="w-full h-full bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 relative">
                  <Image
                    src="/images/shahid-profile.jpg"
                    alt="Shahid Hussain"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 300px, 600px"
                  />
                </div>
              </Card3D>
            </div>
          </ParallaxSection>

          <div>
            <ScrollReveal>
              <TextShimmer className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 tracking-tight">About Me</TextShimmer>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 mb-3 sm:mb-4">
                I'm a Full Stack &amp; Mobile Engineer passionate about architecting scalable digital products
                that solve real-world business challenges. Currently building at{" "}
                <span className="text-emerald-400 font-semibold">FA Tech Solutions, Faisalabad</span>.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 mb-4 sm:mb-6">
                From high-performance REST APIs to cross-platform Flutter apps and Stripe payment integrations,
                I bridge technical complexity with seamless user experiences.
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <ScrollReveal delay={0.4} direction="left">
                <Card3D className="p-4 rounded-xl glass h-full">
                  <h3 className="font-medium mb-2 text-emerald-400">🎓 Education</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    BS Information Technology
                    <br />
                    <span className="font-medium text-gray-400 dark:text-gray-300">GCU Faisalabad</span> · 2023–Present
                  </p>
                </Card3D>
              </ScrollReveal>

              <ScrollReveal delay={0.5} direction="right">
                <Card3D className="p-4 rounded-xl glass h-full">
                  <h3 className="font-medium mb-2 text-cyan-400">📍 Location</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Punjab, Pakistan
                    <br />
                    <span className="font-medium text-gray-400 dark:text-gray-300">English</span> (Fluent) · <span className="font-medium text-gray-400 dark:text-gray-300">Urdu</span> (Native)
                  </p>
                </Card3D>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      <WaveDivider color="rgba(6, 182, 212, 0.1)" flip className="dark:opacity-30" />

      {/* Services Section */}
      <ServicesSection />

      <WaveDivider color="rgba(139, 92, 246, 0.1)" flip className="dark:opacity-30" />

      {/* How I Work - Process Section */}
      <ProcessSection />

      <WaveDivider color="rgba(16, 185, 129, 0.1)" className="dark:opacity-30" />

      {/* Skills Section - Interactive and Moving */}
      <section id="skills" className="relative py-16 sm:py-20 md:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="flex flex-col items-center">
          <ScrollReveal>
            <TextShimmer className="text-2xl sm:text-3xl font-bold mb-8 sm:mb-12 tracking-tight text-center">Technical Skills</TextShimmer>
          </ScrollReveal>

          <ScrollReveal delay={0.2} width="100%">
            <Suspense fallback={<LoadingFallback />}>
              <div className="w-full flex justify-center">
                <SkillOrb />
              </div>
            </Suspense>
          </ScrollReveal>
        </div>
      </section>

      <WaveDivider color="rgba(16, 185, 129, 0.1)" className="dark:opacity-30" />

      {/* Why Choose Me Section */}
      <WhyChooseMe />

      <WaveDivider color="rgba(6, 182, 212, 0.1)" flip className="dark:opacity-30" />

      {/* Experience Section */}
      <ExperienceSection />

      <WaveDivider color="rgba(6, 182, 212, 0.1)" flip className="dark:opacity-30" />

      {/* Projects Section - Using your actual project screenshots */}
      <section id="projects" className="relative py-16 sm:py-20 md:py-24 lg:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <TextShimmer className="text-2xl sm:text-3xl font-bold mb-8 sm:mb-12 tracking-tight text-center">Featured Projects</TextShimmer>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
            <ScrollReveal delay={0.1}>
              <Suspense fallback={<LoadingFallback />}>
                <ProjectCard
                  index={0}
                  title="Blog Summarizer"
                  description="An intelligent blog summarization application that transforms lengthy articles into concise summaries. Features AI-powered content analysis and community learning platform."
                  tags={["Next.js", "AI/ML", "TypeScript", "Tailwind CSS"]}
                  demoUrl="https://summarizer-application.vercel.app"
                />
              </Suspense>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <Suspense fallback={<LoadingFallback />}>
                <ProjectCard
                  index={1}
                  title="AI Fake News Detector"
                  description="VeriMedia - AI-powered media authenticity verification system that analyzes news articles and detects potential fake news using advanced machine learning algorithms."
                  tags={["React.js", "AI/ML", "Node.js", "Python", "SQLite"]}
                  demoUrl="https://fake-news-detector1.vercel.app/"
                />
              </Suspense>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <Suspense fallback={<LoadingFallback />}>
                <ProjectCard
                  index={2}
                  title="Solar Invoice Generator"
                  description="Comprehensive solar energy invoice management system with automated calculations, customer management, and professional PDF exports. Features dark theme and analytics dashboard."
                  tags={["React.js", "Node.js", "MongoDB", "Chart.js"]}
                  demoUrl="https://v0-solar-system-invoice-generator.vercel.app/"
                />
              </Suspense>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <Suspense fallback={<LoadingFallback />}>
                <ProjectCard
                  index={3}
                  title="Xkori"
                  description="Save $27.40 daily — A high-performance, production-level fintech ecosystem designed for automated financial management and secure asset tracking."
                  tags={["Next.js", "Fintech", "TypeScript", "Node.js", "PostgreSQL"]}
                  demoUrl="https://xkori.com"
                />
              </Suspense>
            </ScrollReveal>

            <ScrollReveal delay={0.5}>
              <Suspense fallback={<LoadingFallback />}>
                <ProjectCard
                  index={4}
                  title="AI Chatbot"
                  description="Intelligent conversational AI chatbot with Gemini AI integration. Features real-time conversations, chat history, and modern dark theme interface design."
                  tags={["React.js", "Gemini AI", "Node.js", "WebSocket"]}
                  demoUrl="https://my-chatbot-54yc.vercel.app/"
                />
              </Suspense>
            </ScrollReveal>

            <ScrollReveal delay={0.6}>
              <Suspense fallback={<LoadingFallback />}>
                <ProjectCard
                  index={5}
                  title="Quote Generator"
                  description="Daily Inspiration - Beautiful quote generation application with categorized inspirational quotes, favorites system, and social sharing functionality with modern purple gradient design."
                  tags={["Next.js", "React", "Tailwind CSS", "Framer Motion"]}
                  demoUrl="https://internship-project-pink.vercel.app"
                />
              </Suspense>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <WaveDivider color="rgba(6, 182, 212, 0.1)" flip className="dark:opacity-30" />

      {/* Testimonials Section */}
      <TestimonialsSection />

      <WaveDivider color="rgba(16, 185, 129, 0.1)" className="dark:opacity-30" />

      {/* FAQ Section */}
      <FAQSection />

      <WaveDivider color="rgba(139, 92, 246, 0.1)" flip className="dark:opacity-30" />

      {/* CTA Banner */}
      <CTABanner />

      {/* Contact Section - Consistent padding */}
      <section id="contact" className="relative py-16 sm:py-20 md:py-24 lg:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal>
            <TextShimmer className="text-2xl sm:text-3xl font-bold mb-8 sm:mb-12 tracking-tight text-center">Get In Touch</TextShimmer>
          </ScrollReveal>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 items-start">
              <ScrollReveal delay={0.2} direction="left" className="md:col-span-1 flex justify-center">
                <ContactFormAlt />
              </ScrollReveal>

              <ScrollReveal delay={0.3} direction="right" className="md:col-span-1">
                <div>
                  <h3 className="text-xl font-bold mb-4">Let's Work Together</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-6 text-sm">
                    Based in <span className="text-emerald-400 font-medium">Punjab, Pakistan</span>. Open to remote
                    opportunities, freelance projects, and full-time roles worldwide.
                  </p>

                  <div className="space-y-3">
                    <Card3D className="overflow-hidden rounded-xl shimmer-border">
                      <button
                        onClick={handleGmailClick}
                        className="flex items-center gap-3 p-3 glass hover:bg-white/10 transition-all w-full text-left rounded-xl"
                      >
                        <Mail className="w-5 h-5 text-emerald-400" />
                        <div>
                          <div className="text-sm font-medium">shahidx345@gmail.com</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400">Click to open Gmail</div>
                        </div>
                      </button>
                    </Card3D>

                    <Card3D className="overflow-hidden rounded-xl">
                      <a
                        href="tel:+923133700536"
                        className="flex items-center gap-3 p-3 glass hover:bg-white/10 transition-all rounded-xl"
                      >
                        <span className="w-5 h-5 text-emerald-400 text-lg flex-shrink-0">📞</span>
                        <div>
                          <div className="text-sm font-medium">03133700536</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400">Pakistan (WhatsApp available)</div>
                        </div>
                      </a>
                    </Card3D>

                    <Card3D className="overflow-hidden rounded-xl">
                      <a
                        href="https://github.com/shahidx345-shahid"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 glass hover:bg-white/10 transition-all rounded-xl"
                      >
                        <Github className="w-5 h-5 text-emerald-400" />
                        <div>
                          <div className="text-sm font-medium">GitHub Profile</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400">github.com/shahidx345-shahid</div>
                        </div>
                      </a>
                    </Card3D>

                    <Card3D className="overflow-hidden rounded-xl">
                      <a
                        href="https://www.linkedin.com/in/shahid-hussain-dev"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 glass hover:bg-white/10 transition-all rounded-xl"
                      >
                        <Linkedin className="w-5 h-5 text-emerald-400" />
                        <div>
                          <div className="text-sm font-medium">LinkedIn Profile</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400">linkedin.com/in/shahid-hussain-dev</div>
                        </div>
                      </a>
                    </Card3D>


                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - Consistent padding */}
      <footer className="py-8 sm:py-10 md:py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-200 dark:border-white/10">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <h3 className="text-xl font-bold">SHAHID HUSSAIN</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Full Stack &amp; Mobile Engineer</p>
            <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">© {new Date().getFullYear()} · Punjab, Pakistan</p>
          </div>

          <div className="flex gap-4">
            <Magnetic strength={30}>
              <a
                href="https://github.com/shahidx345-shahid"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-all"
              >
                <Github className="w-5 h-5" />
              </a>
            </Magnetic>

            <Magnetic strength={30}>
              <a
                href="https://www.linkedin.com/in/shahid-hussain-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-all"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </Magnetic>



            <Magnetic strength={30}>
              <button
                onClick={handleGmailClick}
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-all cursor-pointer"
                title="Send Gmail"
              >
                <Mail className="w-5 h-5" />
              </button>
            </Magnetic>
          </div>
        </div>
      </footer>
    </main>
  )
}
