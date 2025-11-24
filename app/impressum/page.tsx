import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export const metadata = {
  title: "Impressum | Royal Quality Services",
  description: "Impressum der Royal Quality Services GmbH i.G.",
}

export default function ImpressumPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-16 md:py-24">
        <Link href="/">
          <Button variant="outline" size="sm" className="mb-8 bg-transparent">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Zurück zur Startseite
          </Button>
        </Link>

        <article className="prose prose-slate dark:prose-invert max-w-none">
          <h1 className="font-serif text-4xl font-bold text-foreground mb-8">Impressum</h1>

          <div className="space-y-2 mb-8">
            <p className="font-semibold text-lg">Royal Quality Services GmbH i.G.</p>
            <p>Dreieich Plaza 1A/1B</p>
            <p>63303 Dreieich</p>
            <p>Deutschland</p>
          </div>

          <div className="space-y-2 mb-8">
            <p>
              <strong>E-Mail:</strong>{" "}
              <a href="mailto:info@royalqualityservices.de" className="text-primary hover:underline">
                info@royalqualityservices.de
              </a>
            </p>
            <p>
              <strong>Telefon:</strong> Wird nachgereicht
            </p>
          </div>

          <div className="space-y-2 mb-8">
            <p>
              <strong>Geschäftsform:</strong> GmbH in Gründung (i.G.)
            </p>
            <p>
              <strong>Vertretungsberechtigt und verantwortlich gemäß § 18 Abs. 2 MStV:</strong>
              <br />
              Alessandro Pizzo
            </p>
          </div>

          <div className="bg-muted/50 p-6 rounded-lg mb-8">
            <h3 className="text-lg font-semibold mb-2">Hinweis zur Rechtsform</h3>
            <p className="text-sm text-muted-foreground">
              Die Royal Quality Services GmbH befindet sich derzeit in der Gründungsphase. Die Eintragung ins
              Handelsregister erfolgt in Kürze. Bis zur vollständigen Eintragung haften die Gründer persönlich.
            </p>
          </div>

          <h2 className="font-serif text-2xl font-bold text-foreground mt-12 mb-4">Haftungsausschluss</h2>

          <h3 className="text-xl font-semibold text-foreground mb-3">Haftung für Inhalte</h3>
          <p className="text-muted-foreground mb-6">
            Die Inhalte dieser Website wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und
            Aktualität der Inhalte wird jedoch keine Gewähr übernommen.
          </p>

          <h3 className="text-xl font-semibold text-foreground mb-3">Haftung für Links</h3>
          <p className="text-muted-foreground mb-6">
            Diese Website enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Für
            die Inhalte der verlinkten Seiten ist stets der jeweilige Betreiber verantwortlich.
          </p>

          <h3 className="text-xl font-semibold text-foreground mb-3">Urheberrecht</h3>
          <p className="text-muted-foreground">
            Die auf dieser Website erstellten Inhalte und Werke unterliegen dem deutschen Urheberrecht. Eine
            Vervielfältigung oder Verbreitung ist nur mit ausdrücklicher Genehmigung gestattet.
          </p>
        </article>
      </div>
    </div>
  )
}
