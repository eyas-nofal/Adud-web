"use client"

import { useInView } from "@/hooks/use-in-view"


const team = [
  {
    name: "إياس نوفل",
    nameEn: "Eyas Nofal",
    role: "قائد الفريق",
    roleEn: "Team Lead",
    avatar: "EN",
    gradient: "from-primary to-accent",
  },
  {
    name: "عمر دنديس",
    nameEn: "Omar Dandis",
    role: "مطور",
    roleEn: "Developer",
    avatar: "OD",
    gradient: "from-accent to-chart-2",
  },
  {
    name: "محمد زعتر",
    nameEn: "Mohammad Zatar",
    role: "مطور",
    roleEn: "Developer",
    avatar: "MZ",
    gradient: "from-chart-2 to-primary",
  },
]

export function Team() {
  const { ref, isInView } = useInView({ threshold: 0.2 })

  return (
    <section id="team" className="py-32 relative">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-accent/5 blur-[150px]" />
      </div>

      <div ref={ref} className="container mx-auto px-6 relative z-10">
        {/* Section header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <span className="text-primary text-sm font-medium mb-4 block">الفريق</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            فريق العمل
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            فريق شغوف يعمل على تحقيق رؤية عَضُد وبناء مجتمع أكثر دعماً
          </p>
        </div>

        {/* Team grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {team.map((member, index) => (
            <div
              key={member.nameEn}
              className={`group transition-all duration-700 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="glass rounded-3xl p-8 text-center hover:glow-primary transition-all duration-500 relative overflow-hidden">
                {/* Background gradient on hover */}
                <div className={`absolute inset-0 bg-gradient-to-b ${member.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

                <div className="relative z-10">
                  {/* Avatar */}
                  <div className="relative w-24 h-24 mx-auto mb-6">
                    <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${member.gradient} opacity-30 blur-lg group-hover:opacity-50 transition-opacity`} />
                    <div className={`relative w-full h-full rounded-full bg-gradient-to-br ${member.gradient} flex items-center justify-center text-2xl font-bold text-primary-foreground`}>
                      {member.avatar}
                    </div>
                  </div>

                  {/* Info */}
                  <h3 className="text-xl font-bold text-foreground mb-1">
                    {member.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-1">
                    {member.nameEn}
                  </p>
                  <p className="text-primary text-sm">
                    {member.role}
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
