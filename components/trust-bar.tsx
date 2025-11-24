import { Shield, Award, CheckCircle, Clock } from "lucide-react"

export function TrustBar() {
  const badges = [
    { icon: Shield, text: "ISO 9001/14001 konform" },
    { icon: Award, text: "Fraport-zertifiziert" },
    { icon: CheckCircle, text: "SLA-garantiert" },
    { icon: Clock, text: "24/7 Einsatzbereit" },
  ]

  return (
    <section className="py-12 bg-white border-y border-platinum">
      <div className="max-w-screen-xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {badges.map((badge, index) => (
            <div key={index} className="flex items-center gap-3 justify-center">
              <badge.icon className="w-5 h-5 text-accent shrink-0" strokeWidth={1.5} />
              <span className="text-sm text-steel font-medium">{badge.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
