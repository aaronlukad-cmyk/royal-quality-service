"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    question: "Welche SLA-Garantien bieten Sie an?",
    answer:
      "Wir bieten individuell angepasste Service Level Agreements mit garantierten Reaktionszeiten und Verfügbarkeiten. Unsere Standard-SLAs umfassen 24/7-Erreichbarkeit, maximale Reaktionszeiten von 30 Minuten bei kritischen Vorfällen und 99,8% Verfügbarkeitsgarantie.",
  },
  {
    question: "Wie stellen Sie Sicherheit und Compliance sicher?",
    answer:
      "Alle unsere Mitarbeiter verfügen über aktuelle Flughafensicherheitsausweise und durchlaufen regelmäßige Sicherheitsschulungen. Wir sind ISO 9001 und ISO 14001 zertifiziert und erfüllen alle Fraport-Zulassungsanforderungen.",
  },
  {
    question: "Welche Schulungen erhalten Ihre Mitarbeiter?",
    answer:
      "Unser Personal durchläuft eine umfassende Einarbeitung mit branchenspezifischen Zertifizierungen, regelmäßigen Auffrischungskursen in Sicherheit, Compliance und Qualitätssicherung. Alle Mitarbeiter sind mehrsprachig und in Notfallprotokollen geschult.",
  },
  {
    question: "Wie schnell können Sie auf Notfälle reagieren?",
    answer:
      "Unser 24/7-Bereitschaftsteam garantiert eine Reaktionszeit von maximal 30 Minuten bei kritischen Vorfällen. Für Standardanfragen liegt unsere durchschnittliche Reaktionszeit bei unter 2 Stunden.",
  },
]

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-3xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-[clamp(1.75rem,4vw,2.5rem)] font-bold text-foreground mb-4">Häufige Fragen</h2>
          <div className="w-16 h-1 bg-accent mx-auto mb-6" />
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="rounded-xl border border-platinum/60 bg-white overflow-hidden">
              <button
                className="w-full px-6 py-4 flex items-center justify-between text-left transition-colors duration-150 hover:bg-mist"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-semibold text-foreground pr-4">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-accent shrink-0 transition-transform duration-200 ${openIndex === index ? "rotate-180" : ""}`}
                  strokeWidth={2}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4 pt-2">
                  <p className="text-steel leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
