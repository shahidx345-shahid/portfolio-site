"use client"

import { useRef, useState } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react"

const testimonials = [
    {
        name: "Ahmed Raza",
        role: "Founder, E-Commerce Startup",
        location: "Lahore, Pakistan",
        avatar: "AR",
        rating: 5,
        color: "emerald",
        text: "Shahid built our entire e-commerce platform from scratch — Next.js frontend, Node.js APIs, and Stripe payment integration. Delivered in 3 weeks, zero bugs on launch. He doesn't just code, he thinks about the business. Absolute professional.",
        project: "E-Commerce Platform + Payment Integration",
    },
    {
        name: "Sarah Mitchell",
        role: "Product Manager",
        location: "London, UK",
        avatar: "SM",
        rating: 5,
        color: "cyan",
        text: "We hired Shahid to integrate payment gateways into our existing platform. The code was clean, well-documented, and the API response times improved by over 30%. He communicated proactively throughout. Will hire again without hesitation.",
        project: "Payment Gateway Integration & API Optimization",
    },
    {
        name: "Ahmad Mukhtiar",
        role: "CEO, FA Tech Solutions",
        location: "Faisalabad, Pakistan",
        avatar: "AM",
        rating: 5,
        color: "violet",
        text: "Shahid has been a core part of our engineering team. He architected our mobile apps with Flutter and Kotlin while simultaneously managing the backend APIs. His ability to handle full-stack and mobile simultaneously is rare. A true asset.",
        project: "Full Stack & Mobile Applications",
    },
    {
        name: "Umar Farooq",
        role: "Freelance Project Client",
        location: "Dubai, UAE",
        avatar: "UF",
        rating: 5,
        color: "amber",
        text: "I gave Shahid a complex invoice management system to build. He completed it with MongoDB, React.js, and PDF export — feature-complete, mobile responsive, and deployed on Vercel. Excellent communication and 95% on-brief delivery.",
        project: "Solar Invoice Management System",
    },
]

const colorMap: Record<string, { border: string; bg: string; text: string; star: string; quote: string }> = {
    emerald: {
        border: "border-emerald-500/30",
        bg: "bg-emerald-500/5",
        text: "text-emerald-400",
        star: "text-emerald-400",
        quote: "text-emerald-300/20",
    },
    cyan: {
        border: "border-cyan-500/30",
        bg: "bg-cyan-500/5",
        text: "text-cyan-400",
        star: "text-cyan-400",
        quote: "text-cyan-300/20",
    },
    violet: {
        border: "border-violet-500/30",
        bg: "bg-violet-500/5",
        text: "text-violet-400",
        star: "text-violet-400",
        quote: "text-violet-300/20",
    },
    amber: {
        border: "border-amber-500/30",
        bg: "bg-amber-500/5",
        text: "text-amber-400",
        star: "text-amber-400",
        quote: "text-amber-300/20",
    },
}

const avatarColors: Record<string, string> = {
    emerald: "bg-gradient-to-br from-emerald-500 to-cyan-500",
    cyan: "bg-gradient-to-br from-cyan-500 to-blue-500",
    violet: "bg-gradient-to-br from-violet-500 to-purple-500",
    amber: "bg-gradient-to-br from-amber-500 to-orange-500",
}

export default function TestimonialsSection() {
    const [active, setActive] = useState(0)
    const titleRef = useRef(null)
    const titleInView = useInView(titleRef, { once: true })

    const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length)
    const next = () => setActive((a) => (a + 1) % testimonials.length)
    const t = testimonials[active]
    const c = colorMap[t.color]

    return (
        <section id="testimonials" className="relative py-16 sm:py-20 md:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
            {/* Ambient */}
            <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-64 bg-gradient-to-r from-emerald-500/5 via-cyan-500/5 to-violet-500/5 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <motion.div
                    ref={titleRef}
                    initial={{ opacity: 0, y: 30 }}
                    animate={titleInView ? { opacity: 1, y: 0 } : {}}
                    transition={{
                        duration: 0.6

                    }}
                    className="text-center mb-14"
                >
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <span className="h-px w-10 bg-gradient-to-r from-transparent to-violet-400/60" />
                        <span className="text-violet-400 text-sm font-semibold uppercase tracking-widest">Client Stories</span>
                        <span className="h-px w-10 bg-gradient-to-l from-transparent to-violet-400/60" />
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                        Trusted by Clients{" "}
                        <span className="bg-gradient-to-r from-violet-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                            Worldwide
                        </span>
                    </h2>
                    <div className="flex items-center justify-center gap-1 mt-3">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                        ))}
                        <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">5.0 average across all projects</span>
                    </div>
                </motion.div>

                {/* Main testimonial card */}
                <div className="relative">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={active}
                            initial={{ opacity: 0, y: 30, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -20, scale: 0.97 }}
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                            className={`relative rounded-3xl border ${c.border} p-5 sm:p-8 md:p-10 overflow-hidden`}
                            style={{
                                background: "var(--card-bg)",
                                backdropFilter: "blur(24px)",
                                WebkitBackdropFilter: "blur(24px)",
                            }}
                        >
                            {/* Giant quote icon */}
                            <Quote className={`absolute top-6 right-8 w-20 h-20 ${c.quote} rotate-180`} />

                            {/* Stars */}
                            <div className="flex gap-1 mb-6">
                                {[...Array(t.rating)].map((_, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ scale: 0, rotate: -20 }}
                                        animate={{ scale: 1, rotate: 0 }}
                                        transition={{ delay: i * 0.06, type: "spring" }}
                                    >
                                        <Star className={`w-5 h-5 ${c.star} fill-current`} />
                                    </motion.div>
                                ))}
                            </div>

                            {/* Quote */}
                            <blockquote className="text-sm sm:text-base md:text-lg text-gray-700 dark:text-gray-200 leading-relaxed mb-6 sm:mb-8 font-light italic relative z-10">
                                &quot;{t.text}&quot;
                            </blockquote>

                            {/* Project tag */}
                            <div className={`inline-flex items-center gap-2 text-xs px-3 py-1.5 rounded-full border ${c.border} ${c.bg} ${c.text} font-medium mb-6`}>
                                📁 {t.project}
                            </div>

                            {/* Author */}
                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-full ${avatarColors[t.color]} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                                    {t.avatar}
                                </div>
                                <div>
                                    <div className="font-bold text-gray-900 dark:text-white">{t.name}</div>
                                    <div className="text-sm text-gray-500 dark:text-gray-400">{t.role}</div>
                                    <div className={`text-xs ${c.text} font-medium mt-0.5`}>📍 {t.location}</div>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation */}
                    <div className="flex items-center justify-between mt-8">
                        {/* Dots */}
                        <div className="flex gap-2">
                            {testimonials.map((tt, i) => (
                                <button
                                    key={i}
                                    onClick={() => setActive(i)}
                                    className={`transition-all duration-300 rounded-full ${i === active ? "w-8 h-2.5 bg-emerald-400" : "w-2.5 h-2.5 bg-white/20 hover:bg-white/40"
                                        }`}
                                />
                            ))}
                        </div>

                        {/* Arrows */}
                        <div className="flex gap-2">
                            <button
                                onClick={prev}
                                className="w-10 h-10 rounded-full border border-white/10 bg-white/5 hover:bg-white/15 flex items-center justify-center transition-all hover:border-white/20 hover:scale-105"
                            >
                                <ChevronLeft className="w-4 h-4 text-gray-400" />
                            </button>
                            <button
                                onClick={next}
                                className="w-10 h-10 rounded-full border border-white/10 bg-white/5 hover:bg-white/15 flex items-center justify-center transition-all hover:border-white/20 hover:scale-105"
                            >
                                <ChevronRight className="w-4 h-4 text-gray-400" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mini cards row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8">
                    {testimonials.map((tt, i) => (
                        <button
                            key={i}
                            onClick={() => setActive(i)}
                            className={`text-left p-3 rounded-xl border transition-all duration-300 ${i === active
                                ? `${colorMap[tt.color].border} ${colorMap[tt.color].bg}`
                                : "border-white/10 bg-white/3 hover:border-white/20"
                                }`}
                        >
                            <div className="flex items-center gap-2 mb-1">
                                <div className={`w-7 h-7 rounded-full ${avatarColors[tt.color]} flex items-center justify-center text-white text-xs font-bold`}>
                                    {tt.avatar}
                                </div>
                                <div className="text-xs font-semibold text-gray-900 dark:text-white truncate">{tt.name.split(" ")[0]}</div>
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-500 truncate">{tt.role}</div>
                        </button>
                    ))}
                </div>
            </div>
        </section>
    )
}
