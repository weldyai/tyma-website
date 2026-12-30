import type { Metadata } from "next";
import { Raleway, DM_Sans } from "next/font/google";
import "./globals.css";

const raleway = Raleway({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

const SITE_URL = "https://www.tymamakeupartist.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Tyma Makeup Artist Casablanca — Note 4,8/5 (44 avis)",
    template: "%s | Tyma Makeup Artist",
  },
  description:
    "Makeup artist à Casablanca, 4,8/5 sur Google (44 avis). Maquillage mariée, soirée, shooting et cours privés. Rabat et Marrakech sur rendez-vous.",
  authors: [{ name: "Tyma Makeup Artist" }],
  creator: "Tyma Makeup Artist",
  publisher: "Tyma Makeup Artist",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
    languages: { "fr-MA": SITE_URL },
  },
  openGraph: {
    type: "website",
    locale: "fr_MA",
    url: SITE_URL,
    siteName: "Tyma Makeup Artist",
    title: "Tyma Makeup Artist | Maquilleuse Professionnelle au Maroc",
    description:
      "Makeup artist à Casablanca — note 4,8/5 (44 avis Google). Mariages, soirées, shootings, cours privés. 11+ ans d'expérience, 500+ clientes satisfaites.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Tyma Makeup Artist – Maquilleuse professionnelle de luxe au Maroc",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tyma Makeup Artist | Maquilleuse Professionnelle au Maroc",
    description:
      "Maquilleuse professionnelle au Maroc. Mariages, soirées, shootings, cours privés. 500+ clientes satisfaites.",
    images: ["/og-image.jpg"],
  },
  other: {
    "geo.region": "MA",
    "geo.placename": "Maroc",
    "geo.country": "Morocco",
    "geo.position": "33.5270151;-7.6495311",
    "ICBM": "33.5270151, -7.6495311",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      "url": SITE_URL,
      "name": "Tyma Makeup Artist | Maquilleuse Professionnelle au Maroc",
      "description": "Tyma est une maquilleuse professionnelle au Maroc avec 11+ ans d'expérience, spécialisée en maquillage mariée, soirée, shooting photo et cours privés. Elle intervient à Casablanca, Rabat, Marrakech, Fès, Tanger et partout au Maroc.",
      "inLanguage": "fr",
      "isPartOf": { "@id": `${SITE_URL}/#website` },
      "about": { "@id": `${SITE_URL}/#business` },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": ["h1", "#a-propos p", "#faq h3"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      "url": SITE_URL,
      "name": "Tyma Makeup Artist",
      "inLanguage": "fr",
      "publisher": { "@id": `${SITE_URL}/#business` },
    },
    {
      "@type": ["BeautySalon", "LocalBusiness"],
      "@id": `${SITE_URL}/#business`,
      "name": "Tyma Makeup Artist",
      "alternateName": ["Tyma Makeup Artist Casablanca", "Tyma Beauty", "Tyma Makeup"],
      "description": "Tyma est une maquilleuse professionnelle au Maroc avec plus de 11 ans d'expérience. Elle est spécialisée en maquillage de mariée, maquillage de soirée et gala, maquillage pour shooting photo, et cours de maquillage privés. Elle a maquillé plus de 500 clientes satisfaites et dispose d'une note de 4,8/5 sur Google (44 avis). Tyma se déplace à domicile ou reçoit en studio au Maroc.",
      "url": SITE_URL,
      "telephone": "+212694863646",
      "image": `${SITE_URL}/og-image.jpg`,
      "logo": `${SITE_URL}/og-image.jpg`,
      "priceRange": "$$",
      "knowsLanguage": ["fr", "ar", "en"],
      "availableLanguage": ["fr", "ar", "en"],
      "currenciesAccepted": "MAD",
      "paymentAccepted": "Cash, Virement bancaire",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Bd Abou Bakr Al Kadiri panorama offices immeuble 3 office numéro 6",
        "postalCode": "20200",
        "addressLocality": "Casablanca",
        "addressCountry": "MA",
        "description": "Quartier Sidi Maârouf, Casablanca",
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "33.5270151",
        "longitude": "-7.6495311",
      },
      "hasMap": "https://maps.app.goo.gl/zGSM3uYb2D1Eqwiq8",
      "areaServed": [
        { "@type": "City", "name": "Casablanca", "addressCountry": "MA" },
        { "@type": "City", "name": "Rabat", "addressCountry": "MA" },
        { "@type": "City", "name": "Marrakech", "addressCountry": "MA" },
        { "@type": "City", "name": "Fès", "addressCountry": "MA" },
        { "@type": "City", "name": "Tanger", "addressCountry": "MA" },
        { "@type": "City", "name": "Agadir", "addressCountry": "MA" },
        { "@type": "City", "name": "Meknès", "addressCountry": "MA" },
        { "@type": "Country", "name": "Maroc" },
      ],
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
          "description": "Sur rendez-vous uniquement — 7j/7 selon disponibilités",
        },
      ],
      "sameAs": [
        "https://www.instagram.com/tymabeauty/",
        "https://www.facebook.com/tymamakeupartist/",
        "https://www.tiktok.com/@tyma.beauty",
        "https://www.youtube.com/@TymaBeauty",
        "https://maps.app.goo.gl/zGSM3uYb2D1Eqwiq8",
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Services de maquillage professionnel au Maroc",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Maquillage Mariée",
              "description": "Look sur-mesure pour le jour J. Longue tenue garantie, produits haut de gamme. Disponible à Casablanca, Rabat, Marrakech et partout au Maroc.",
              "provider": { "@id": `${SITE_URL}/#business` },
            },
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Maquillage Shooting Photo",
              "description": "Maquillage conçu pour sublimer sous tous les objectifs, toutes lumières. Studio et extérieur.",
              "provider": { "@id": `${SITE_URL}/#business` },
            },
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Maquillage Événements",
              "description": "Gala, soirée, anniversaire, remise de diplôme. Présence et éclat assurés pour chaque occasion.",
              "provider": { "@id": `${SITE_URL}/#business` },
            },
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Cours de Maquillage Privés",
              "description": "Formation individuelle aux techniques professionnelles de maquillage. Séance personnalisée adaptée à votre niveau.",
              "provider": { "@id": `${SITE_URL}/#business` },
            },
          },
        ],
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.8",
        "reviewCount": "44",
        "bestRating": "5",
        "worstRating": "1",
      },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      "name": "Tyma",
      "jobTitle": "Maquilleuse professionnelle",
      "description": "Tyma est une maquilleuse professionnelle marocaine avec plus de 11 ans d'expérience dans le maquillage de mariée, soirée et shooting photo. Elle a maquillé plus de 500 clientes au Maroc.",
      "worksFor": { "@id": `${SITE_URL}/#business` },
      "sameAs": [
        "https://www.instagram.com/tymabeauty/",
        "https://www.facebook.com/tymamakeupartist/",
      ],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${raleway.variable} ${dmSans.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-MY55780SP1" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-MY55780SP1');
            `,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '1934670790528925');
              fbq('track', 'PageView');

              document.addEventListener('click', function(e) {
                var link = e.target.closest ? e.target.closest('a[href*="wa.me"]') : null;
                if (link && window.fbq) {
                  fbq('track', 'Contact');
                }
              }, true);
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1934670790528925&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
      </body>
    </html>
  );
}
