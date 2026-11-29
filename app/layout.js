import "./globals.css";
import { Sora, Poppins } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingContactBar from "@/components/ui/FloatingContactBar";
import MonetagAds from "@/components/ui/MonetagAds";

const sora = Sora({ subsets: ["latin"], variable: "--font-sora" });
const poppins = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font-poppins" });

export const metadata = {
  metadataBase: new URL("https://www.samarthajourneys.in"),
  title: {
    default: "Force Traveller on Rent in Ghoti & Nashik | Shree Swami Samartha Tours & Travels",
    template: "%s | Shree Swami Samartha Tours & Travels",
  },
  description: "Book premium AC Force Traveller rental in Ghoti, Nashik & Maharashtra. Shirdi tours, Igatpuri trips, Harihar Fort, Kalsubai trek, wedding & corporate travel. Call +91 9373545169.",
  keywords: [
    "Force Traveller on rent Ghoti", "Force Traveller on rent Nashik", "traveller rental Ghoti",
    "travel agency Ghoti", "tour operator Ghoti", "Force Traveller near me Ghoti",
    "traveller booking Ghoti Nashik", "traveller rental Maharashtra",
    "17 seater traveller on rent Nashik", "17 seater traveller Ghoti",
    "AC traveller booking Nashik", "luxury traveller rental Maharashtra",
    "tempo traveller booking Ghoti", "tempo traveller Nashik",
    "Shirdi tour package from Nashik", "Shirdi traveller booking",
    "Sai Baba temple trip Maharashtra", "Trimbakeshwar tour package",
    "Igatpuri tour package", "Igatpuri monsoon trip", "Igatpuri sightseeing",
    "Harihar Fort trip", "Harihar Fort trekking transport",
    "Kalsubai peak trek travel", "Anjaneri Fort tour",
    "Bhandardara tour", "Bhavali Dam trip",
    "wedding traveller booking Maharashtra", "marriage traveller service Nashik",
    "corporate traveller rental Nashik", "employee transportation Nashik",
    "group travel Maharashtra", "family tour Maharashtra",
    "Maharashtra tour packages", "weekend trips Maharashtra",
    "best travel agency Ghoti", "best travel agency Nashik",
    "traveller near me", "travel agency near me", "force traveller near me",
    "tour operator near me Nashik", "Nashik sightseeing tours",
    "Nashik temple tour", "Nashik family trip", "Nashik weekend tours",
    "Sahyadri trekking trips", "pilgrimage tours Maharashtra",
    "Goa trip from Nashik", "long distance traveller rental",
    "Maharashtra tours and travels", "corporate travel Nashik", "group travel Maharashtra"
  ],
  authors: [{ name: "Shree Swami Samartha Tours & Travels", url: "https://www.samarthajourneys.in" }],
  creator: "Shree Swami Samartha Tours & Travels",
  publisher: "Shree Swami Samartha Tours & Travels",
  category: "Travel & Tourism",
  classification: "Travel Agency, Vehicle Rental, Tour Operator",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
    other: [
      { rel: "icon", type: "image/png", sizes: "32x32", url: "/favicon-32x32.png" },
      { rel: "icon", type: "image/png", sizes: "16x16", url: "/favicon-16x16.png" },
      { rel: "icon", type: "image/png", sizes: "192x192", url: "/android-chrome-192x192.png" },
      { rel: "icon", type: "image/png", sizes: "512x512", url: "/android-chrome-512x512.png" },
    ],
  },
  manifest: "/site.webmanifest",
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://www.samarthajourneys.in",
    languages: { "en-IN": "https://www.samarthajourneys.in" },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.samarthajourneys.in",
    siteName: "Shree Swami Samartha Tours & Travels",
    title: "Force Traveller on Rent in Ghoti & Nashik | Shree Swami Samartha Tours & Travels",
    description: "Premium AC Force Traveller booking in Ghoti, Nashik & Maharashtra. Family tours, Shirdi trips, Igatpuri sightseeing, Harihar Fort & group travel. Call +91 9373545169.",
    images: [
      { url: "/images/logo.png", width: 1200, height: 630, alt: "Shree Swami Samartha Tours & Travels - Force Traveller Rental Ghoti Nashik Maharashtra" },
      { url: "/images/logo.png", width: 600, height: 600, alt: "Force Traveller on Rent Ghoti Nashik - Shree Swami Samartha Tours" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Force Traveller on Rent Ghoti & Nashik | Shree Swami Samartha Tours",
    description: "Premium AC Force Traveller booking in Ghoti, Nashik & Maharashtra. Shirdi, Igatpuri, Harihar Fort tours. Call +91 9373545169.",
    images: ["/images/logo.png"],
    creator: "@samartha_journeys",
  },
  verification: {
    google: "add-your-google-search-console-verification-code-here",
  },
  other: {
    monetag: "6fda4efe831f5f2395e88e36deebe3a3",
    "geo.region": "IN-MH",
    "geo.placename": "Ghoti, Nashik, Maharashtra",
    "geo.position": "19.7167;73.6833",
    "ICBM": "19.7167, 73.6833",
    "contact": "+919373545169",
    "og:phone_number": "+919373545169",
    "business:contact_data:locality": "Ghoti",
    "business:contact_data:region": "Maharashtra",
    "business:contact_data:country_name": "India",
  },
};

const schemaData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["TravelAgency", "LocalBusiness"],
      "@id": "https://www.samarthajourneys.in/#business",
      name: "Shree Swami Samartha Tours & Travels",
      alternateName: ["Samartha Tours Ghoti", "Samartha Travels Nashik", "Swami Samartha Travels", "Samartha Journeys"],
      url: "https://www.samarthajourneys.in",
      telephone: "+919373545169",
      email: "samarthatours.in@gmail.com",
      image: {
        "@type": "ImageObject",
        url: "https://www.samarthajourneys.in/images/logo.png",
        width: 512,
        height: 512,
      },
      logo: {
        "@type": "ImageObject",
        url: "https://www.samarthajourneys.in/images/logo.png",
        width: 512,
        height: 512,
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: "Ghoti Budruk",
        addressLocality: "Ghoti",
        addressRegion: "Maharashtra",
        postalCode: "422402",
        addressCountry: "IN",
      },
      geo: { "@type": "GeoCoordinates", latitude: "19.7167", longitude: "73.6833" },
      hasMap: "https://maps.google.com/?q=Ghoti,Maharashtra,India",
      areaServed: [
        { "@type": "City", name: "Ghoti" },
        { "@type": "City", name: "Nashik" },
        { "@type": "City", name: "Igatpuri" },
        { "@type": "City", name: "Shirdi" },
        { "@type": "City", name: "Trimbakeshwar" },
        { "@type": "City", name: "Bhandardara" },
        { "@type": "State", name: "Maharashtra" },
      ],
      sameAs: [
        "https://www.instagram.com/samartha_journeys",
        "https://wa.me/919373545169",
        "https://www.samarthajourneys.in",
      ],
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59",
      },
      priceRange: "₹₹",
      currenciesAccepted: "INR",
      paymentAccepted: "Cash, UPI, Bank Transfer",
      description: "Shree Swami Samartha Tours & Travels offers premium AC Force Traveller rental from Ghoti, Nashik. Shirdi tours, Igatpuri sightseeing, Harihar Fort trips, Kalsubai trek, wedding transport, corporate & group travel across Maharashtra.",
      knowsAbout: ["Force Traveller Rental", "Maharashtra Tourism", "Shirdi Tour", "Igatpuri Trip", "Harihar Fort", "Kalsubai Trek", "Wedding Transport", "Corporate Travel", "Pilgrimage Tours"],
      serviceArea: { "@type": "State", name: "Maharashtra" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Travel & Rental Services",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Force Traveller Rental Ghoti Nashik", description: "Premium AC 17 seater Force Traveller on rent in Ghoti and Nashik Maharashtra" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Shirdi Tour Package", description: "Comfortable AC traveller for Shirdi Sai Baba temple tour from Nashik Ghoti" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Igatpuri Tour Package", description: "Igatpuri sightseeing and monsoon trip from Nashik with AC Force Traveller" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Harihar Fort Trip", description: "Harihar Fort trekking transport from Ghoti and Nashik Maharashtra" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Kalsubai Trek Transport", description: "Kalsubai peak highest point Maharashtra trek travel service" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Wedding Traveller Booking", description: "Marriage and wedding AC Force Traveller rental service in Maharashtra" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Corporate Travel Maharashtra", description: "Office and employee transportation service Nashik Maharashtra" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Goa Trip from Nashik", description: "Long distance AC Force Traveller booking Nashik to Goa" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Trimbakeshwar Jyotirlinga Tour", description: "Trimbakeshwar temple pilgrimage tour from Ghoti Nashik" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Bhandardara Tour Package", description: "Bhandardara dam and waterfall sightseeing from Nashik Ghoti" } },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://www.samarthajourneys.in/#website",
      url: "https://www.samarthajourneys.in",
      name: "Shree Swami Samartha Tours & Travels",
      description: "Force Traveller rental & tour packages from Ghoti, Nashik, Maharashtra",
      publisher: { "@id": "https://www.samarthajourneys.in/#business" },
      potentialAction: {
        "@type": "SearchAction",
        target: "https://www.samarthajourneys.in/?s={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Organization",
      "@id": "https://www.samarthajourneys.in/#organization",
      name: "Shree Swami Samartha Tours & Travels",
      url: "https://www.samarthajourneys.in",
      logo: {
        "@type": "ImageObject",
        url: "https://www.samarthajourneys.in/images/logo.png",
        width: 512,
        height: 512,
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+919373545169",
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi", "Marathi"],
      },
      sameAs: [
        "https://www.instagram.com/samartha_journeys",
        "https://wa.me/919373545169",
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.samarthajourneys.in/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Where is Shree Swami Samartha Tours & Travels located?",
          acceptedAnswer: { "@type": "Answer", text: "We are located in Ghoti, Nashik District, Maharashtra, India. We serve all of Maharashtra." },
        },
        {
          "@type": "Question",
          name: "What vehicles do you offer for rent?",
          acceptedAnswer: { "@type": "Answer", text: "We offer premium AC Force Traveller (17 seater) rental for tours, weddings, corporate trips and group travel across Maharashtra." },
        },
        {
          "@type": "Question",
          name: "How to book a Force Traveller in Ghoti or Nashik?",
          acceptedAnswer: { "@type": "Answer", text: "Call or WhatsApp us at +91 9373545169 to book your Force Traveller for any trip from Ghoti, Nashik or anywhere in Maharashtra." },
        },
        {
          "@type": "Question",
          name: "Do you offer Shirdi tour packages?",
          acceptedAnswer: { "@type": "Answer", text: "Yes, we offer Shirdi tour packages with comfortable AC Force Traveller from Ghoti, Nashik and all nearby areas in Maharashtra." },
        },
        {
          "@type": "Question",
          name: "Do you provide wedding traveller booking in Maharashtra?",
          acceptedAnswer: { "@type": "Answer", text: "Yes, we provide AC Force Traveller for weddings, marriages and family functions across Maharashtra. Call +91 9373545169 to book." },
        },
      ],
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <meta name="theme-color" content="#0e0d0b" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Samartha Journeys" />
        <meta name="application-name" content="Samartha Journeys" />
        <meta name="format-detection" content="telephone=yes" />
        <meta name="monetag" content="6fda4efe831f5f2395e88e36deebe3a3" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
      </head>
      <body className={`${sora.variable} ${poppins.variable}`}>
        <Navbar />
        {children}
        <Footer />
        <FloatingContactBar />
        <MonetagAds />
      </body>
    </html>
  );
}