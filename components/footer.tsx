"use client"

import Link from "next/link"
import Image from "next/image"
import { Linkedin } from "lucide-react"
import { useLanguage } from "@/components/language-context"

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-background text-foreground py-12 border-t border-primary/20">
      <div className="max-w-screen-xl mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <Image
              src="/logo-full.png"
              alt="Royal Quality Services GmbH"
              width={200}
              height={200}
              className="h-24 w-auto mb-4 gold-glow-strong"
            />
            <p className="text-muted-foreground text-sm leading-relaxed max-w-md">{t.footer.tagline}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-foreground font-semibold mb-4 font-serif">{t.nav.home}</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="#home"
                  className="text-muted-foreground hover:text-primary transition-colors duration-150 text-sm"
                >
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link
                  href="#about"
                  className="text-muted-foreground hover:text-primary transition-colors duration-150 text-sm"
                >
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link
                  href="#services"
                  className="text-muted-foreground hover:text-primary transition-colors duration-150 text-sm"
                >
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link
                  href="#contact"
                  className="text-muted-foreground hover:text-primary transition-colors duration-150 text-sm"
                >
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-foreground font-semibold mb-4 font-serif">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/impressum"
                  className="text-muted-foreground hover:text-primary transition-colors duration-150 text-sm"
                >
                  {t.footer.imprint}
                </Link>
              </li>
              <li>
                <Link
                  href="/datenschutz"
                  className="text-muted-foreground hover:text-primary transition-colors duration-150 text-sm"
                >
                  {t.footer.privacy}
                </Link>
              </li>
              <li>
                <Link
                  href="/agb"
                  className="text-muted-foreground hover:text-primary transition-colors duration-150 text-sm"
                >
                  {t.footer.terms}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-primary/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground text-sm">© 2025 Royal Quality Services GmbH. {t.footer.rights}</p>

            {/* Social Media */}
            <div className="flex gap-3">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-card border border-primary/20 hover:bg-primary hover:border-primary transition-all duration-150"
                aria-label="LinkedIn"
              >
                <Linkedin
                  className="w-5 h-5 text-primary hover:text-primary-foreground transition-colors"
                  strokeWidth={1.5}
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
