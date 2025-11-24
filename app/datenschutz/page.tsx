import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export const metadata = {
  title: "Datenschutzerklärung | Royal Quality Services",
  description: "Datenschutzerklärung der Royal Quality Services GmbH i.G.",
}

export default function DatenschutzPage() {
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
          <h1 className="font-serif text-4xl font-bold text-foreground mb-8">Datenschutzerklärung</h1>

          <p className="text-muted-foreground mb-8 text-lg">
            Wir freuen uns über Ihren Besuch auf unserer Website. Der Schutz Ihrer persönlichen Daten ist uns wichtig.
            Nachfolgend informieren wir über die Verarbeitung personenbezogener Daten gemäß DSGVO.
          </p>

          <section className="mb-10">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-4">1. Verantwortlicher</h2>
            <div className="bg-muted/50 p-6 rounded-lg space-y-1">
              <p>Royal Quality Services GmbH i.G.</p>
              <p>Dreieich Plaza 1A/1B</p>
              <p>63303 Dreieich</p>
              <p>
                E-Mail:{" "}
                <a href="mailto:info@royalqualityservices.de" className="text-primary hover:underline">
                  info@royalqualityservices.de
                </a>
              </p>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-4">2. Erfassung personenbezogener Daten</h2>
            <p className="text-muted-foreground mb-4">
              Beim Besuch unserer Website werden automatisch folgende Daten erfasst:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
              <li>Browsertyp und Browserversion</li>
              <li>Betriebssystem</li>
              <li>Referrer URL</li>
              <li>Datum und Uhrzeit des Besuchs</li>
              <li>IP-Adresse</li>
            </ul>
            <p className="text-muted-foreground mt-4">Diese Daten dienen der technischen Bereitstellung der Website.</p>
          </section>

          <section className="mb-10">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-4">3. Kontaktaufnahme</h2>
            <p className="text-muted-foreground">
              Wenn Sie uns per E-Mail kontaktieren, werden die von Ihnen angegebenen Daten zur Bearbeitung gespeichert.
              Eine Weitergabe erfolgt nicht ohne Ihre Zustimmung.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-4">4. Cookies</h2>
            <p className="text-muted-foreground">
              Diese Website verwendet ausschließlich technisch notwendige Cookies. Tracking- oder Marketing-Cookies
              werden nicht eingesetzt.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-4">5. Hosting</h2>
            <p className="text-muted-foreground">
              Unsere Website wird bei einem externen Hostinganbieter betrieben. Dieser verarbeitet technische
              Zugriffsdaten wie die IP-Adresse zur Bereitstellung des Hostings.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-4">6. Rechte der Nutzer</h2>
            <p className="text-muted-foreground mb-4">Sie haben das Recht auf:</p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
              <li>Auskunft</li>
              <li>Berichtigung</li>
              <li>Löschung</li>
              <li>Einschränkung der Verarbeitung</li>
              <li>Widerspruch</li>
              <li>Datenübertragbarkeit</li>
            </ul>
            <p className="text-muted-foreground mt-4">
              Anfragen richten Sie bitte an:{" "}
              <a href="mailto:info@royalqualityservices.de" className="text-primary hover:underline">
                info@royalqualityservices.de
              </a>
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-4">7. Speicherdauer</h2>
            <p className="text-muted-foreground">
              Personenbezogene Daten werden nur so lange gespeichert, wie es zur Erfüllung der jeweiligen Zwecke
              erforderlich ist.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-4">8. Änderungen dieser Erklärung</h2>
            <p className="text-muted-foreground">
              Wir behalten uns vor, diese Datenschutzerklärung bei Bedarf anzupassen.
            </p>
          </section>
        </article>
      </div>
    </div>
  )
}
