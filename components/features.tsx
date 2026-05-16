"use client"

import { useInView } from "@/hooks/use-in-view"
import { 
  Hand, 
  Users, 
  MapPin, 
  Gift, 
  Heart,
  Accessibility
} from "lucide-react"

const features = [
  {
    icon: Hand,
    title: "نظام طلب المساعدة",
    description: "طلب مساعدة بسهولة وسرعة في أي وقت تحتاجه",
    gradient: "from-primary/20 to-primary/5",
  },
  {
    icon: Users,
    title: "متطوعون قريبون",
    description: "شبكة من المتطوعين المستعدين للمساعدة في منطقتك",
    gradient: "from-accent/20 to-accent/5",
  },
  {
    icon: MapPin,
    title: "أماكن مهيأة",
    description: "دليل شامل للأماكن المناسبة والمهيأة لذوي الإعاقة",
    gradient: "from-chart-2/20 to-chart-2/5",
  },
  {
    icon: Gift,
    title: "مركز التبرع",
    description: "منصة للتبرع بالأدوات المساعدة لمن يحتاجها",
    gradient: "from-chart-4/20 to-chart-4/5",
  },
  {
    icon: Heart,
    title: "مجتمع داعم",
    description: "بناء روابط إنسانية قوية مبنية على التعاون والدعم",
    gradient: "from-chart-5/20 to-chart-5/5",
  },
  {
    icon: Accessibility,
    title: "سهولة الوصول",
    description: "تصميم يراعي احتياجات جميع المستخدمين",
    gradient: "from-primary/20 to-accent/5",
  },
]

export function Features() {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  return (
    <section id="features" className="py-32 relative">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] rounded-full bg-accent/5 blur-[150px]" />
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-primary/5 blur-[120px]" />
      </div>

      <div ref={ref} className="container mx-auto px-6 relative z-10">
        {/* Section header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <span className="text-primary text-sm font-medium mb-4 block">المميزات</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            مميزات المنصة
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            نقدم مجموعة من الخدمات المصممة لتسهيل حياة الأشخاص ذوي الإعاقة
          </p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`group transition-all duration-700 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="glass rounded-2xl p-6 h-full hover:glow-primary transition-all duration-500 relative overflow-hidden">
                {/* Gradient background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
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
