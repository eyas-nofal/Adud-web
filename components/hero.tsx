"use client"

import { useEffect, useRef } from "react"
import { HeartHandshake, ArrowDown } from "lucide-react"

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return
      const { clientX, clientY } = e
      const x = (clientX / window.innerWidth - 0.5) * 20
      const y = (clientY / window.innerHeight - 0.5) * 20
      heroRef.current.style.setProperty("--mouse-x", `${x}px`)
      heroRef.current.style.setProperty("--mouse-y", `${y}px`)
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <section
      id="about"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center pt-20"
      style={{ transform: "translate(var(--mouse-x, 0), var(--mouse-y, 0))" }}
    >
      {/* Background glow effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-primary/10 blur-[120px] animate-pulse-glow" />
        <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-accent/10 blur-[100px] animate-pulse-glow" style={{ animationDelay: "2s" }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8 animate-fade-in">
            <HeartHandshake className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">مشروع اجتماعي إنساني</span>
          </div>

          {/* Main headline */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
            <span className="text-foreground">معاً نبني</span>
            <br />
            <span className="text-gradient">مجتمعاً داعماً</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            منصة تربط الأشخاص ذوي الإعاقة بمتطوعين قريبين لتسهيل حياتهم اليومية من خلال المساعدة المباشرة
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a
              href="#how-it-works"
              className="relative group px-8 py-4 rounded-xl overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent transition-transform duration-500 group-hover:scale-105" />
              <span className="relative z-10 text-primary-foreground font-semibold">
                اكتشف كيف يعمل
              </span>
            </a>
            <a
              href="#features"
              className="px-8 py-4 rounded-xl glass hover:bg-secondary/50 transition-all duration-300 font-semibold"
            >
              تعرف على المميزات
            </a>
          </div>

          {/* Scroll indicator */}
          <div className="animate-bounce">
            <a
              href="#problem"
              className="inline-flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <span className="text-sm">اكتشف المزيد</span>
              <ArrowDown className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
