import type { Metadata } from "next";
import { LandingHeader } from "@/components/LandingHeader";
import { LandingFooter } from "@/components/LandingFooter";
import Link from "next/link";
import { WHATSAPP, PHONE_TEL } from "@/lib/social-config";

const SITE_URL = "https://www.tymamakeupartist.com";
const PAGE_URL = `${SITE_URL}/wedding-makeup-marrakech`;

export const metadata: Metadata = {
  title: "Wedding Makeup Artist Marrakech — Destination Wedding",
  description:
    "Tyma, professional makeup artist available in Marrakech for destination weddings. Moroccan bridal makeup (keswa, takchita) and modern glam, 11+ years experience, 500+ brides, 4.8/5 on Google.",
  alternates: { canonical: PAGE_URL, languages: { en: PAGE_URL } },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: "Wedding Makeup Artist Marrakech — Destination Wedding | Tyma",
    description: "Professional bridal makeup artist for destination weddings in Marrakech, Morocco. Long-lasting results built for the full wedding day.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Tyma — Wedding Makeup Artist Marrakech" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Bridal Makeup in Marrakech",
  "serviceType": "Wedding makeup",
  "areaServed": { "@type": "City", "name": "Marrakech" },
  "provider": { "@id": "https://www.tymamakeupartist.com/#business" },
  "url": PAGE_URL,
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE_URL },
    { "@type": "ListItem", "position": 2, "name": "Wedding Makeup Marrakech", "item": PAGE_URL },
  ],
};

const FAQS = [
  { q: "Is Tyma available for destination weddings in Marrakech?", a: "Yes, Tyma is available in Marrakech for destination weddings, including riad and hotel weddings." },
  { q: "How long does the bridal makeup last?", a: "The makeup is built to last 12 to 16 hours, through heat, dancing and long wedding days." },
  { q: "How much time should I plan on the wedding day?", a: "A bridal session takes between 2.5 and 3.5 hours, depending on the look. Count backwards from the time you need to be ready." },
  { q: "Are there travel fees for Marrakech?", a: "Travel fees may apply depending on the distance. Ask for your quote on WhatsApp and mention the exact venue." },
  { q: "I live abroad. Can we prepare from a distance?", a: "Yes. Send your date, venue, outfits and inspiration photos on WhatsApp. Tyma speaks French, Arabic and English." },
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

export default function MarrakechPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <div lang="en">
        <LandingHeader homeLabel="Home" />

        <main>
          <section className="pt-40 pb-20" style={{ background: "var(--s0)" }}>
            <div className="max-w-4xl mx-auto px-5">
              <p className="type-label mb-4" style={{ color: "var(--gold)" }}>Marrakech</p>
              <h1 className="type-section mb-6" style={{ color: "var(--t0)" }}>
                Wedding Makeup Artist<br />
                <span style={{ color: "var(--gold)", fontStyle: "italic" }}>in Marrakech</span>
              </h1>
              <p className="text-base leading-relaxed max-w-2xl mb-8" style={{ color: "var(--t1)" }}>
                Tyma is a professional makeup artist with 11+ years of experience, available in Marrakech
                for destination weddings. Over 500 brides styled, rated 4.8/5 on Google (44 reviews).
                Long-lasting makeup built to withstand heat and long celebration
                hours — from morning to the last dance.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-gold">WhatsApp</a>
                <a href={PHONE_TEL} className="btn-outline">Call</a>
              </div>
            </div>
          </section>

          <section className="py-20" style={{ background: "var(--s1)" }}>
            <div className="max-w-4xl mx-auto px-5">
              <h2 className="type-section mb-8" style={{ color: "var(--t0)", fontSize: "clamp(2rem, 3.5vw, 3rem)" }}>
                Why brides choose Tyma in Marrakech
              </h2>
              <div className="grid sm:grid-cols-2 gap-5">
                {[
                  { title: "Built for Marrakech heat", text: "Long-lasting, waterproof, HD products designed to hold through heat, dancing and long wedding days — 12 to 16 hours of wear." },
                  { title: "Moroccan bridal expertise", text: "Full mastery of traditional Moroccan bridal codes — keswa, takchita, multiple outfit changes throughout the night." },
                  { title: "Modern glam or traditional", text: "From soft natural glam to rich oriental glamour — a look tailored to your style, available for riad and hotel weddings." },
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
                Planning a wedding in Marrakech
              </h2>
              <p className="text-base leading-relaxed max-w-2xl mb-8" style={{ color: "var(--t1)" }}>
                Tyma is based in Casablanca, about 240 km from Marrakech. Share your date, your venue and the time you
                need to be ready when you book, so travel can be planned around your day.
              </p>
              <div className="grid sm:grid-cols-3 gap-5">
                {[
                  { title: "Riads in the Medina", text: "Many Medina riads cannot be reached by car. Send the meeting point and walking directions ahead of time." },
                  { title: "Palmeraie, Hivernage, Guéliz", text: "For a villa or hotel wedding, send the address and how to get in, and set aside a room with good light." },
                  { title: "Summer weddings", text: "Summer days in Marrakech are very hot. Get ready in a cool room and tell Tyma if the celebration is outdoors." },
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
                Book your Marrakech wedding date
              </h2>
              <p className="text-sm mb-8" style={{ color: "var(--t2)" }}>
                Wedding dates are booked months in advance. Get in touch as soon as your date is confirmed.{" "}
                See our <Link href="/tarifs" className="underline" style={{ color: "var(--gold)" }}>pricing</Link>.
              </p>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-gold">Contact on WhatsApp</a>
            </div>
          </section>

          <section className="py-20" style={{ background: "var(--s0)" }}>
            <div className="max-w-4xl mx-auto px-5">
              <h2 className="type-section mb-8" style={{ color: "var(--t0)", fontSize: "clamp(2rem, 3.5vw, 3rem)" }}>
                Frequently asked questions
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

      </div>

      <div lang="fr">
        <LandingFooter />
      </div>

      <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="wa-float" aria-label="WhatsApp">
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.123.555 4.118 1.528 5.849L.073 23.927l6.235-1.435A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.89 0-3.656-.497-5.19-1.367l-.372-.216-3.7.852.878-3.592-.24-.384A9.945 9.945 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
        </svg>
      </a>
    </>
  );
}
