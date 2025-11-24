"use client"

import { Plane, Sparkles, Truck, Snowflake, Wrench, HardHat } from "lucide-react"
import { useEffect, useState, useRef } from "react"
import { useLanguage } from "@/components/language-context"

export function ServicesSection() {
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
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const services = [
    {
      icon: Plane,
      title: t.services.ground,
      description: t.services.groundDesc,
    },
    {
      icon: Sparkles,
      title: t.services.cleaning,
      description: t.services.cleaningDesc,
    },
    {
      icon: Truck,
      title: t.services.transport,
      description: t.services.transportDesc,
    },
    {
      icon: Snowflake,
      title: t.services.winter,
      description: t.services.winterDesc,
    },
    {
      icon: HardHat,
      title: t.services.caretaker,
      description: t.services.caretakerDesc,
    },
    {
      icon: Wrench,
      title: t.services.special,
      description: t.services.specialDesc,
    },
  ]

  return (
    <section ref={sectionRef} id="services" className="py-16 md:py-24 bg-background">
      <div className="max-w-screen-xl mx-auto px-4 md:px-6">
        <div
          className={`text-center mb-12 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <h2 className="text-[clamp(1.75rem,4vw,2.5rem)] font-bold text-foreground mb-4">{t.services.title}</h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">{t.services.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group p-6 md:p-8 rounded-lg border border-primary/20 bg-card shadow-lg shadow-primary/10 transition-all duration-200 hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-1 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center gap-3 mb-3">
                <service.icon className="w-8 h-8 text-primary shrink-0" strokeWidth={1.5} />
                <h3 className="text-xl font-semibold text-foreground">{service.title}</h3>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
