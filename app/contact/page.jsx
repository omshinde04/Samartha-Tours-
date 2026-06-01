import ContactHero from "@/components/contact/ContactHero";
import ContactCards from "@/components/contact/ContactCards";
import BookingForm from "@/components/contact/BookingForm";
import FAQSection from "@/components/contact/FAQSection";
import MapSection from "@/components/contact/MapSection";

export const metadata = {
    title: "Contact Us | Book Force Traveller Ghoti Nashik | Shree Swami Samartha Tours",
    description: "Contact Shree Swami Samartha Tours & Travels to book AC Force Traveller in Ghoti, Nashik & Maharashtra. Shirdi tours, Igatpuri trips, wedding & group travel. Call +91 9373545169.",
    keywords: [
        "contact Shree Swami Samartha Tours", "book Force Traveller Ghoti",
        "book traveller Nashik", "traveller booking contact Maharashtra",
        "Force Traveller booking number Ghoti", "travel agency contact Nashik",
        "book Shirdi tour package", "book Igatpuri trip",
        "wedding traveller booking contact", "group tour booking Maharashtra",
        "WhatsApp traveller booking Ghoti", "tour operator contact Nashik",
        "Force Traveller near me contact", "book tempo traveller Nashik Ghoti"
    ],
    alternates: { canonical: "https://www.samarthajourneys.in/contact" },
    openGraph: {
        type: "website",
        locale: "en_IN",
        url: "https://www.samarthajourneys.in/contact",
        siteName: "Shree Swami Samartha Tours & Travels",
        title: "Contact Us | Book Force Traveller Ghoti Nashik | Shree Swami Samartha Tours",
        description: "Book AC Force Traveller in Ghoti, Nashik & Maharashtra. Shirdi tours, Igatpuri trips, wedding & group travel. Call +91 9373545169.",
        images: [{ url: "/images/logo.png", width: 512, height: 512, alt: "Contact Shree Swami Samartha Tours & Travels Ghoti Nashik" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "Contact | Book Force Traveller Ghoti Nashik | Shree Swami Samartha Tours",
        description: "Book AC Force Traveller in Ghoti & Nashik. Call or WhatsApp +91 9373545169.",
        images: ["/images/logo.png"],
    },
};

const contactSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "ContactPage",
            "@id": "https://www.samarthajourneys.in/contact/#webpage",
            url: "https://www.samarthajourneys.in/contact",
            name: "Contact Us | Shree Swami Samartha Tours & Travels",
            description: "Book Force Traveller rental and tour packages from Ghoti, Nashik Maharashtra. Call or WhatsApp +91 9373545169.",
            inLanguage: "en-IN",
            isPartOf: { "@id": "https://www.samarthajourneys.in/#website" },
            about: { "@id": "https://www.samarthajourneys.in/#business" },
            breadcrumb: {
                "@type": "BreadcrumbList",
                itemListElement: [
                    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.samarthajourneys.in" },
                    { "@type": "ListItem", position: 2, name: "Contact Us", item: "https://www.samarthajourneys.in/contact" },
                ],
            },
        },
        {
            "@type": "LocalBusiness",
            "@id": "https://www.samarthajourneys.in/#business",
            name: "Shree Swami Samartha Tours & Travels",
            telephone: "+919373545169",
            url: "https://www.samarthajourneys.in",
            address: {
                "@type": "PostalAddress",
                streetAddress: "Ghoti Budruk",
                addressLocality: "Ghoti",
                addressRegion: "Maharashtra",
                postalCode: "422402",
                addressCountry: "IN",
            },
            geo: { "@type": "GeoCoordinates", latitude: "19.7167", longitude: "73.6833" },
            openingHoursSpecification: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                opens: "00:00",
                closes: "23:59",
            },
            contactPoint: [
                {
                    "@type": "ContactPoint",
                    telephone: "+919373545169",
                    contactType: "customer service",
                    contactOption: "TollFree",
                    areaServed: "IN",
                    availableLanguage: ["English", "Hindi", "Marathi"],
                },
                {
                    "@type": "ContactPoint",
                    telephone: "+919373545169",
                    contactType: "reservations",
                    areaServed: "IN",
                    availableLanguage: ["English", "Hindi", "Marathi"],
                },
            ],
        },
    ],
};

export default function ContactPage() {
    return (
        <main className="min-h-screen overflow-hidden bg-black text-white">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }} />
            <ContactHero />
            <ContactCards />
            <BookingForm />
            <FAQSection />
            <MapSection />
        </main>
    );
}