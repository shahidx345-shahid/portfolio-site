"use client"

import { motion, AnimatePresence } from "framer-motion"
import { ExternalLink, Github, Code, Globe, ArrowUpRight } from "lucide-react"
import { useState } from "react"
import Card3D from "./animations/3d-card"

interface AnimatedProjectCardProps {
  title: string
  description: string
  tags: string[]
  demoUrl?: string
  githubUrl?: string
  index?: number
}

export default function AnimatedProjectCard({
  title,
  description,
  tags,
  demoUrl,
  githubUrl,
  index = 0,
}: AnimatedProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  // Predefined gradients for cards if no image is provided
  const gradients = [
    "from-emerald-500/20 via-emerald-500/5 to-transparent",
    "from-cyan-500/20 via-cyan-500/5 to-transparent",
    "from-purple-500/20 via-purple-500/5 to-transparent",
    "from-blue-500/20 via-blue-500/5 to-transparent",
    "from-rose-500/20 via-rose-500/5 to-transparent",
    "from-amber-500/20 via-amber-500/5 to-transparent",
  ]

  const cardGradient = gradients[index % gradients.length]

  return (
    <Card3D
      className="h-full"
      glareColor={index % 2 === 0 ? "rgba(16, 185, 129, 0.3)" : "rgba(6, 182, 212, 0.3)"}
    >
      <motion.div
        className="relative h-[400px] w-full rounded-2xl overflow-hidden glass border border-white/10 dark:border-white/5 flex flex-col group"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Background Visual */}
        <div className={`absolute inset-0 bg-gradient-to-br ${cardGradient} transition-all duration-500 group-hover:scale-110`}>
          <div className="absolute inset-0 flex items-center justify-center opacity-20 group-hover:opacity-40 transition-opacity">
            <Code size={120} className="text-white transform -rotate-12" />
          </div>
          
          {/* Animated Glow */}
          <div className="absolute -inset-[100%] group-hover:inset-0 opacity-0 group-hover:opacity-100 transition-all duration-1000 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.1),transparent_70%)] pointer-events-none" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 flex flex-col h-full p-6 justify-end">
          {/* Tags - Always Visible but animate on hover */}
          <div className="flex flex-wrap gap-2 mb-4">
            {tags.map((tag, i) => (
              <span
                key={tag}
                className="px-2 py-1 text-[10px] font-medium uppercase tracking-wider bg-white/5 backdrop-blur-md border border-white/10 rounded-md text-emerald-400 dark:text-emerald-300"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Title */}
          <h3 className="text-2xl font-bold mb-2 group-hover:text-emerald-400 transition-colors duration-300">
            {title}
          </h3>

          {/* Description - Slides up on hover */}
          <div className="relative overflow-hidden">
            <motion.p 
              className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-6"
              initial={{ height: 0, opacity: 0, y: 20 }}
              animate={isHovered ? { height: "auto", opacity: 1, y: 0 } : { height: 0, opacity: 0, y: 20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              {description}
            </motion.p>
          </div>

          {/* Buttons - Fade in on hover */}
          <div className="flex gap-3">
            {demoUrl && (
              <motion.a
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -10 }}
                animate={isHovered ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                transition={{ delay: 0.1 }}
                className="flex items-center gap-2 px-4 py-2 bg-emerald-500/90 hover:bg-emerald-500 text-white text-xs font-bold rounded-full transition-all"
              >
                <Globe size={14} />
                Live Demo
                <ArrowUpRight size={14} />
              </motion.a>
            )}
            {githubUrl && (
              <motion.a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -10 }}
                animate={isHovered ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/10 text-white text-xs font-bold rounded-full transition-all"
              >
                <Github size={14} />
                Code
              </motion.a>
            )}
            
            {!isHovered && (
               <motion.div 
                 initial={{ opacity: 1 }}
                 animate={{ opacity: 0 }}
                 className="text-xs text-gray-400 font-medium flex items-center gap-2"
               >
                 <span>Hover to view project</span>
                 <motion.div 
                   animate={{ x: [0, 5, 0] }} 
                   transition={{ repeat: Infinity, duration: 1.5 }}
                 >
                   <ArrowUpRight size={14} />
                 </motion.div>
               </motion.div>
            )}
          </div>
        </div>

        {/* Top Right Decorative Element */}
        <div className="absolute top-4 right-4 opacity-50 group-hover:opacity-100 transition-opacity">
           <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center backdrop-blur-sm">
              <Code size={16} className="text-emerald-400" />
           </div>
        </div>
      </motion.div>
    </Card3D>
  )
}
