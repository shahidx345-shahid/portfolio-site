"use client"

import { motion } from "framer-motion"
import { Circle } from "lucide-react"

export default function AvailabilityBadge() {
    return (
        <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-500/5 backdrop-blur-sm mb-5 group cursor-default select-none"
        >
            {/* Animated pulse dot */}
            <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
            </span>
            <span className="text-sm font-semibold text-emerald-300">
                Available for new projects
            </span>
            <span className="hidden sm:inline text-xs text-emerald-400/60 font-medium border-l border-emerald-500/20 pl-2.5">
                24h response
            </span>
        </motion.div>
    )
}
