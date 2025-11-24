"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin, Clock } from "lucide-react"
import { useLanguage } from "@/components/language-context"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })
  const { t } = useLanguage()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Form submitted:", formData)
  }

  return (
    <section id="contact" className="py-16 md:py-24 bg-secondary">
      <div className="max-w-screen-xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-[clamp(1.75rem,4vw,2.5rem)] font-bold text-foreground mb-4">{t.contact.title}</h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">{t.contact.subtitle}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="rounded-lg border border-primary/20 p-6 md:p-8 bg-card shadow-lg shadow-primary/10">
            <h3 className="text-xl font-semibold text-foreground mb-6">{t.contact.form}</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-muted-foreground mb-2">
                  {t.contact.name} *
                </label>
                <Input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-background border-border focus-visible:ring-2 focus-visible:ring-primary"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-muted-foreground mb-2">
                  {t.contact.email} *
                </label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-background border-border focus-visible:ring-2 focus-visible:ring-primary"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-muted-foreground mb-2">
                  {t.contact.phone}
                </label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="bg-background border-border focus-visible:ring-2 focus-visible:ring-primary"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-muted-foreground mb-2">
                  {t.contact.message} *
                </label>
                <Textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-background border-border focus-visible:ring-2 focus-visible:ring-primary resize-none"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/50"
              >
                {t.contact.send}
              </Button>
            </form>
          </div>

          <div className="space-y-6">
            <div className="rounded-lg border border-primary/20 p-6 md:p-8 bg-card shadow-lg shadow-primary/10">
              <h3 className="text-xl font-semibold text-foreground mb-6">{t.contact.info}</h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-secondary shrink-0">
                    <Mail className="w-6 h-6 text-primary" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{t.contact.email}</p>
                    <a href="mailto:info@royalqualityservices.de" className="text-primary hover:underline block">
                      info@royalqualityservices.de
                    </a>
                    <a href="mailto:giuseppe@royalqualityservices.de" className="text-primary hover:underline block">
                      giuseppe@royalqualityservices.de
                    </a>
                    <a href="mailto:arcangelo@royalqualityservices.de" className="text-primary hover:underline block">
                      arcangelo@royalqualityservices.de
                    </a>
                    <a href="mailto:alex@royalqualityservices.de" className="text-primary hover:underline block">
                      alex@royalqualityservices.de
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-secondary shrink-0">
                    <Phone className="w-6 h-6 text-primary" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{t.contact.phone}</p>
                    <p className="text-foreground italic">{t.contact.phoneNote}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-secondary shrink-0">
                    <MapPin className="w-6 h-6 text-primary" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{t.contact.location}</p>
                    <p className="text-foreground">
                      Dreieich Plaza 1A/1B
                      <br />
                      63303 Dreieich
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-primary/20 p-6 md:p-8 bg-card shadow-lg shadow-primary/10">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-secondary shrink-0">
                  <Clock className="w-6 h-6 text-primary" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{t.contact.hours}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{t.contact.hoursText}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
