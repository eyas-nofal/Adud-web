"use client"

import { useEffect, useState } from "react"
import { Hero } from "@/components/hero"
import { Problem } from "@/components/problem"
import { Solution } from "@/components/solution"
import { HowItWorks } from "@/components/how-it-works"
import { Features } from "@/components/features"
import { Vision } from "@/components/vision"
import { Team } from "@/components/team"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"
import { ParticleBackground } from "@/components/particle-background"
import { LoadingScreen } from "@/components/loading-screen"

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <LoadingScreen />
  }

  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <ParticleBackground />
      <Navigation />
      <Hero />
      <Problem />
      <Solution />
      <HowItWorks />
      <Features />
      <Vision />
      <Team />
      <Footer />
    </main>
  )
}
