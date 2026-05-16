"use client"

import { useInView } from "@/hooks/use-in-view"
import { Users, Heart, ArrowLeftRight } from "lucide-react"

export function Solution() {
  const { ref, isInView } = useInView({ threshold: 0.2 })

  return (
    <section id="solution" className="py-32 relative">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-0 w-[600px] h-[600px] rounded-full bg-primary/10 blur-[150px] -translate-y-1/2" />
      </div>

      <div ref={ref} className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className={`transition-all duration-1000 ${isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
            <span className="text-primary text-sm font-medium mb-4 block">الحل</span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              منصة عَضُد
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              منصة اجتماعية تربط بين الشخص المحتاج للمساعدة والمتطوع القريب منه جغرافياً، لتسهيل تقديم الدعم في مختلف المهام اليومية
            </p>

            {/* Solution points */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">ربط مباشر</h3>
                  <p className="text-muted-foreground text-sm">
                    نربط الأشخاص ذوي الإعاقة بمتطوعين قريبين في الموقع الجغرافي
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Heart className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">دعم إنساني</h3>
                  <p className="text-muted-foreground text-sm">
                    مشروع غير ربحي يركز على الجانب الإنساني والاجتماعي
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <ArrowLeftRight className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">تبادل المساعدة</h3>
                  <p className="text-muted-foreground text-sm">
                    بناء مجتمع داعم يعتمد على المساعدة المتبادلة
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className={`transition-all duration-1000 delay-300 ${isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-3xl blur-3xl" />
              
              {/* Card */}
              <div className="relative glass-strong rounded-3xl p-8 overflow-hidden">
                {/* Decorative gradient */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/30 to-transparent rounded-full blur-2xl" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-accent/30 to-transparent rounded-full blur-2xl" />

                <div className="relative z-10 text-center">
                  {/* Connection visualization */}
                  <div className="flex items-center justify-center gap-8 mb-8">
                    <div className="w-20 h-20 rounded-full glass flex items-center justify-center animate-float">
                      <span className="text-3xl">👤</span>
                    </div>
                    <div className="flex-1 h-1 bg-gradient-to-r from-primary to-accent rounded-full max-w-[100px] relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full animate-pulse" />
                    </div>
                    <div className="w-20 h-20 rounded-full glass flex items-center justify-center animate-float" style={{ animationDelay: "1s" }}>
                      <span className="text-3xl">🤝</span>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-foreground mb-4">
                    شخص يحتاج مساعدة ↔ متطوع قريب
                  </h3>

                  <div className="grid grid-cols-2 gap-4 text-right">
                    <div className="glass rounded-xl p-4">
                      <p className="text-sm text-muted-foreground mb-1">أنواع المساعدة</p>
                      <ul className="text-xs text-foreground space-y-1">
                        <li>• التنقل والمواصلات</li>
                        <li>• المرافقة</li>
                        <li>• المساعدة الدراسية</li>
                        <li>• شراء الاحتياجات</li>
                      </ul>
                    </div>
                    <div className="glass rounded-xl p-4">
                      <p className="text-sm text-muted-foreground mb-1">المميزات</p>
                      <ul className="text-xs text-foreground space-y-1">
                        <li>• قرب جغرافي</li>
                        <li>• سرعة الاستجابة</li>
                        <li>• مجتمع موثوق</li>
                        <li>• دعم مستمر</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
