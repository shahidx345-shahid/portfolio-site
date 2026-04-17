"use client"

import { useRef, useEffect, useState } from "react"
import { motion, useInView } from "framer-motion"
import { ShieldCheck, Clock, Users, TrendingUp, Award, HeartHandshake } from "lucide-react"

const stats = [
    { value: 10, suffix: "+", label: "Projects Delivered", icon: Award, color: "text-emerald-400", bg: "bg-emerald-500/10" },
    { value: 10, suffix: "K+", label: "Active Users Served", icon: Users, color: "text-cyan-400", bg: "bg-cyan-500/10" },
    { value: 95, suffix: "%", label: "Client Satisfaction", icon: HeartHandshake, color: "text-violet-400", bg: "bg-violet-500/10" },
    { value: 99.9, suffix: "%", label: "Uptime Maintained", icon: ShieldCheck, color: "text-amber-400", bg: "bg-amber-500/10" },
]

const reasons = [
    {
        icon: Clock,
        title: "On-Time Delivery",
        description:
            "I respect your deadlines. Every milestone is planned, tracked, and delivered on schedule — no excuses, no delays.",
        color: "emerald",
    },
    {
        icon: ShieldCheck,
        title: "Secure by Design",
        description:
            "Security isn't an afterthought. From JWT auth to Stripe PCI compliance, your app is protected from day one.",
        color: "cyan",
    },
    {
        icon: TrendingUp,
        title: "Performance First",
        description:
            "Reduced API response times by 200ms, boosted page speeds by 40% via SSR — I obsess over performance metrics.",
        color: "violet",
    },
    {
        icon: HeartHandshake,
        title: "Long-Term Partnership",
        description:
            "I don't just ship and disappear. 95% client satisfaction rate built on ongoing support, documentation, and maintenance.",
        color: "amber",
    },
]

function CountUp({ target, suffix, duration = 2000 }: { target: number; suffix: string; duration?: number }) {
    const [count, setCount] = useState(0)
    const ref = useRef(null)
    const inView = useInView(ref, { once: true })

    useEffect(() => {
        if (!inView) return
        const startTime = performance.now()
        const tick = (now: number) => {
            const elapsed = now - startTime
            const progress = Math.min(elapsed / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setCount(parseFloat((eased * target).toFixed(target % 1 !== 0 ? 1 : 0)))
            if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
    }, [inView, target, duration])

    const colorMap: Record<string, string> = {
        "text-emerald-400": "text-emerald-400",
        "text-cyan-400": "text-cyan-400",
        "text-violet-400": "text-violet-400",
        "text-amber-400": "text-amber-400",
    }

    return <span ref={ref}>{count}</span>
}

export default function WhyChooseMeSection() {
    const titleRef = useRef(null)
    const titleInView = useInView(titleRef, { once: true })

    const colorMap: Record<string, string> = {
        emerald: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
        cyan: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
        violet: "text-violet-400 bg-violet-500/10 border-violet-500/20",
        amber: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    }
    const iconColorMap: Record<string, string> = {
        emerald: "text-emerald-400",
        cyan: "text-cyan-400",
        violet: "text-violet-400",
        amber: "text-amber-400",
    }

    return (
        <section id="why-choose-me" className="relative py-16 sm:py-20 md:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
            {/* Ambient */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-500/3 to-transparent pointer-events-none" />
            <div className="absolute top-1/4 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <motion.div
                    ref={titleRef}
                    initial={{ opacity: 0, y: 40 }}
                    animate={titleInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="text-center mb-10 sm:mb-14"
                >
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <span className="h-px w-10 bg-gradient-to-r from-transparent to-cyan-400/60" />
                        <span className="text-cyan-400 text-sm font-semibold uppercase tracking-widest">Why Work With Me</span>
                        <span className="h-px w-10 bg-gradient-to-l from-transparent to-cyan-400/60" />
                    </div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3 sm:mb-4">
                        Results You Can{" "}
                        <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-violet-400 bg-clip-text text-transparent">
                            Measure & Trust
                        </span>
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto text-base">
                        I don't just write code — I deliver outcomes. Every project is backed by proven engineering practices and a
                        commitment to your business growth.
                    </p>
                </motion.div>

                {/* Stats Row */}
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-10 sm:mb-16">
                    {stats.map((stat, i) => {
                        const Icon = stat.icon
                        return (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1, type: "spring", stiffness: 100 }}
                                className="text-center p-4 sm:p-5 rounded-2xl border border-white/10 relative overflow-hidden group hover:border-white/20 transition-colors"
                                style={{
                                    background: "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)",
                                    backdropFilter: "blur(16px)",
                                    WebkitBackdropFilter: "blur(16px)",
                                }}
                            >
                                <div className={`w-10 h-10 mx-auto rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
                                    <Icon className={`w-5 h-5 ${stat.color}`} />
                                </div>
                                <div className={`text-3xl font-bold ${stat.color} mb-1`}>
                                    <CountUp target={stat.value} suffix={stat.suffix} />
                                    {stat.suffix}
                                </div>
                                <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">{stat.label}</div>
                            </motion.div>
                        )
                    })}
                </div>

                {/* Reasons Grid */}
                <div className="grid md:grid-cols-2 gap-3 sm:gap-5">
                    {reasons.map((reason, i) => {
                        const Icon = reason.icon
                        return (
                            <motion.div
                                key={reason.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-60px" }}
                                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                                className="flex gap-3 sm:gap-4 p-4 sm:p-5 rounded-2xl border border-gray-200 dark:border-white/10 hover:border-gray-300 dark:hover:border-white/20 transition-all duration-300 group"
                                style={{
                                    background: "var(--card-bg)",
                                    backdropFilter: "blur(12px)",
                                    WebkitBackdropFilter: "blur(12px)",
                                }}
                            >
                                <div className={`flex-shrink-0 w-11 h-11 rounded-xl ${colorMap[reason.color].split(" ").slice(1).join(" ")} border flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                                    <Icon className={`w-5 h-5 ${iconColorMap[reason.color]}`} />
                                </div>
                                <div>
                                    <h3 className={`font-bold mb-1 text-gray-900 dark:text-white text-base group-hover:${iconColorMap[reason.color]} transition-colors`}>
                                        {reason.title}
                                    </h3>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{reason.description}</p>
                                </div>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
