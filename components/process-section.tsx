"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import {
    Search,
    Lightbulb,
    Code2,
    FlaskConical,
    Rocket,
    CheckCircle2,
} from "lucide-react"

const steps = [
    {
        number: "01",
        icon: Search,
        title: "Discovery & Requirements",
        subtitle: "Free Consultation",
        description:
            "We start with a detailed call to understand your goals, target users, and technical needs. I ask the right questions to uncover exactly what your product must do — and what it doesn't need.",
        deliverables: ["Project scope document", "Feature priority list", "Tech stack recommendation", "Timeline estimate"],
        color: "emerald",
        gradient: "from-emerald-500/20 to-emerald-500/5",
        iconBg: "bg-emerald-500/10",
        iconColor: "text-emerald-400",
        border: "border-emerald-500/30",
        numberColor: "text-emerald-400/20",
        duration: "Day 1",
    },
    {
        number: "02",
        icon: Lightbulb,
        title: "Architecture & Planning",
        subtitle: "Blueprint Phase",
        description:
            "Before writing a single line of code, I architect the full system — database schema, API structure, authentication flow, and deployment strategy. No surprises later.",
        deliverables: ["System architecture diagram", "Database schema", "API endpoint map", "Milestone breakdown"],
        color: "cyan",
        gradient: "from-cyan-500/20 to-cyan-500/5",
        iconBg: "bg-cyan-500/10",
        iconColor: "text-cyan-400",
        border: "border-cyan-500/30",
        numberColor: "text-cyan-400/20",
        duration: "Day 2–3",
    },
    {
        number: "03",
        icon: Code2,
        title: "Development & Iteration",
        subtitle: "Build Phase",
        description:
            "I build in focused sprints with regular progress updates. You see real working features every few days — no black box development. Code is clean, commented, and version-controlled on GitHub.",
        deliverables: ["Working feature demos", "GitHub repository access", "Daily/weekly progress updates", "Clean, documented code"],
        color: "violet",
        gradient: "from-violet-500/20 to-violet-500/5",
        iconBg: "bg-violet-500/10",
        iconColor: "text-violet-400",
        border: "border-violet-500/30",
        numberColor: "text-violet-400/20",
        duration: "Ongoing",
    },
    {
        number: "04",
        icon: FlaskConical,
        title: "Testing & Quality Assurance",
        subtitle: "Zero-Bug Commitment",
        description:
            "Every feature is tested across devices, browsers, and edge cases before it reaches you. API endpoints are stress-tested, payment flows are sandbox-verified, and UI is reviewed for responsiveness.",
        deliverables: ["Cross-browser testing", "Mobile responsiveness", "Payment sandbox testing", "Performance audit"],
        color: "amber",
        gradient: "from-amber-500/20 to-amber-500/5",
        iconBg: "bg-amber-500/10",
        iconColor: "text-amber-400",
        border: "border-amber-500/30",
        numberColor: "text-amber-400/20",
        duration: "Pre-launch",
    },
    {
        number: "05",
        icon: Rocket,
        title: "Deployment & Handover",
        subtitle: "Go Live + Support",
        description:
            "Zero-downtime deployment on Vercel, Firebase, or your preferred host. You receive full source code, documentation, and a handover walkthrough. I remain available for 2 weeks post-launch support.",
        deliverables: ["Production deployment", "Full source code + docs", "Admin walkthrough video", "2-week post-launch support"],
        color: "pink",
        gradient: "from-pink-500/20 to-pink-500/5",
        iconBg: "bg-pink-500/10",
        iconColor: "text-pink-400",
        border: "border-pink-500/30",
        numberColor: "text-pink-400/20",
        duration: "Launch Day",
    },
]

const colorClasses: Record<string, string> = {
    emerald: "text-emerald-400",
    cyan: "text-cyan-400",
    violet: "text-violet-400",
    amber: "text-amber-400",
    pink: "text-pink-400",
}

export default function ProcessSection() {
    const titleRef = useRef(null)
    const titleInView = useInView(titleRef, { once: true })

    return (
        <section id="process" className="relative py-20 sm:py-24 md:py-28 px-6 sm:px-8 overflow-hidden">
            {/* Ambient blobs */}
            <div className="absolute top-20 left-10 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <motion.div
                    ref={titleRef}
                    initial={{ opacity: 0, y: 40 }}
                    animate={titleInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="text-center mb-16"
                >
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <span className="h-px w-10 bg-gradient-to-r from-transparent to-violet-400/60" />
                        <span className="text-violet-400 text-sm font-semibold uppercase tracking-widest">Transparent Process</span>
                        <span className="h-px w-10 bg-gradient-to-l from-transparent to-violet-400/60" />
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                        How We&apos;ll Build{" "}
                        <span className="bg-gradient-to-r from-violet-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                            Your Product Together
                        </span>
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto text-base">
                        No surprises. No scope creep. Every project follows a structured, transparent workflow — so you always know
                        what's happening, when it&apos;s happening, and why.
                    </p>
                </motion.div>

                {/* Steps */}
                <div className="relative">
                    {/* Vertical connecting line — lg+ only */}
                    <div className="absolute left-5 lg:left-1/2 top-8 bottom-8 w-px bg-gradient-to-b from-emerald-500/40 via-violet-500/40 to-pink-500/40 hidden sm:block lg:-translate-x-px" />

                    <div className="space-y-6 md:space-y-0">
                        {steps.map((step, index) => {
                            const Icon = step.icon
                            const isEven = index % 2 === 0

                            return (
                                <motion.div
                                    key={step.number}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    transition={{ duration: 0.55, delay: index * 0.09, ease: [0.22, 1, 0.36, 1] }}
                                    className={`relative flex gap-4 sm:gap-6 lg:gap-0 lg:items-center mb-6 lg:mb-12 ${!isEven ? "lg:flex-row-reverse" : ""
                                        }`}
                                >
                                    {/* Mobile step number dot */}
                                    <div className="flex-shrink-0 lg:hidden">
                                        <div className={`w-10 h-10 rounded-full ${step.iconBg} border-2 ${step.border} flex items-center justify-center z-10 relative`}>
                                            <Icon className={`w-5 h-5 ${colorClasses[step.color]}`} />
                                        </div>
                                    </div>

                                    {/* Card */}
                                    <div className={`flex-1 min-w-0 lg:flex-none lg:w-[calc(50%-3.5rem)] ${isEven ? "lg:pr-10" : "lg:pl-10"
                                        }`}>
                                        <div
                                            className={`relative rounded-2xl border ${step.border} p-4 sm:p-6 hover:border-opacity-60 transition-all duration-300 hover:-translate-y-1 group`}
                                            style={{
                                                background: "var(--card-bg)",
                                                backdropFilter: "blur(16px)",
                                                WebkitBackdropFilter: "blur(16px)",
                                            }}
                                        >
                                            {/* Watermark number */}
                                            <span className={`absolute top-3 right-4 text-5xl sm:text-6xl font-black ${step.numberColor} select-none pointer-events-none leading-none`}>
                                                {step.number}
                                            </span>

                                            {/* Duration badge */}
                                            <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full border ${step.border} ${step.iconBg} ${colorClasses[step.color]} mb-3`}>
                                                ⏱ {step.duration}
                                            </span>

                                            <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 dark:text-white mb-1">
                                                {step.title}
                                            </h3>
                                            <p className={`text-xs sm:text-sm font-semibold ${colorClasses[step.color]} mb-2 sm:mb-3`}>{step.subtitle}</p>

                                            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-3 sm:mb-4">{step.description}</p>

                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                                                {step.deliverables.map((d) => (
                                                    <div key={d} className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                                                        <CheckCircle2 className={`w-3.5 h-3.5 flex-shrink-0 ${colorClasses[step.color]}`} />
                                                        <span className="truncate">{d}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Center icon — lg only */}
                                    <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 z-10">
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            whileInView={{ scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.09 + 0.25, type: "spring", stiffness: 200 }}
                                            className={`w-14 h-14 rounded-full ${step.iconBg} border-2 ${step.border} flex items-center justify-center shadow-lg`}
                                        >
                                            <Icon className={`w-6 h-6 ${colorClasses[step.color]}`} />
                                        </motion.div>
                                    </div>

                                    {/* Spacer for alternating */}
                                    <div className="hidden lg:block flex-1" />
                                </motion.div>
                            )
                        })}
                    </div>
                </div>

                {/* Bottom note */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="mt-8 text-center p-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/5"
                >
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                        🔐 <strong className="text-gray-900 dark:text-white">NDA available</strong> on request &nbsp;·&nbsp;
                        📄 <strong className="text-gray-900 dark:text-white">Written contracts</strong> for all projects &nbsp;·&nbsp;
                        💬 <strong className="text-gray-900 dark:text-white">24h response</strong> guaranteed
                    </p>
                </motion.div>
            </div>
        </section>
    )
}
