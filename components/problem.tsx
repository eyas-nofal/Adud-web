"use client"

import { useInView } from "@/hooks/use-in-view"
import { Clock, MapPin, HelpCircle, Building } from "lucide-react"

const problems = [
  {
    icon: Clock,
    title: "صعوبة الوصول للمساعدة",
    description: "عدم توفر مساعدة سريعة وفورية عند الحاجة إليها في الأوقات الحرجة",
  },
  {
    icon: MapPin,
    title: "تحديات التنقل والمواصلات",
    description: "صعوبة التنقل والحصول على مرافقة موثوقة للمواعيد والمهام اليومية",
  },
  {
    icon: HelpCircle,
    title: "غياب الدعم الفوري",
    description: "عدم وجود نظام سريع للحصول على دعم في المهام اليومية البسيطة",
  },
  {
    icon: Building,
    title: "محدودية الأماكن المهيأة",
    description: "صعوبة معرفة الأماكن المناسبة والمهيأة لاحتياجات ذوي الإعاقة",
  },
]

export function Problem() {
  const { ref, isInView } = useInView({ threshold: 0.2 })

  return (
    <section id="problem" className="py-32 relative">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-[600px] h-[600px] rounded-full bg-destructive/5 blur-[150px] -translate-y-1/2" />
      </div>

      <div ref={ref} className="container mx-auto px-6 relative z-10">
        {/* Section header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <span className="text-primary text-sm font-medium mb-4 block">المشكلة</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            التحديات التي نواجهها
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            يواجه الأشخاص ذوو الإعاقة العديد من التحديات اليومية التي تحتاج إلى حلول مبتكرة
          </p>
        </div>

        {/* Problems grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {problems.map((problem, index) => (
            <div
              key={problem.title}
              className={`glass rounded-2xl p-8 transition-all duration-700 hover:glow-accent group ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center shrink-0 group-hover:bg-destructive/20 transition-colors">
                  <problem.icon className="w-6 h-6 text-destructive" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {problem.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {problem.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
