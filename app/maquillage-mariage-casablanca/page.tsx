import type { Metadata } from "next";
import { LandingHeader } from "@/components/LandingHeader";
import { LandingFooter } from "@/components/LandingFooter";
import Link from "next/link";
import Image from "next/image";
import { WHATSAPP, PHONE_TEL } from "@/lib/social-config";

const SITE_URL = "https://www.tymamakeupartist.com";
const PAGE_URL = `${SITE_URL}/maquillage-mariage-casablanca`;

export const metadata: Metadata = {
  title: "Makeup Artist Casablanca — Maquillage Mariée",
  description:
    "Tyma, makeup artist professionnelle à Casablanca. Maquillage mariée, keswa et takchita, 11+ ans d'expérience, 500+ mariées, note 4,8/5 sur Google.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: "Makeup Artist Casablanca — Maquillage Mariée | Tyma",
    description: "Makeup artist professionnelle à Casablanca, spécialisée mariage. Longue tenue garantie.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Tyma — Makeup Artist Casablanca" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Maquillage Mariée à Casablanca",
  "serviceType": "Maquillage de mariage",
  "areaServed": { "@type": "City", "name": "Casablanca" },
  "provider": { "@id": "https://www.tymamakeupartist.com/#business" },
  "url": PAGE_URL,
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Accueil", "item": SITE_URL },
    { "@type": "ListItem", "position": 2, "name": "Maquillage Mariage Casablanca", "item": PAGE_URL },
  ],
};

const FAQS = [
  { q: "Tyma se déplace-t-elle pour le maquillage de mariée à Casablanca ?", a: "Oui, Tyma se déplace à domicile ou sur le lieu de l'événement à Casablanca et ses environs." },
  { q: "Combien de temps tient le maquillage de mariée ?", a: "Le maquillage est conçu pour tenir de 12 à 16h, de quoi traverser une longue journée de mariage traditionnel." },
  { q: "Quel est le prix d'un maquillage de mariée à Casablanca avec Tyma ?", a: "Le tarif est établi sur devis gratuit. Il dépend du type de prestation, de la complexité du look et du lieu. Envoyez la date et le lieu de l'événement sur WhatsApp." },
];

const REALISATIONS = [
  { src: "/gallery/hero-2.jpg", alt: "Mariée marocaine en tenue bordeaux et couronne dorée, maquillée par Tyma" },
  { src: "/gallery/hero-1.jpg", alt: "Mariée en tenue blanche et diadème, maquillée par Tyma" },
  { src: "/gallery/hero-3.jpg", alt: "Mariée en caftan brodé or et vert, maquillée par Tyma" },
];

const DEVIS = [
  { title: "La prestation", text: "Mariée, soirée ou invitée, shooting photo : chaque format demande un temps et une préparation différents." },
  { title: "La complexité du look", text: "Une séance mariée dure entre 2h30 et 3h30 selon le look souhaité." },
  { title: "Le lieu", text: "Des frais de déplacement peuvent s'appliquer selon la distance." },
  { title: "Le jour J", text: "Précisez le nombre de tenues et les retouches souhaitées pour obtenir un devis juste." },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": FAQS.map((f) => ({
    "@type": "Question",
    "name": f.q,
    "acceptedAnswer": { "@type": "Answer", "text": f.a },
  })),
};

export default function CasablancaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <LandingHeader />

      <main>
        <section className="pt-40 pb-20" style={{ background: "var(--s0)" }}>
          <div className="max-w-4xl mx-auto px-5">
            <p className="type-label mb-4" style={{ color: "var(--gold)" }}>Casablanca</p>
            <h1 className="type-section mb-6" style={{ color: "var(--t0)" }}>
              Makeup Artist à Casablanca<br />
              <span style={{ color: "var(--gold)", fontStyle: "italic" }}>pour votre mariage</span>
            </h1>
            <p className="text-base leading-relaxed max-w-2xl mb-8" style={{ color: "var(--t1)" }}>
              <Link href="/" className="underline" style={{ color: "var(--gold)" }}>Tyma</Link>{" "}est makeup artist professionnelle à Casablanca depuis plus de 11 ans, spécialisée
              dans le maquillage de mariée. Plus de 500 mariées sublimées, note 4,8/5 sur Google (44 avis).
              Déplacement à domicile ou sur le lieu de l&apos;événement à Casablanca et ses environs,
              maquillage longue tenue conçu pour résister 12 à 16h — du matin jusqu&apos;au bout de la nuit.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-gold">WhatsApp</a>
              <a href={PHONE_TEL} className="btn-outline">Appeler</a>
            </div>
          </div>
        </section>

        <section className="py-20" style={{ background: "var(--s1)" }}>
          <div className="max-w-4xl mx-auto px-5">
            <h2 className="type-section mb-8" style={{ color: "var(--t0)", fontSize: "clamp(2rem, 3.5vw, 3rem)" }}>
              Pourquoi choisir Tyma à Casablanca
            </h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {[
                { title: "Maîtrise du mariage marocain traditionnel", text: "Keswa, takchita, changements de tenues et codes de la mariée marocaine parfaitement maîtrisés." },
                { title: "Réseau de wedding planners & négafas", text: "Collaboration régulière avec les meilleurs professionnels du mariage à Casablanca pour un jour J parfaitement coordonné." },
                { title: "Deux styles au choix", text: "Glamour oriental chargé et nacré, ou soft glam naturel et lumineux — selon votre personnalité." },
              ].map((f) => (
                <div key={f.title} className="service-card !p-6 !rounded-2xl">
                  <h3 className="text-base font-semibold mb-2" style={{ color: "var(--t0)", fontFamily: "var(--font-display)" }}>{f.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--t1)" }}>{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20" style={{ background: "var(--s0)" }}>
          <div className="max-w-4xl mx-auto px-5">
            <h2 className="type-section mb-8" style={{ color: "var(--t0)", fontSize: "clamp(2rem, 3.5vw, 3rem)" }}>
              Réalisations mariée
            </h2>
            <div className="grid sm:grid-cols-3 gap-5">
              {REALISATIONS.map((r) => (
                <Image key={r.src} src={r.src} alt={r.alt} width={600} height={800} sizes="(min-width: 640px) 33vw, 100vw" className="w-full h-auto rounded-2xl" />
              ))}
            </div>
          </div>
        </section>

        <section className="py-20" style={{ background: "var(--s1)" }}>
          <div className="max-w-4xl mx-auto px-5">
            <h2 className="type-section mb-6" style={{ color: "var(--t0)", fontSize: "clamp(2rem, 3.5vw, 3rem)" }}>
              Le mariage marocain à Casablanca
            </h2>
            <p className="text-base leading-relaxed max-w-3xl" style={{ color: "var(--t1)" }}>
              Un mariage marocain à Casablanca s&apos;étale sur toute une journée, avec la keswa, la takchita et
              plusieurs changements de tenues. Tyma adapte le maquillage à chaque passage de la mariée. Elle se déplace à domicile ou sur le lieu de réception le jour J.
              Découvrez les <Link href="/tarifs" className="underline" style={{ color: "var(--gold)" }}>tarifs</Link> ou la{" "}
              <Link href="/formation-maquillage-casablanca" className="underline" style={{ color: "var(--gold)" }}>formation maquillage à Casablanca</Link>.
            </p>
          </div>
        </section>

        <section className="py-20" style={{ background: "var(--s0)" }}>
          <div className="max-w-4xl mx-auto px-5">
            <h2 className="type-section mb-8" style={{ color: "var(--t0)", fontSize: "clamp(2rem, 3.5vw, 3rem)" }}>
              Ce qui fait varier votre devis
            </h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {DEVIS.map((d) => (
                <div key={d.title} className="service-card !p-6 !rounded-2xl">
                  <h3 className="text-base font-semibold mb-2" style={{ color: "var(--t0)", fontFamily: "var(--font-display)" }}>{d.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--t1)" }}>{d.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20" style={{ background: "var(--s1)" }}>
          <div className="max-w-3xl mx-auto px-5 text-center">
            <h2 className="type-section mb-4" style={{ color: "var(--t0)", fontSize: "clamp(2rem, 3.5vw, 3rem)" }}>
              Réservez votre date à Casablanca
            </h2>
            <p className="text-sm mb-8" style={{ color: "var(--t2)" }}>
              Les dates de mariage se réservent plusieurs mois à l&apos;avance. Contactez Tyma dès que votre date est fixée.{" "}
              Consultez les <Link href="/tarifs" className="underline" style={{ color: "var(--gold)" }}>tarifs</Link>.
            </p>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-gold">Contacter sur WhatsApp</a>
          </div>
        </section>

        <section className="py-20" style={{ background: "var(--s0)" }}>
          <div className="max-w-4xl mx-auto px-5">
            <h2 className="type-section mb-8" style={{ color: "var(--t0)", fontSize: "clamp(2rem, 3.5vw, 3rem)" }}>
              Questions fréquentes
            </h2>
            <div className="grid gap-5">
              {FAQS.map((f) => (
                <div key={f.q} className="service-card !p-6 !rounded-2xl">
                  <h3 className="text-base font-semibold mb-2" style={{ color: "var(--t0)", fontFamily: "var(--font-display)" }}>{f.q}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--t1)" }}>{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <LandingFooter />

      <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="wa-float" aria-label="WhatsApp">
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.123.555 4.118 1.528 5.849L.073 23.927l6.235-1.435A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.89 0-3.656-.497-5.19-1.367l-.372-.216-3.7.852.878-3.592-.24-.384A9.945 9.945 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
        </svg>
      </a>
    </>
  );
}
