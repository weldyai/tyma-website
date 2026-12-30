import type { Metadata } from "next";
import { LandingHeader } from "@/components/LandingHeader";
import { LandingFooter } from "@/components/LandingFooter";
import Link from "next/link";
import { WHATSAPP, PHONE_TEL } from "@/lib/social-config";

const SITE_URL = "https://www.tymamakeupartist.com";
const PAGE_URL = `${SITE_URL}/maquillage-mariage-rabat`;

export const metadata: Metadata = {
  title: "Makeup Artist Rabat — Maquillage Mariée",
  description:
    "Tyma, makeup artist professionnelle, se déplace à Rabat pour votre mariage. Keswa et takchita, 11+ ans d'expérience, 500+ mariées, note 4,8/5 sur Google.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: "Makeup Artist Rabat — Maquillage Mariée | Tyma",
    description: "Makeup artist professionnelle disponible à Rabat pour votre mariage. Longue tenue garantie.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Tyma — Makeup Artist Rabat" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Maquillage Mariée à Rabat",
  "serviceType": "Maquillage de mariage",
  "areaServed": { "@type": "City", "name": "Rabat" },
  "provider": { "@id": "https://www.tymamakeupartist.com/#business" },
  "url": PAGE_URL,
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Accueil", "item": SITE_URL },
    { "@type": "ListItem", "position": 2, "name": "Maquillage Mariage Rabat", "item": PAGE_URL },
  ],
};

const FAQS = [
  { q: "Tyma se déplace-t-elle à Rabat ?", a: "Oui, basée à Casablanca, Tyma se déplace à Rabat, Salé et Témara, à domicile ou sur le lieu de l'événement." },
  { q: "Combien de temps tient le maquillage de mariée ?", a: "Le maquillage est conçu pour tenir de 12 à 16h, de quoi traverser une longue journée de mariage traditionnel." },
  { q: "Combien de temps prévoir pour la mise en beauté le jour J ?", a: "Une séance mariée dure entre 2h30 et 3h30 selon la complexité du look. Partez de l'heure à laquelle vous devez être prête et comptez à rebours." },
  { q: "Y a-t-il des frais de déplacement pour Rabat ?", a: "Des frais de déplacement peuvent s'appliquer selon la distance. Demandez votre devis sur WhatsApp en précisant le lieu exact." },
  { q: "Quand réserver pour un mariage à Rabat ?", a: "Les dates de mariage se réservent 3 à 6 mois à l'avance. Les réservations pour la saison 2027 sont ouvertes." },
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

export default function RabatPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <LandingHeader />

      <main>
        <section className="pt-40 pb-20" style={{ background: "var(--s0)" }}>
          <div className="max-w-4xl mx-auto px-5">
            <p className="type-label mb-4" style={{ color: "var(--gold)" }}>Rabat</p>
            <h1 className="type-section mb-6" style={{ color: "var(--t0)" }}>
              Makeup Artist à Rabat<br />
              <span style={{ color: "var(--gold)", fontStyle: "italic" }}>pour votre mariage</span>
            </h1>
            <p className="text-base leading-relaxed max-w-2xl mb-8" style={{ color: "var(--t1)" }}>
              Basée à Casablanca, Tyma se déplace régulièrement à Rabat pour le maquillage de mariée.
              Plus de 11 ans d&apos;expérience, plus de 500 mariées sublimées, note 4,8/5 sur Google (44 avis).
              Maquillage longue tenue conçu pour résister 12 à 16h, parfait pour les longues
              journées de mariage traditionnel.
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
              Pourquoi choisir Tyma à Rabat
            </h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {[
                { title: "Déplacement à Rabat et environs", text: "À domicile ou sur le lieu de l'événement, à Rabat, Salé et Témara. Des frais de déplacement peuvent s'appliquer selon la distance." },
                { title: "Maîtrise du mariage marocain traditionnel", text: "Keswa, takchita, changements de tenues et codes de la mariée marocaine parfaitement maîtrisés." },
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
            <h2 className="type-section mb-6" style={{ color: "var(--t0)", fontSize: "clamp(2rem, 3.5vw, 3rem)" }}>
              Préparer votre mariage à Rabat
            </h2>
            <p className="text-base leading-relaxed max-w-2xl mb-8" style={{ color: "var(--t1)" }}>
              Environ 90 km séparent Casablanca de Rabat par l&apos;autoroute. Le trajet se prévoit dès la réservation :
              indiquez la date, le lieu exact (domicile, villa, salle ou hôtel) et l&apos;heure à laquelle vous devez être prête.
            </p>
            <div className="grid sm:grid-cols-3 gap-5">
              {[
                { title: "À Rabat", text: "Agdal, Hay Riad, Souissi, Hassan ou un autre quartier : précisez l'adresse et les conditions d'accès pour caler l'heure d'arrivée." },
                { title: "À Salé et Témara", text: "Les deux villes voisines sont aussi desservies, à domicile ou sur le lieu de la fête." },
                { title: "Vos tenues et vos inspirations", text: "Envoyez sur WhatsApp les tenues prévues (keswa, takchita, caftan, robe) et quelques photos du rendu souhaité." },
              ].map((f) => (
                <div key={f.title} className="service-card !p-6 !rounded-2xl">
                  <h3 className="text-base font-semibold mb-2" style={{ color: "var(--t0)", fontFamily: "var(--font-display)" }}>{f.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--t1)" }}>{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20" style={{ background: "var(--s1)" }}>
          <div className="max-w-3xl mx-auto px-5 text-center">
            <h2 className="type-section mb-4" style={{ color: "var(--t0)", fontSize: "clamp(2rem, 3.5vw, 3rem)" }}>
              Réservez votre date à Rabat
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
