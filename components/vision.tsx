"use client"

import { useInView } from "@/hooks/use-in-view"
import { Rocket, Map, Brain, Globe } from "lucide-react"

const visionItems = [
  {
    icon: Rocket,
    title: "تطوير مستمر",
    description: "تحسين تجربة المستخدم وإضافة ميزات جديدة بشكل مستمر",
  },
  {
    icon: Map,
    title: "دعم الخرائط",
    description: "تكامل متقدم مع الخرائط لتسهيل الربط الجغرافي",
  },
  {
    icon: Brain,
    title: "ذكاء في التوزيع",
    description: "نظام ذكي لتوزيع الطلبات على المتطوعين بكفاءة",
  },
  {
    icon: Globe,
    title: "توسيع النطاق",
    description: "نسعى للوصول إلى أكبر عدد من المستفيدين والمتطوعين",
  },
]

export function Vision() {
  const { ref, isInView } = useInView({ threshold: 0.2 })

  return (
    <section id="vision" className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] rounded-full bg-primary/10 blur-[200px] -translate-x-1/2 -translate-y-1/2" />
      </div>

      <div ref={ref} className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Visual side */}
          <div className={`order-2 lg:order-1 transition-all duration-1000 ${isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-accent/30 rounded-3xl blur-3xl" />
              
              {/* Main card */}
              <div className="relative glass-strong rounded-3xl p-8 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary" />
                
                <div className="text-center mb-8">
                  <span className="text-sm text-primary mb-2 block">الحالة</span>
                  <h3 className="text-2xl font-bold text-foreground">مشروع قيد التطوير</h3>
                </div>

                <div className="space-y-4">
                  <div className="glass rounded-xl p-4 flex items-center gap-4">
                    <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
                    <span className="text-foreground text-sm">تصميم واجهة المستخدم</span>
                    <span className="text-primary text-xs mr-auto">مكتمل</span>
                  </div>
                  <div className="glass rounded-xl p-4 flex items-center gap-4">
                    <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
                    <span className="text-foreground text-sm">بناء النموذج الأولي</span>
                    <span className="text-primary text-xs mr-auto">مكتمل</span>
                  </div>
                  <div className="glass rounded-xl p-4 flex items-center gap-4">
                    <div className="w-3 h-3 rounded-full bg-accent animate-pulse" />
                    <span className="text-foreground text-sm">تطوير التطبيق</span>
                    <span className="text-accent text-xs mr-auto">قيد العمل</span>
                  </div>
                  <div className="glass rounded-xl p-4 flex items-center gap-4 opacity-50">
                    <div className="w-3 h-3 rounded-full bg-muted-foreground" />
                    <span className="text-foreground text-sm">الإطلاق التجريبي</span>
                    <span className="text-muted-foreground text-xs mr-auto">قريباً</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content side */}
          <div className={`order-1 lg:order-2 transition-all duration-1000 delay-300 ${isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
            <span className="text-primary text-sm font-medium mb-4 block">الرؤية المستقبلية</span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              نحو مستقبل أفضل
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-10">
              المشروع ما زال في بدايته، ونحن نعمل على تطويره ليصبح منصة شاملة تخدم المجتمع بأكمله
            </p>

            {/* Vision items */}
            <div className="grid sm:grid-cols-2 gap-6">
              {visionItems.map((item, index) => (
                <div
                  key={item.title}
                  className={`flex items-start gap-3 transition-all duration-700 ${
                    isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
                  }`}
                  style={{ transitionDelay: `${400 + index * 100}ms` }}
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
