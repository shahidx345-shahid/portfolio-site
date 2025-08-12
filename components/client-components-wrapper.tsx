"use client"

import { useEffect, useState } from "react"
import dynamic from "next/dynamic"

// Dynamically import client-side components
const AnimatedCursor = dynamic(() => import("@/components/animated-cursor"), {
  ssr: false,
})

const ParticleCanvas = dynamic(() => import("@/components/animations/particle-canvas"), {
  ssr: false,
})

const ScrollProgress = dynamic(() => import("@/components/animations/scroll-progress"), {
  ssr: false,
})

const FloatingElements = dynamic(() => import("@/components/animations/floating-elements"), {
  ssr: false,
})

export default function ClientComponentsWrapper() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <>
      <AnimatedCursor />
      <ParticleCanvas />
      <ScrollProgress />
      <FloatingElements />
    </>
  )
}
