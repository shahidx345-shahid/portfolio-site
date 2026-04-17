"use client"

import { useRef, useState } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { Briefcase, ChevronDown, Calendar, MapPin } from "lucide-react"

const experiences = [
    {
        id: 1,
        role: "Software Engineer (Full Stack & Mobile)",
        company: "FA Tech Solutions",
        location: "Faisalabad",
        period: "2025 – Present",
        color: "emerald",
        gradient: "from-emerald-500/20 to-cyan-500/10",
        border: "border-emerald-500/30",
        glow: "shadow-emerald-500/20",
        dot: "bg-emerald-400",
        achievements: [
            "Architected high-performance RESTful APIs — designed and deployed custom API structures to manage complex data flow between web and mobile platforms.",
            "Integrated secure multi-channel payment systems — implemented Stripe and local payment gateways, ensuring secure transactions and automated invoicing for clients.",
            "Developed feature-rich Flutter applications — built cross-platform mobile apps using Flutter and Kotlin, leveraging Firebase for real-time notifications and data syncing.",
            "Maintained apps for 10,000+ users — managed full-stack applications with 99.9% uptime, ensuring a seamless experience for a large active user base.",
        ],
        tags: ["Next.js", "Node.js", "Flutter", "Kotlin", "Firebase", "Stripe", "MongoDB"],
    },
    {
        id: 2,
        role: "Full Stack Developer",
        company: "Nexium",
        location: "Lahore",
        period: "2024 – 2025",
        color: "cyan",
        gradient: "from-cyan-500/20 to-blue-500/10",
        border: "border-cyan-500/30",
        glow: "shadow-cyan-500/20",
        dot: "bg-cyan-400",
        achievements: [
            "Reduced API response times significantly — optimized MongoDB queries and indexing, which lowered response times by 200ms and improved data efficiency.",
            "Boosted performance using Next.js optimization — implemented server-side rendering (SSR) that increased initial page load speeds by 40% and enhanced SEO.",
        ],
        tags: ["React.js", "Next.js", "Node.js", "MongoDB", "Express.js", "REST API"],
    },
    {
        id: 3,
        role: "Full Stack Developer",
        company: "Freelance",
        location: "Remote",
        period: "2024 – Present",
        color: "violet",
        gradient: "from-violet-500/20 to-purple-500/10",
        border: "border-violet-500/30",
        glow: "shadow-violet-500/20",
        dot: "bg-violet-400",
        achievements: [
            "Delivered 10+ custom full-stack projects — completed diverse client projects featuring custom REST APIs, responsive UI/UX, and email authentication.",
            "Improved data processing speed by 45% — deployed applications via Vercel with near-zero downtime, significantly boosting backend logic performance.",
            "Maintained 95% client satisfaction rate — conducted thorough requirement analysis and technical documentation to ensure long-term project success and maintenance.",
        ],
        tags: ["React.js", "Node.js", "MongoDB", "Vercel", "REST API", "Firebase"],
    },
]

type ExperienceCardProps = {
    exp: (typeof experiences)[0]
    index: number
    isLast: boolean
}

function ExperienceCard({ exp, index, isLast }: ExperienceCardProps) {
    const [expanded, setExpanded] = useState(index === 0)
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-80px 0px" })

    const colorMap: Record<string, string> = {
        emerald: "text-emerald-400",
        cyan: "text-cyan-400",
        violet: "text-violet-400",
    }
    const tagColorMap: Record<string, string> = {
        emerald: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border-emerald-500/20",
        cyan: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-300 border-cyan-500/20",
        violet: "bg-violet-500/10 text-violet-600 dark:text-violet-300 border-violet-500/20",
    }
    const dotGlowMap: Record<string, string> = {
        emerald: "shadow-emerald-400/60",
        cyan: "shadow-cyan-400/60",
        violet: "shadow-violet-400/60",
    }

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex gap-3 sm:gap-6"
        >
            {/* Timeline line + dot */}
            <div className="flex flex-col items-center flex-shrink-0">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : { scale: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.15 + 0.3 }}
                    className={`w-4 h-4 rounded-full ${exp.dot} shadow-lg ${dotGlowMap[exp.color]} mt-5 z-10 ring-4 ring-black/20 dark:ring-white/10`}
                />
                {!isLast && (
                    <motion.div
                        initial={{ scaleY: 0 }}
                        animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
                        transition={{ duration: 0.8, delay: index * 0.15 + 0.5 }}
                        style={{ originY: 0 }}
                        className="w-px flex-1 bg-gradient-to-b from-gray-300 dark:from-white/20 to-transparent mt-2"
                    />
                )}
            </div>

            {/* Glass Card */}
            <div className={`flex-1 mb-8 rounded-2xl border ${exp.border} bg-gradient-to-br ${exp.gradient} backdrop-blur-xl shadow-xl ${exp.glow} overflow-hidden`}
                style={{
                    background: `var(--card-bg)`,
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                    borderColor: `var(--card-border)`,
                }}
            >
                {/* Inner gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${exp.gradient} opacity-40 pointer-events-none rounded-2xl`} />

                <div className="relative p-5 sm:p-6">
                    {/* Header */}
                    <button
                        onClick={() => setExpanded(!expanded)}
                        className="w-full flex items-start justify-between gap-4 text-left group"
                    >
                        <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                                <span className={`text-xs font-semibold uppercase tracking-widest ${colorMap[exp.color]} px-2 py-0.5 rounded-full border ${tagColorMap[exp.color]}`}>
                                    {exp.period}
                                </span>
                            </div>
                            <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mt-2 group-hover:text-emerald-500 dark:group-hover:text-emerald-300 transition-colors">
                                {exp.role}
                            </h3>
                            <div className="flex flex-wrap gap-4 mt-2">
                                <span className={`flex items-center gap-1.5 text-sm font-semibold ${colorMap[exp.color]}`}>
                                    <Briefcase className="w-3.5 h-3.5" />
                                    {exp.company}
                                </span>
                                <span className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400">
                                    <MapPin className="w-3.5 h-3.5" />
                                    {exp.location}
                                </span>
                            </div>
                        </div>

                        <motion.div
                            animate={{ rotate: expanded ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                            className="flex-shrink-0 mt-1 p-1.5 rounded-full bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/10 transition-colors"
                        >
                            <ChevronDown className={`w-4 h-4 ${colorMap[exp.color]}`} />
                        </motion.div>
                    </button>

                    {/* Achievements */}
                    <AnimatePresence initial={false}>
                        {expanded && (
                            <motion.div
                                key="content"
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                                className="overflow-hidden"
                            >
                                <ul className="mt-5 space-y-3 border-t border-gray-200 dark:border-white/10 pt-5">
                                    {exp.achievements.map((ach, i) => (
                                        <motion.li
                                            key={i}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: i * 0.07, duration: 0.4 }}
                                            className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-300 leading-relaxed"
                                        >
                                            <span className={`flex-shrink-0 w-1.5 h-1.5 rounded-full ${exp.dot} mt-2`} />
                                            {ach}
                                        </motion.li>
                                    ))}
                                </ul>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-gray-200 dark:border-white/10">
                                    {exp.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className={`text-xs px-2.5 py-1 rounded-full border font-medium ${tagColorMap[exp.color]}`}
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </motion.div>
    )
}

export default function ExperienceSection() {
    const titleRef = useRef(null)
    const titleInView = useInView(titleRef, { once: true })

    return (
        <section id="experience" className="relative py-16 sm:py-20 md:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
            {/* Ambient background blobs */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-20 right-10 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-violet-500/3 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-3xl mx-auto">
                {/* Section Header */}
                <motion.div
                    ref={titleRef}
                    initial={{ opacity: 0, y: 40 }}
                    animate={titleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="text-center mb-14"
                >
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <span className="h-px w-10 bg-gradient-to-r from-transparent to-emerald-400/60" />
                        <span className="flex items-center gap-2 text-emerald-400 text-sm font-semibold uppercase tracking-widest">
                            <Calendar className="w-4 h-4" />
                            Career Journey
                        </span>
                        <span className="h-px w-10 bg-gradient-to-l from-transparent to-emerald-400/60" />
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent">
                        Work Experience
                    </h2>
                    <p className="mt-3 text-gray-500 dark:text-gray-400 text-sm max-w-md mx-auto">
                        A track record of building scalable software, shipping impactful products, and growing fast.
                    </p>
                </motion.div>

                {/* Timeline */}
                <div className="relative">
                    {experiences.map((exp, index) => (
                        <ExperienceCard
                            key={exp.id}
                            exp={exp}
                            index={index}
                            isLast={index === experiences.length - 1}
                        />
                    ))}
                </div>

                {/* Stats row */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mt-4 grid grid-cols-3 gap-2 sm:gap-4"
                >
                    {[
                        { value: "3+", label: "Companies" },
                        { value: "10+", label: "Projects Delivered" },
                        { value: "10K+", label: "Users Served" },
                    ].map((stat, i) => (
                        <div
                            key={i}
                            className="text-center p-3 sm:p-4 rounded-2xl border border-gray-200 dark:border-white/10"
                            style={{
                                background: "var(--card-bg)",
                                backdropFilter: "blur(12px)",
                                WebkitBackdropFilter: "blur(12px)",
                            }}
                        >
                            <div className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                                {stat.value}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{stat.label}</div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
