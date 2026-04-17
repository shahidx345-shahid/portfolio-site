"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import {
    Globe,
    Smartphone,
    Zap,
    CreditCard,
    Database,
    BarChart3,
    ArrowRight,
    CheckCircle2,
} from "lucide-react"

const services = [
    {
        icon: Globe,
        title: "Full Stack Web Development",
        description:
            "End-to-end web applications built with the MERN/Next.js stack. From pixel-perfect UIs to scalable server-side logic and REST APIs.",
        perks: ["React.js / Next.js Frontend", "Node.js + Express.js APIs", "MongoDB Database Design", "SSR & SEO Optimization"],
        gradient: "from-emerald-500/20 via-emerald-500/5 to-transparent",
        iconColor: "text-emerald-400",
        iconBg: "bg-emerald-500/10",
        border: "hover:border-emerald-500/40",
        tag: "Most Popular",
        tagColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    },
    {
        icon: Smartphone,
        title: "Mobile App Development",
        description:
            "Cross-platform mobile apps using Flutter & Dart with native Android support via Kotlin. Firebase real-time syncing and push notifications.",
        perks: ["Flutter & Dart (iOS + Android)", "Kotlin Native Android", "Firebase Auth & Firestore", "Real-time Push Notifications"],
        gradient: "from-cyan-500/20 via-cyan-500/5 to-transparent",
        iconColor: "text-cyan-400",
        iconBg: "bg-cyan-500/10",
        border: "hover:border-cyan-500/40",
        tag: "In Demand",
        tagColor: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    },
    {
        icon: CreditCard,
        title: "Payment Gateway Integration",
        description:
            "Secure, reliable payment systems using Stripe and local payment gateways. Automated invoicing, subscriptions, and transaction management.",
        perks: ["Stripe Integration", "Local Payment Gateways", "Automated Invoicing", "Secure Transaction Flow"],
        gradient: "from-violet-500/20 via-violet-500/5 to-transparent",
        iconColor: "text-violet-400",
        iconBg: "bg-violet-500/10",
        border: "hover:border-violet-500/40",
        tag: "Specialized",
        tagColor: "bg-violet-500/10 text-violet-400 border-violet-500/20",
    },
    {
        icon: Zap,
        title: "API Design & Development",
        description:
            "High-performance, well-documented RESTful APIs capable of handling complex data flows between web and mobile platforms at scale.",
        perks: ["RESTful API Architecture", "MongoDB Query Optimization", "Rate Limiting & Security", "Comprehensive API Docs"],
        gradient: "from-amber-500/20 via-amber-500/5 to-transparent",
        iconColor: "text-amber-400",
        iconBg: "bg-amber-500/10",
        border: "hover:border-amber-500/40",
        tag: "Core Skill",
        tagColor: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    },
    {
        icon: Database,
        title: "Firebase & Cloud Solutions",
        description:
            "Real-time databases, authentication, cloud functions, and hosting on Firebase. Scalable cloud architecture for modern applications.",
        perks: ["Firebase Auth & Firestore", "Cloud Functions", "Real-time Data Sync", "Vercel / Cloud Hosting"],
        gradient: "from-orange-500/20 via-orange-500/5 to-transparent",
        iconColor: "text-orange-400",
        iconBg: "bg-orange-500/10",
        border: "hover:border-orange-500/40",
        tag: "Cloud Native",
        tagColor: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    },
    {
        icon: BarChart3,
        title: "Performance Optimization",
        description:
            "Audit and optimize existing web/mobile apps. API response time reduction, SSR implementation, MongoDB indexing, and zero-downtime deployments.",
        perks: ["API Response Time -200ms", "Next.js SSR +40% Speed", "MongoDB Indexing", "99.9% Uptime Deployments"],
        gradient: "from-pink-500/20 via-pink-500/5 to-transparent",
        iconColor: "text-pink-400",
        iconBg: "bg-pink-500/10",
        border: "hover:border-pink-500/40",
        tag: "Results-Driven",
        tagColor: "bg-pink-500/10 text-pink-400 border-pink-500/20",
    },
]

export default function ServicesSection() {
    const titleRef = useRef(null)
    const titleInView = useInView(titleRef, { once: true })

    return (
        <section id="services" className="relative py-16 sm:py-20 md:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
            {/* Ambient blobs */}
            <div className="absolute top-10 right-20 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-10 left-20 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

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
                        <span className="h-px w-10 bg-gradient-to-r from-transparent to-emerald-400/60" />
                        <span className="text-emerald-400 text-xs sm:text-sm font-semibold uppercase tracking-widest">What I Offer</span>
                        <span className="h-px w-10 bg-gradient-to-l from-transparent to-emerald-400/60" />
                    </div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3 sm:mb-4">
                        Services Built to{" "}
                        <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent">
                            Grow Your Business
                        </span>
                    </h2>
                    <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
                        From concept to deployment — full-stack web and mobile solutions that are fast, secure, scalable, and revenue-ready.
                    </p>
                </motion.div>

                {/* Service Cards Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
                    {services.map((service, index) => {
                        const Icon = service.icon
                        return (
                            <motion.div
                                key={service.title}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-60px" }}
                                transition={{ duration: 0.5, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
                                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                                className={`group relative rounded-2xl border border-gray-200 dark:border-white/10 ${service.border} transition-all duration-300 overflow-hidden cursor-default`}
                                style={{
                                    background: "var(--card-bg)",
                                    backdropFilter: "blur(16px)",
                                    WebkitBackdropFilter: "blur(16px)",
                                }}
                            >
                                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

                                <div className="relative p-4 sm:p-6">
                                    <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full border mb-3 sm:mb-4 ${service.tagColor}`}>
                                        {service.tag}
                                    </span>

                                    <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl ${service.iconBg} flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300`}>
                                        <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${service.iconColor}`} />
                                    </div>

                                    <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-2 sm:mb-3 group-hover:text-emerald-500 dark:group-hover:text-emerald-300 transition-colors">
                                        {service.title}
                                    </h3>

                                    <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-4 sm:mb-5">
                                        {service.description}
                                    </p>

                                    <ul className="space-y-1.5 sm:space-y-2">
                                        {service.perks.map((perk) => (
                                            <li key={perk} className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                                                <CheckCircle2 className={`w-3.5 h-3.5 flex-shrink-0 ${service.iconColor}`} />
                                                {perk}
                                            </li>
                                        ))}
                                    </ul>

                                    <div className={`flex items-center gap-1 mt-4 sm:mt-5 text-xs font-semibold ${service.iconColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}>
                                        Get a Quote <ArrowRight className="w-3.5 h-3.5" />
                                    </div>
                                </div>
                            </motion.div>
                        )
                    })}
                </div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="text-center mt-10 sm:mt-12"
                >
                    <p className="text-gray-500 dark:text-gray-400 text-sm">
                        Don&apos;t see exactly what you need?{" "}
                        <a href="#contact" className="text-emerald-400 hover:text-emerald-300 font-semibold underline underline-offset-2">
                            Let&apos;s talk
                        </a>{" "}
                        — I tailor every solution to your exact requirements.
                    </p>
                </motion.div>
            </div>
        </section>
    )
}
