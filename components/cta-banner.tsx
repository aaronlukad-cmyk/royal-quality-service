import { Button } from "@/components/ui/button"

export function CtaBanner() {
  return (
    <section className="py-12 md:py-16 bg-primary">
      <div className="max-w-screen-xl mx-auto px-4 md:px-6 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
          24/7-Einsatzbereit – Frankfurt Airport | SLA-konform
        </h2>
        <p className="text-white/90 mb-6 max-w-2xl mx-auto leading-relaxed">
          Kontaktieren Sie uns für eine unverbindliche Beratung. Wir erstellen Ihnen ein maßgeschneidertes Angebot.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-white text-white hover:bg-white hover:text-royal-navy bg-transparent transition-all duration-150"
          >
            Angebot anfordern
          </Button>
          <Button size="lg" className="bg-white text-royal-navy hover:bg-white/90 transition-all duration-150">
            Beratung anfragen
          </Button>
        </div>
      </div>
    </section>
  )
}
