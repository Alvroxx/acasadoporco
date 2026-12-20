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
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://acasadoporco.com.br"
  ),
  title: "A Casa do Porco Bar | Cozinha Caipira no Centro de São Paulo",
  description:
    "Um santuário suíno na Rua Araújo, 124 — República, São Paulo. Menu Degustação Porco D.O.C., Porco San Zé, PF Executivo, Delivery iFood e reservas oficiais via Tagme.",
  keywords: [
    "A Casa do Porco",
    "A Casa do Porco Bar",
    "Jefferson Rueda",
    "Janaína Torres",
    "Porco D.O.C.",
    "Porco San Zé",
    "World's 50 Best Restaurants",
    "Restaurante República São Paulo",
    "Menu Degustação São Paulo",
  ],
  openGraph: {
    title: "A Casa do Porco Bar — São Paulo",
    description:
      "Cozinha caipira e aproveitamento integral do porco na Rua Araújo, 124 — República, São Paulo.",
    type: "website",
    locale: "pt_BR",
    siteName: "A Casa do Porco Bar",
    images: [
      {
        url: "/images/official/real-w50-01.jpg",
        width: 920,
        height: 600,
        alt: "Salão e Balcão Oficial — A Casa do Porco Bar, São Paulo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "A Casa do Porco Bar — São Paulo",
    description:
      "Cozinha caipira e aproveitamento integral do porco na Rua Araújo, 124 — República, São Paulo.",
    images: ["/images/official/real-w50-01.jpg"],
  },
};

const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "A Casa do Porco Bar",
  description:
    "Um santuário suíno no centro de São Paulo. Cozinha caipira, Menu Degustação Porco D.O.C., Porco San Zé e charcutaria artesanal Porco Real.",
  url: "https://acasadoporco.com.br",
  telephone: "+55-11-3258-2578",
  email: "eventos@acasadoporco.com.br",
  servesCuisine: ["Brazilian", "Caipira", "Contemporary Brazilian"],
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
  acceptsReservations:
    "https://reservation-widget.tagme.com.br/smartlink/616efc96ffe80e0011e599d8",
  hasMenu: "https://www.qrmenu.net.br/casadoporco/",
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
