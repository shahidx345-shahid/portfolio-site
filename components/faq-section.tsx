"use client"

import { useRef, useState } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { ChevronDown } from "lucide-react"

const faqs = [
    {
        category: "Working With Me",
        color: "emerald",
        items: [
            {
                q: "How do I get started on a project with you?",
                a: "Simple — just reach out via the contact form or email me at shahidx345@gmail.com. We'll schedule a free 30-minute discovery call to understand your requirements, after which I'll send you a detailed proposal with scope, timeline, and pricing. No commitment required for the initial call.",
            },
            {
                q: "Do you work with international clients?",
                a: "Absolutely. I work with clients across the UK, UAE, USA, and beyond — fully remote. I communicate via WhatsApp, Slack, email, or whatever platform you prefer. Time zone differences are managed with async updates and scheduled check-ins.",
            },
            {
                q: "What information do you need to give me a quote?",
                a: "The more detail the better — but at minimum, I need to understand: (1) what the product does, (2) who uses it, (3) your rough deadline, and (4) any existing designs or codebase. A rough idea of budget also helps me tailor the right solution.",
            },
            {
                q: "Do you sign NDAs or contracts?",
                a: "Yes, always. A written contract is standard for every project, outlining deliverables, milestones, payment schedule, and IP ownership. NDA is available on request before any discussion of sensitive business details.",
            },
        ],
    },
    {
        category: "Tech & Delivery",
        color: "cyan",
        items: [
            {
                q: "What technologies do you specialize in?",
                a: "My core stack is React.js / Next.js (frontend), Node.js + Express.js (backend), MongoDB (database), and Firebase for real-time/auth. For mobile, I build with Flutter & Dart (cross-platform) and Kotlin (native Android). I also specialize in Stripe and local payment gateway integrations.",
            },
            {
                q: "Will I own the source code after the project is done?",
                a: "100%. Once full payment is received, all source code, assets, and deployment configurations are yours entirely. I provide the GitHub repository, documentation, and a handover walkthrough. No hidden license fees, ever.",
            },
            {
                q: "How do you handle project delays or scope changes?",
                a: "Scope changes are documented in writing and agreed upon before any work begins. If a change affects the timeline or cost, you'll know upfront. I don't silently overrun budgets. Any delay from my end comes with immediate communication and a revised plan.",
            },
            {
                q: "Do you provide post-launch support?",
                a: "Yes. Every project includes 2 weeks of free post-launch support for bug fixes and minor adjustments. Beyond that, I offer flexible maintenance retainers — hourly, weekly, or monthly — depending on your needs.",
            },
        ],
    },
    {
        category: "Pricing & Payments",
        color: "violet",
        items: [
            {
                q: "How much does a typical project cost?",
                a: "It depends on scope, but here are rough benchmarks: a landing page/portfolio starts from $150–$300, a full web application (MERN stack) typically ranges $500–2,000, and a mobile app (Flutter) starts from $700. I always provide a fixed price quote before starting — no hourly billing surprises.",
            },
            {
                q: "What payment methods do you accept?",
                a: "I accept bank transfer, Wise, PayPal, and crypto (USDT/BTC) for international clients. For local Pakistani clients, Easypaisa and bank transfer are available. I typically work on a 50% upfront, 50% on delivery basis for new clients.",
            },
        ],
    },
]

const categoryColors: Record<string, { text: string; border: string; bg: string; dot: string }> = {
    emerald: {
        text: "text-emerald-400",
        border: "border-emerald-500/30",
        bg: "bg-emerald-500/5",
        dot: "bg-emerald-400",
    },
    cyan: {
        text: "text-cyan-400",
        border: "border-cyan-500/30",
        bg: "bg-cyan-500/5",
        dot: "bg-cyan-400",
    },
    violet: {
        text: "text-violet-400",
        border: "border-violet-500/30",
        bg: "bg-violet-500/5",
        dot: "bg-violet-400",
    },
}

function FAQItem({ q, a, color }: { q: string; a: string; color: string }) {
    const [open, setOpen] = useState(false)
    const c = categoryColors[color]

    return (
        <motion.div
            layout
            className={`rounded-xl border ${open ? c.border : "border-gray-200 dark:border-white/10"} overflow-hidden transition-colors duration-300`}
            style={{
                background: open
                    ? `linear-gradient(135deg, var(--card-bg) 0%, var(--card-bg-subtle) 100%)`
                    : `var(--card-bg-subtle)`,
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
            }}
        >
            <button
                onClick={() => setOpen(!open)}
                className="w-full flex items-center justify-between gap-4 p-5 text-left group"
            >
                <span className={`font-semibold text-sm sm:text-base text-gray-800 dark:text-gray-100 group-hover:${c.text} transition-colors leading-snug`}>
                    {q}
                </span>
                <motion.div
                    animate={{ rotate: open ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className={`flex-shrink-0 w-7 h-7 rounded-full ${open ? c.bg : "bg-white/5"} border ${open ? c.border : "border-white/10"} flex items-center justify-center transition-all`}
                >
                    <ChevronDown className={`w-4 h-4 ${open ? c.text : "text-gray-400"}`} />
                </motion.div>
            </button>

            <AnimatePresence initial={false}>
                {open && (
                    <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <div className={`px-5 pb-5 text-sm text-gray-500 dark:text-gray-400 leading-relaxed border-t ${c.border} pt-4`}>
                            {a}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    )
}

export default function FAQSection() {
    const titleRef = useRef(null)
    const titleInView = useInView(titleRef, { once: true })

    return (
        <section id="faq" className="relative py-16 sm:py-20 md:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
            {/* Ambient */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-48 bg-gradient-to-r from-emerald-500/5 via-cyan-500/5 to-violet-500/5 blur-3xl pointer-events-none" />

            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <motion.div
                    ref={titleRef}
                    initial={{ opacity: 0, y: 30 }}
                    animate={titleInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-14"
                >
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <span className="h-px w-10 bg-gradient-to-r from-transparent to-amber-400/60" />
                        <span className="text-amber-400 text-sm font-semibold uppercase tracking-widest">Common Questions</span>
                        <span className="h-px w-10 bg-gradient-to-l from-transparent to-amber-400/60" />
                    </div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3 sm:mb-4">
                        Everything You Need to Know{" "}
                        <span className="bg-gradient-to-r from-amber-400 via-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                            Before Hiring Me
                        </span>
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
                        Transparent answers to the questions every client asks. Still have something on your mind?{" "}
                        <a href="#contact" className="text-emerald-400 hover:underline font-medium">
                            Just ask me directly.
                        </a>
                    </p>
                </motion.div>

                {/* FAQ Groups */}
                <div className="space-y-10">
                    {faqs.map((group, gi) => {
                        const c = categoryColors[group.color]
                        return (
                            <motion.div
                                key={group.category}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-60px" }}
                                transition={{ duration: 0.5, delay: gi * 0.1 }}
                            >
                                {/* Category label */}
                                <div className="flex items-center gap-3 mb-4">
                                    <div className={`w-2 h-2 rounded-full ${c.dot}`} />
                                    <span className={`text-sm font-bold uppercase tracking-widest ${c.text}`}>{group.category}</span>
                                    <div className="flex-1 h-px bg-white/5" />
                                </div>

                                {/* Items */}
                                <div className="space-y-3">
                                    {group.items.map((item, ii) => (
                                        <motion.div
                                            key={ii}
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: gi * 0.1 + ii * 0.06 }}
                                        >
                                            <FAQItem q={item.q} a={item.a} color={group.color} />
                                        </motion.div>
                                    ))}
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
                    transition={{ delay: 0.4 }}
                    className="mt-10 sm:mt-12 text-center p-6 sm:p-8 rounded-2xl border border-white/10"
                    style={{
                        background: `var(--card-bg)`,
                        backdropFilter: "blur(12px)",
                        WebkitBackdropFilter: "blur(12px)",
                    }}
                >
                    <div className="text-2xl mb-2">💬</div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Still have a question?</h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mb-5">
                        I typically respond within <span className="text-emerald-400 font-semibold">24 hours</span>. No question is
                        too small.
                    </p>
                    <a
                        href="#contact"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-semibold text-sm hover:opacity-90 hover:scale-105 transition-all"
                    >
                        Ask Me Anything →
                    </a>
                </motion.div>
            </div>
        </section>
    )
}
