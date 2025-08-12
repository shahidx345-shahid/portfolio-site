"use client"

import { useState } from "react"
import { motion } from "framer-motion"

interface Skill {
  name: string
  level: number
  category: "frontend" | "backend" | "tools"
  color: string
  icon: string
}

const skills: Skill[] = [
  { name: "React", level: 90, category: "frontend", color: "#61DAFB", icon: "⚛️" },
  { name: "Next.js", level: 85, category: "frontend", color: "#000000", icon: "▲" },
  { name: "TypeScript", level: 80, category: "frontend", color: "#3178C6", icon: "📘" },
  { name: "JavaScript", level: 95, category: "frontend", color: "#F7DF1E", icon: "🟨" },
  { name: "HTML5", level: 95, category: "frontend", color: "#E34F26", icon: "🌐" },
  { name: "CSS3", level: 90, category: "frontend", color: "#1572B6", icon: "🎨" },
  { name: "Tailwind", level: 85, category: "frontend", color: "#06B6D4", icon: "💨" },
  { name: "Node.js", level: 80, category: "backend", color: "#339933", icon: "🟢" },
  { name: "Express", level: 75, category: "backend", color: "#000000", icon: "🚂" },
  { name: "MongoDB", level: 70, category: "backend", color: "#47A248", icon: "🍃" },
  { name: "PostgreSQL", level: 65, category: "backend", color: "#336791", icon: "🐘" },
  { name: "Python", level: 75, category: "backend", color: "#3776AB", icon: "🐍" },
  { name: "Git", level: 85, category: "tools", color: "#F05032", icon: "📚" },
  { name: "Docker", level: 60, category: "tools", color: "#2496ED", icon: "🐳" },
  { name: "AWS", level: 55, category: "tools", color: "#FF9900", icon: "☁️" },
  { name: "Figma", level: 70, category: "tools", color: "#F24E1E", icon: "🎯" },
]

export default function SkillOrb() {
  const [selectedCategory, setSelectedCategory] = useState<"all" | "frontend" | "backend" | "tools">("all")

  const filteredSkills =
    selectedCategory === "all" ? skills : skills.filter((skill) => skill.category === selectedCategory)

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "frontend":
        return "from-blue-500 to-cyan-500"
      case "backend":
        return "from-green-500 to-emerald-500"
      case "tools":
        return "from-purple-500 to-pink-500"
      default:
        return "from-indigo-500 to-purple-500"
    }
  }

  return (
    <div className="w-full py-8">
      <div className="text-center mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4"
        >
          Technical{" "}
          <span className="bg-gradient-to-r from-emerald-400 to-blue-500 bg-clip-text text-transparent">Skills</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto"
        >
          Expertise across modern web technologies and development tools
        </motion.p>
      </div>

      <div className="mb-12 flex flex-wrap gap-3 justify-center px-4">
        {(["all", "frontend", "backend", "tools"] as const).map((category) => (
          <motion.button
            key={category}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedCategory(category)}
            className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 border ${
              selectedCategory === category
                ? "bg-gradient-to-r from-emerald-500 to-blue-500 text-white border-transparent shadow-lg shadow-emerald-500/25"
                : "bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/10 hover:text-gray-900 dark:hover:text-white border-gray-300 dark:border-white/10 hover:border-gray-400 dark:hover:border-white/20"
            }`}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
            <span className="ml-2 text-xs opacity-75">
              ({category === "all" ? skills.length : skills.filter((s) => s.category === category).length})
            </span>
          </motion.button>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6 px-4 max-w-7xl mx-auto">
        {filteredSkills.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 30, scale: 0.8 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{
              delay: index * 0.1,
              type: "spring",
              stiffness: 100,
              damping: 10,
            }}
            whileHover={{
              scale: 1.05,
              y: -5,
              transition: { type: "spring", stiffness: 400, damping: 10 },
            }}
            className="group relative"
          >
            <div className="relative bg-white/80 dark:bg-white/5 backdrop-blur-sm rounded-2xl p-4 md:p-6 border border-gray-200 dark:border-white/10 hover:border-gray-300 dark:hover:border-white/20 transition-all duration-300 hover:bg-white dark:hover:bg-white/10 shadow-sm dark:shadow-none">
              <div
                className={`absolute inset-0 bg-gradient-to-br ${getCategoryColor(skill.category)} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`}
              />

              <div className="relative z-10 text-center">
                <div className="text-3xl md:text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  {skill.icon}
                </div>

                <h3 className="text-gray-900 dark:text-white font-semibold text-sm md:text-base mb-3 group-hover:text-emerald-500 dark:group-hover:text-emerald-400 transition-colors duration-300">
                  {skill.name}
                </h3>

                <div className="relative">
                  <div className="w-full bg-gray-200 dark:bg-white/10 rounded-full h-2 mb-2">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + 0.5, duration: 1, ease: "easeOut" }}
                      className="h-2 rounded-full bg-gradient-to-r from-emerald-400 to-blue-500"
                      style={{ backgroundColor: skill.color }}
                    />
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400 font-medium">{skill.level}%</div>
                </div>

                <div
                  className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-2 bg-gradient-to-r ${getCategoryColor(skill.category)} text-white opacity-75`}
                >
                  {skill.category}
                </div>
              </div>

              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-emerald-400/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl -z-10" />
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className="mt-16 text-center"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto px-4">
          <div className="bg-white/80 dark:bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-gray-200 dark:border-white/10 shadow-sm dark:shadow-none">
            <div className="text-3xl font-bold text-emerald-500 dark:text-emerald-400 mb-2">
              {skills.filter((s) => s.category === "frontend").length}
            </div>
            <div className="text-gray-700 dark:text-gray-300 font-medium">Frontend Technologies</div>
          </div>
          <div className="bg-white/80 dark:bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-gray-200 dark:border-white/10 shadow-sm dark:shadow-none">
            <div className="text-3xl font-bold text-green-500 dark:text-green-400 mb-2">
              {skills.filter((s) => s.category === "backend").length}
            </div>
            <div className="text-gray-700 dark:text-gray-300 font-medium">Backend Technologies</div>
          </div>
          <div className="bg-white/80 dark:bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-gray-200 dark:border-white/10 shadow-sm dark:shadow-none">
            <div className="text-3xl font-bold text-purple-500 dark:text-purple-400 mb-2">
              {skills.filter((s) => s.category === "tools").length}
            </div>
            <div className="text-gray-700 dark:text-gray-300 font-medium">Development Tools</div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
