import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export const metadata = {
  title: "AGB | Royal Quality Services",
  description: "Allgemeine Geschäftsbedingungen der Royal Quality Services GmbH i.G.",
}

export default function AGBPage() {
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
          <h1 className="font-serif text-4xl font-bold text-foreground mb-4">Allgemeine Geschäftsbedingungen (AGB)</h1>
          <p className="text-muted-foreground text-lg mb-8">Royal Quality Services GmbH i.G.</p>

          <section className="mb-10">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-4">1. Geltungsbereich</h2>
            <p className="text-muted-foreground">
              Diese AGB gelten für alle Dienstleistungen der Royal Quality Services GmbH i.G. gegenüber Auftraggebern.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-4">2. Dienstleistungen</h2>
            <p className="text-muted-foreground mb-4">Die Royal Quality Services GmbH i.G. bietet u.a.:</p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
              <li>Allgemeine Dienstleistungen im Bereich des Flughafenbetriebs und außerhalb</li>
              <li>Bodenabfertigungsdienste</li>
              <li>Reinigungsdienste (Cleaning)</li>
              <li>Transport- und Logistikleistungen</li>
              <li>Winterdienste</li>
              <li>Vermittlung und Überlassung von Personal</li>
            </ul>
            <p className="text-muted-foreground mt-4">
              Der genaue Leistungsumfang wird im jeweiligen Auftrag definiert.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-4">3. Vertragsschluss</h2>
            <p className="text-muted-foreground">
              Ein Vertrag kommt durch schriftliche/mündliche Zustimmung oder durch Annahme eines Angebots zustande.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-4">4. Vergütung</h2>
            <div className="bg-primary/10 border border-primary/20 p-6 rounded-lg">
              <p className="text-foreground font-semibold mb-2">
                Die Bezahlung erfolgt nach Fertigstellung per Rechnung.
              </p>
              <p className="text-muted-foreground">
                Alle Preise verstehen sich netto, zzgl. gesetzlicher Umsatzsteuer.
              </p>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-4">5. Vertragslaufzeiten</h2>
            <div className="bg-primary/10 border border-primary/20 p-6 rounded-lg">
              <p className="text-foreground font-semibold mb-2">Es bestehen keine Mindestlaufzeiten.</p>
              <p className="text-muted-foreground">
                Standardmäßig handelt es sich um Einzelaufträge, sofern nicht anders vereinbart.
              </p>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-4">6. Haftung</h2>
            <p className="text-muted-foreground">
              Die Firma haftet nur für Schäden, die auf vorsätzlichem oder grob fahrlässigem Verhalten beruhen.
              Weitergehende Ansprüche sind ausgeschlossen.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-4">7. Personalüberlassung</h2>
            <p className="text-muted-foreground">
              Sofern Personal überlassen wird, gelten zusätzlich die Regelungen des Arbeitnehmerüberlassungsgesetzes
              (AÜG), soweit anwendbar.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-4">8. Stornierung</h2>
            <p className="text-muted-foreground mb-2">Stornierungen müssen schriftlich erfolgen.</p>
            <p className="text-muted-foreground">Bereits erbrachte Leistungen werden vollständig abgerechnet.</p>
          </section>

          <section className="mb-10">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-4">9. Schlussbestimmungen</h2>
            <p className="text-muted-foreground mb-2">Es gilt deutsches Recht.</p>
            <p className="text-muted-foreground">Gerichtsstand ist – soweit zulässig – der Sitz des Unternehmens.</p>
          </section>
        </article>
      </div>
    </div>
  )
}
