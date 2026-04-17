"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

const roles = [
  "FULL STACK & MOBILE ENGINEER",
  "MERN STACK DEVELOPER",
  "FLUTTER & KOTLIN DEVELOPER",
  "PAYMENT GATEWAY SPECIALIST",
]

export default function TypedText() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0)
  const [currentText, setCurrentText] = useState("")
  const [isTyping, setIsTyping] = useState(true)
  const [showCursor, setShowCursor] = useState(true)

  useEffect(() => {
    const currentRole = roles[currentRoleIndex]

    if (isTyping) {
      if (currentText.length < currentRole.length) {
        const timeout = setTimeout(() => {
          setCurrentText(currentRole.slice(0, currentText.length + 1))
        }, 80)
        return () => clearTimeout(timeout)
      } else {
        const timeout = setTimeout(() => {
          setIsTyping(false)
        }, 50)
        return () => clearTimeout(timeout)
      }
    } else {
      if (currentText.length > 0) {
        const timeout = setTimeout(() => {
          setCurrentText(currentText.slice(0, -1))
        }, 40)
        return () => clearTimeout(timeout)
      } else {
        const timeout = setTimeout(() => {
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length)
          setIsTyping(true)
        }, 50)
        return () => clearTimeout(timeout)
      }
    }
  }, [currentText, isTyping, currentRoleIndex])

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev)
    }, 500)
    return () => clearInterval(cursorInterval)
  }, [])

  return (
    <div className="relative min-h-[4rem] flex items-center justify-center lg:justify-start">
      {/* Background glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 via-cyan-500/20 to-blue-500/20 rounded-lg blur-xl animate-pulse" />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-emerald-400 rounded-full"
            animate={{
              x: [0, 100, 0],
              y: [0, -50, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3,
              repeat: Number.POSITIVE_INFINITY,
              delay: i * 0.5,
            }}
            style={{
              left: `${20 + i * 15}%`,
              top: `${50 + (i % 2) * 20}%`,
            }}
          />
        ))}
      </div>

      {/* Main text container */}
      <div className="relative z-10 flex items-center">
        <motion.span
          className="text-2xl md:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-emerald-400 via-cyan-500 to-blue-600 bg-clip-text text-transparent"
          style={{
            backgroundSize: "200% 200%",
          }}
          animate={{
            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
          }}
          transition={{
            duration: 3,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        >
          {currentText}
        </motion.span>

        {/* Enhanced cursor */}
        <AnimatePresence>
          {showCursor && (
            <motion.span
              className="ml-1 text-2xl md:text-3xl lg:text-4xl font-bold text-emerald-500"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: 1,
                scale: 1,
                boxShadow: "0 0 20px rgba(16, 185, 129, 0.5)",
              }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.1 }}
            >
              |
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Progress indicators */}
      <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {roles.map((_, index) => (
          <motion.div
            key={index}
            className={`w-2 h-2 rounded-full ${index === currentRoleIndex ? "bg-emerald-500" : "bg-gray-300 dark:bg-gray-600"
              }`}
            animate={{
              scale: index === currentRoleIndex ? 1.2 : 1,
              opacity: index === currentRoleIndex ? 1 : 0.5,
            }}
            transition={{ duration: 0.3 }}
          />
        ))}
      </div>

      {/* Wave effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-500/10 to-transparent"
        animate={{
          x: ["-100%", "100%"],
        }}
        transition={{
          duration: 2,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        style={{
          clipPath: "polygon(0 40%, 100% 60%, 100% 100%, 0% 100%)",
        }}
      />
    </div>
  )
}
