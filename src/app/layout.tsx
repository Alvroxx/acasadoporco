import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0E0C0B",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "A Casa do Porco Bar | Alta Gastronomia Caipira no Centro de São Paulo",
  description:
    "Da Roça para o Centro. Entre os melhores restaurantes do mundo pelo The World's 50 Best Restaurants. Menu degustação, Porco San Zé e coquetelaria autoral na Rua Araújo, 124 — República, São Paulo.",
  keywords: [
    "A Casa do Porco",
    "A Casa do Porco Bar",
    "Jefferson Rueda",
    "Janaína Torres",
    "World's 50 Best Restaurants",
    "Porco San Zé",
    "Restaurante São Paulo Centro",
    "Menu Degustação São Paulo",
    "Alta Gastronomia Brasileira",
  ],
  openGraph: {
    title: "A Casa do Porco Bar — São Paulo",
    description:
      "Da Roça para o Centro. Alta gastronomia brasileira democrática e autoral na Rua Araújo, 124 — República, São Paulo.",
    type: "website",
    locale: "pt_BR",
    siteName: "A Casa do Porco Bar",
    images: [
      {
        url: "/images/hero-porco-san-ze.jpg",
        width: 1600,
        height: 900,
        alt: "Porco San Zé — A Casa do Porco Bar, São Paulo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "A Casa do Porco Bar — São Paulo",
    description:
      "Da Roça para o Centro. Entre os melhores restaurantes do mundo, na Rua Araújo, 124 — República, São Paulo.",
    images: ["/images/hero-porco-san-ze.jpg"],
  },
};

const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "A Casa do Porco Bar",
  description:
    "Restaurante de alta gastronomia brasileira contemporânea focado na carne suína caipira e na culinária da roça no centro de São Paulo.",
  url: "https://acasadoporco.com.br",
  telephone: "+55-11-3258-2578",
  email: "eventos@acasadoporco.com.br",
  servesCuisine: ["Brazilian", "Contemporary Brazilian", "Fine Dining"],
  priceRange: "$$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rua Araújo, 124",
    addressLocality: "São Paulo",
    addressRegion: "SP",
    postalCode: "01220-020",
    addressCountry: "BR",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "12:00",
      closes: "23:59",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Sunday"],
      opens: "12:00",
      closes: "17:00",
    },
  ],
  acceptsReservations: "https://tagme.com.br/smartlink/616efc96ffe80e0011e599d8",
  sameAs: ["https://www.instagram.com/acasadoporcobar/"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${cormorant.variable} ${jakarta.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[#0E0C0B] text-[#F4EFE6] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
