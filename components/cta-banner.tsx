"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { ArrowRight, Sparkles, MessageSquare } from "lucide-react"

export default function CTABanner() {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: "-100px" })

    return (
        <section className="relative py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
            {/* Animated gradient background */}
            <motion.div
                ref={ref}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="cta-dark-card max-w-5xl mx-auto relative rounded-3xl overflow-hidden bg-slate-900"
            >
                {/* Background glow layers — always dark, this section is intentionally dark */}
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/40 via-slate-900 to-violet-600/40" />
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            "linear-gradient(135deg, rgba(16,185,129,0.15) 0%, rgba(6,182,212,0.1) 50%, rgba(139,92,246,0.15) 100%)",
                        backdropFilter: "blur(40px)",
                        WebkitBackdropFilter: "blur(40px)",
                    }}
                />
                <div className="absolute inset-0 border border-white/10 rounded-3xl" />

                {/* Floating orbs */}
                <div className="absolute -top-12 -left-12 w-48 h-48 bg-emerald-500/20 rounded-full blur-3xl animate-pulse" />
                <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-violet-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl" />

                {/* Grid pattern overlay */}
                <div
                    className="absolute inset-0 opacity-5"
                    style={{
                        backgroundImage: `linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)`,
                        backgroundSize: "32px 32px",
                    }}
                />

                {/* Content */}
                <div className="relative z-10 py-10 sm:py-14 px-5 sm:px-8 md:px-12 text-center">
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.2 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 text-emerald-300 text-sm font-semibold mb-6"
                    >
                        <Sparkles className="w-4 h-4" />
                        Available for New Projects
                    </motion.div>

                    {/* Headline */}
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.3 }}
                        className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 leading-tight"
                    >
                        Have an Idea?
                        <br />
                        <span className="bg-gradient-to-r from-emerald-300 via-cyan-300 to-violet-300 bg-clip-text text-transparent">
                            Let&apos;s Build It Together.
                        </span>
                    </motion.h2>

                    {/* Subtext */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.4 }}
                        className="text-sm sm:text-base md:text-lg text-gray-300 max-w-xl mx-auto mb-8 sm:mb-10 leading-relaxed"
                    >
                        From MVP to full-scale production — I help founders, businesses, and startups turn ideas into{" "}
                        <span className="text-emerald-300 font-semibold">revenue-generating software</span>. Fast. Secure. Scalable.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.5 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                    >
                        <a
                            href="#contact"
                            className="group inline-flex items-center gap-2 sm:gap-2.5 px-6 sm:px-8 py-3 sm:py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold text-sm sm:text-base shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:scale-105 active:scale-100 transition-all duration-200 w-full sm:w-auto justify-center"
                        >
                            <MessageSquare className="w-5 h-5" />
                            Start a Conversation
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </a>

                        <a
                            href="#projects"
                            className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded-xl border border-white/20 bg-white/5 text-white font-semibold text-sm sm:text-base hover:bg-white/10 hover:border-white/30 transition-all duration-200 hover:scale-105 active:scale-100 w-full sm:w-auto justify-center"
                        >
                            View My Work
                        </a>
                    </motion.div>

                    {/* Quick stats inline */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={inView ? { opacity: 1 } : {}}
                        transition={{ delay: 0.7 }}
                        className="flex flex-wrap justify-center gap-3 sm:gap-6 mt-8 sm:mt-10 text-xs sm:text-sm text-gray-400"
                    >
                        {["✅ Free Initial Consultation", "⚡ Fast Turnaround", "🔒 NDA Available", "🌍 Remote Worldwide"].map((item) => (
                            <span key={item}>{item}</span>
                        ))}
                    </motion.div>
                </div>
            </motion.div>
        </section>
    )
}
