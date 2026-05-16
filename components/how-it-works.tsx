"use client"

import { useInView } from "@/hooks/use-in-view"
import { Hand, Bell, CheckCircle } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: Hand,
    title: "طلب المساعدة",
    description: "الشخص يرسل طلب مساعدة من خلال المنصة محدداً نوع المساعدة المطلوبة",
    color: "from-primary to-primary/50",
  },
  {
    number: "02",
    icon: Bell,
    title: "استلام الطلب",
    description: "المتطوعون القريبون يتلقون إشعاراً بالطلب ويمكنهم قبول المساعدة",
    color: "from-accent to-accent/50",
  },
  {
    number: "03",
    icon: CheckCircle,
    title: "تقديم المساعدة",
    description: "يتم تقديم المساعدة بشكل مباشر وفعال من قبل المتطوع القريب",
    color: "from-chart-2 to-chart-2/50",
  },
]

export function HowItWorks() {
  const { ref, isInView } = useInView({ threshold: 0.2 })

  return (
    <section id="how-it-works" className="py-32 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 w-[800px] h-[400px] rounded-full bg-primary/5 blur-[150px] -translate-x-1/2" />
      </div>

      <div ref={ref} className="container mx-auto px-6 relative z-10">
        {/* Section header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <span className="text-primary text-sm font-medium mb-4 block">كيف يعمل</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            ثلاث خطوات بسيطة
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            نظام بسيط وسريع يربط بين من يحتاج المساعدة ومن يستطيع تقديمها
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className={`relative transition-all duration-700 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              {/* Connection line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-0 w-full h-[2px] -translate-x-1/2">
                  <div className="h-full bg-gradient-to-l from-border to-transparent" />
                </div>
              )}

              <div className="glass rounded-3xl p-8 h-full hover:glow-primary transition-all duration-500 group">
                {/* Step number */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-6xl font-bold text-muted-foreground/20 group-hover:text-muted-foreground/40 transition-colors">
                    {step.number}
                  </span>
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <step.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
