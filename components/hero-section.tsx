"use client"
import Image from "next/image"
import { useEffect, useState } from "react"
import { useLanguage } from "@/components/language-context"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)
  const { t } = useLanguage()

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20">
      <div className="absolute inset-0 bg-black z-0" />

      <div className="max-w-screen-xl mx-auto px-4 md:px-6 py-16 relative z-10">
        <div className="text-center">
          <div
            className={`flex justify-center mb-12 transition-all duration-1000 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
          >
            <Image
              src="/logo-hero.png"
              alt="Royal Quality Services GmbH"
              width={400}
              height={400}
              priority
              className="w-full max-w-md h-auto"
            />
          </div>

          <h1
            className={`text-[clamp(2rem,5vw,3.5rem)] font-bold text-foreground mb-6 leading-tight text-balance transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            {t.hero.title}
            <br />
            <span className="text-primary">{t.hero.titleLine2}</span>
          </h1>

          <p
            className={`text-lg md:text-xl text-muted-foreground mb-6 leading-relaxed max-w-3xl mx-auto transition-all duration-700 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            {t.hero.description}
          </p>

          <div
            className={`flex flex-col items-center gap-3 mb-8 transition-all duration-700 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <p className="text-sm text-muted-foreground font-medium">wir sprechen:</p>
            <div className="flex gap-3">
              <div className="flex flex-col items-center gap-1">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-zgO9HTahg6qthXYqDupE0odWYiyeNT.png"
                  alt="Deutsche Flagge"
                  width={32}
                  height={32}
                  className="w-8 h-8"
                />
                <span className="text-xs text-muted-foreground">Deutsch</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-GzdG0rKFmGQsnflIrIUu70O8jqaXIo.png"
                  alt="British Flag"
                  width={32}
                  height={32}
                  className="w-8 h-8"
                />
                <span className="text-xs text-muted-foreground">English</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-lyni4shWxTe5NzhFb0DEeyYJVNRP9P.png"
                  alt="Bandiera italiana"
                  width={32}
                  height={32}
                  className="w-8 h-8"
                />
                <span className="text-xs text-muted-foreground">Italiano</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-LCrDlPSLuB1R6AKTyOpsCtSrUtbx1Z.png"
                  alt="Bandera española"
                  width={32}
                  height={32}
                  className="w-8 h-8"
                />
                <span className="text-xs text-muted-foreground">Español</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
