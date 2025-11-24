"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X, Globe, Crown, Sparkles, Truck, Snowflake, Plane } from 'lucide-react'
import { useLanguage } from "@/components/language-context"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [currentServiceIcon, setCurrentServiceIcon] = useState(0)
  const [showCrown, setShowCrown] = useState(true)
  const { language, setLanguage, t } = useLanguage()

  const serviceIcons = [
    { Icon: Sparkles, label: "Gebäudereinigung" },
    { Icon: Truck, label: "Transport" },
    { Icon: Snowflake, label: "Winterdienst" },
    { Icon: Plane, label: "Bodenabfertigung" },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    let iconIndex = 0
    
    const runAnimation = async () => {
      while (true) {
        setShowCrown(true)
        await new Promise(resolve => setTimeout(resolve, 2500))
        
        setShowCrown(false)
        await new Promise(resolve => setTimeout(resolve, 1500))
        
        await new Promise(resolve => setTimeout(resolve, 2500))
        
        setShowCrown(true)
        iconIndex = (iconIndex + 1) % serviceIcons.length
        setCurrentServiceIcon(iconIndex)
        await new Promise(resolve => setTimeout(resolve, 1500))
      }
    }
    
    runAnimation()
  }, [])

  const CurrentServiceIcon = serviceIcons[currentServiceIcon].Icon

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled ? "bg-black/95 backdrop-blur-sm shadow-lg shadow-primary/20" : "bg-black/80 backdrop-blur-sm"
      }`}
    >
      <nav className="max-w-screen-xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3 transition-opacity duration-150 hover:opacity-80">
            <div className="relative h-10 w-10 flex items-center justify-center">
              <div className="animate-spin-y absolute inset-0 flex items-center justify-center" style={{ animationDuration: "3s" }}>
                <Crown
                  className={`h-10 w-10 text-primary gold-glow-strong transition-opacity duration-[1500ms] ease-in-out ${
                    showCrown ? "opacity-100" : "opacity-0"
                  }`}
                />
              </div>
              <div className="animate-spin-y absolute inset-0 flex items-center justify-center" style={{ animationDuration: "3s" }}>
                <CurrentServiceIcon
                  className={`h-8 w-8 text-primary transition-opacity duration-[1500ms] ease-in-out ${
                    !showCrown ? "opacity-100" : "opacity-0"
                  }`}
                />
              </div>
            </div>
            <span className="ml-1 text-primary font-serif text-lg font-semibold hidden sm:block gold-glow">
              Royal Quality Services
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link
              href="#home"
              className="text-sm text-muted-foreground hover:text-primary transition-colors duration-150 relative group"
            >
              {t.nav.home}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-150 group-hover:w-full" />
            </Link>
            <Link
              href="#about"
              className="text-sm text-muted-foreground hover:text-primary transition-colors duration-150 relative group"
            >
              {t.nav.about}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-150 group-hover:w-full" />
            </Link>
            <Link
              href="#services"
              className="text-sm text-muted-foreground hover:text-primary transition-colors duration-150 relative group"
            >
              {t.nav.services}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-150 group-hover:w-full" />
            </Link>
            <Link
              href="#contact"
              className="text-sm text-muted-foreground hover:text-primary transition-colors duration-150 relative group"
            >
              {t.nav.contact}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-150 group-hover:w-full" />
            </Link>

            <div className="flex items-center gap-2 border-l border-border pl-4">
              <Globe className="w-4 h-4 text-primary" />
              <button
                onClick={() => setLanguage("de")}
                className={`text-sm transition-colors duration-150 ${
                  language === "de" ? "text-primary font-semibold" : "text-muted-foreground hover:text-primary"
                }`}
              >
                DE
              </button>
              <span className="text-muted-foreground">|</span>
              <button
                onClick={() => setLanguage("en")}
                className={`text-sm transition-colors duration-150 ${
                  language === "en" ? "text-primary font-semibold" : "text-muted-foreground hover:text-primary"
                }`}
              >
                EN
              </button>
            </div>
          </div>

          <button
            className="md:hidden text-primary p-2 transition-colors duration-150 hover:bg-secondary rounded-lg"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Menü schließen" : "Menü öffnen"}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-4">
              <Link
                href="#home"
                className="text-sm text-muted-foreground hover:text-primary transition-colors duration-150"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t.nav.home}
              </Link>
              <Link
                href="#about"
                className="text-sm text-muted-foreground hover:text-primary transition-colors duration-150"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t.nav.about}
              </Link>
              <Link
                href="#services"
                className="text-sm text-muted-foreground hover:text-primary transition-colors duration-150"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t.nav.services}
              </Link>
              <Link
                href="#contact"
                className="text-sm text-muted-foreground hover:text-primary transition-colors duration-150"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t.nav.contact}
              </Link>

              <div className="flex items-center gap-3 pt-2 border-t border-border">
                <Globe className="w-4 h-4 text-primary" />
                <button
                  onClick={() => {
                    setLanguage("de")
                    setMobileMenuOpen(false)
                  }}
                  className={`text-sm transition-colors duration-150 ${
                    language === "de" ? "text-primary font-semibold" : "text-muted-foreground"
                  }`}
                >
                  Deutsch
                </button>
                <span className="text-muted-foreground">|</span>
                <button
                  onClick={() => {
                    setLanguage("en")
                    setMobileMenuOpen(false)
                  }}
                  className={`text-sm transition-colors duration-150 ${
                    language === "en" ? "text-primary font-semibold" : "text-muted-foreground"
                  }`}
                >
                  English
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
