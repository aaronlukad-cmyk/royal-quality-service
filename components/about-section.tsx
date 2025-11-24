"use client"

import { Award, Shield, Target } from "lucide-react"
import { useEffect, useState, useRef } from "react"
import { useLanguage } from "@/components/language-context"

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const { t } = useLanguage()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const values = [
    {
      icon: Award,
      title: t.about.excellence,
      description: t.about.excellenceDesc,
    },
    {
      icon: Shield,
      title: t.about.reliability,
      description: t.about.reliabilityDesc,
    },
    {
      icon: Target,
      title: t.about.precision,
      description: t.about.precisionDesc,
    },
  ]

  return (
    <section ref={sectionRef} id="about" className="py-16 md:py-24 bg-secondary">
      <div className="max-w-screen-xl mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <div
            className={`text-center mb-12 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <h2 className="text-[clamp(1.75rem,4vw,2.5rem)] font-bold text-foreground mb-4">{t.about.title}</h2>
            <div className="w-16 h-1 bg-primary mx-auto mb-6" />
          </div>

          <div
            className={`space-y-6 mb-12 transition-all duration-700 delay-100 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed text-center">{t.about.text1}</p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed text-center">{t.about.text2}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className={`text-center p-6 md:p-8 rounded-lg border border-primary/20 bg-card shadow-lg shadow-primary/10 transition-all duration-700 hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-1 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${200 + index * 100}ms` }}
              >
                <div className="flex justify-center mb-4">
                  <value.icon className="w-10 h-10 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
