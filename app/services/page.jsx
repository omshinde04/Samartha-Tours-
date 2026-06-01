import ServicesHero from "@/components/services/ServicesHero";
import ServicesIntro from "@/components/services/ServicesIntro";
import ServicesGrid from "@/components/services/ServicesGrid";
import PricingSection from "@/components/services/PricingSection";
import JourneySection from "@/components/services/JourneySection";
import WhyChooseUs from "@/components/services/WhyChooseUs";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServicesCTA from "@/components/services/ServicesCTA";

export const metadata = {
    title: "Force Traveller Rental & Tour Services Ghoti Nashik | Shree Swami Samartha Tours",
    description: "Book premium AC Force Traveller rental, Shirdi tours, Igatpuri trips, Harihar Fort, Kalsubai trek, wedding transport, corporate & group travel in Ghoti, Nashik & Maharashtra. Call +91 9373545169.",
    keywords: [
        "Force Traveller on rent Ghoti", "Force Traveller on rent Nashik",
        "17 seater traveller booking Maharashtra", "AC traveller rental Ghoti Nashik",
        "tempo traveller on rent Nashik", "luxury traveller booking Maharashtra",
        "Shirdi tour package from Nashik", "Shirdi traveller booking Ghoti",
        "Sai Baba temple trip Maharashtra", "Trimbakeshwar Jyotirlinga tour",
        "Nashik temple tour package", "pilgrimage tours Maharashtra",
        "Igatpuri tour package", "Igatpuri monsoon trip Nashik",
        "Igatpuri sightseeing traveller", "Igatpuri weekend getaway",
        "Harihar Fort trip Nashik", "Harihar Fort trekking transport",
        "Kalsubai peak trek transport", "Anjaneri Fort tour Nashik",
        "Sahyadri trekking trips Maharashtra", "adventure travel Nashik",
        "Bhandardara tour package", "Bhavali Dam trip Nashik",
        "wedding traveller booking Maharashtra", "marriage traveller rental Nashik",
        "family function transport Maharashtra", "event transportation Nashik",
        "corporate traveller rental Nashik", "office trip traveller Maharashtra",
        "employee transportation Nashik", "corporate travel Ghoti",
        "group travel Maharashtra", "family tour Maharashtra",
        "weekend trips Maharashtra", "one day trip Nashik traveller",
        "airport transfer Nashik traveller", "long distance traveller Maharashtra",
        "Goa trip from Nashik traveller", "outstation traveller Nashik",
        "traveller near me Ghoti", "force traveller near me Nashik",
        "travel agency near me Ghoti", "tour operator Nashik",
        "best traveller service Nashik", "best travel agency Ghoti",
        "Maharashtra tour packages", "tourism services Nashik",
        "Force Traveller price Nashik", "traveller booking rate Ghoti"
    ],
    alternates: { canonical: "https://www.samarthajourneys.in/services" },
    openGraph: {
        type: "website",
        locale: "en_IN",
        url: "https://www.samarthajourneys.in/services",
        siteName: "Shree Swami Samartha Tours & Travels",
        title: "Force Traveller Rental & Tour Services Ghoti Nashik | Shree Swami Samartha Tours",
        description: "Premium AC Force Traveller rental, Shirdi tours, Igatpuri trips, Harihar Fort, Kalsubai trek, wedding & corporate travel in Ghoti, Nashik & Maharashtra. Call +91 9373545169.",
        images: [{ url: "/images/logo.png", width: 512, height: 512, alt: "Force Traveller Rental Services Ghoti Nashik - Shree Swami Samartha Tours" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "Force Traveller Rental & Tours Ghoti Nashik | Shree Swami Samartha Tours",
        description: "AC Force Traveller rental, Shirdi, Igatpuri, Harihar Fort, wedding & corporate travel. Call +91 9373545169.",
        images: ["/images/logo.png"],
    },
};

const servicesSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "WebPage",
            "@id": "https://www.samarthajourneys.in/services/#webpage",
            url: "https://www.samarthajourneys.in/services",
            name: "Force Traveller Rental & Tour Services | Shree Swami Samartha Tours & Travels",
            description: "Premium AC Force Traveller rental and Maharashtra tour packages from Ghoti, Nashik.",
            inLanguage: "en-IN",
            isPartOf: { "@id": "https://www.samarthajourneys.in/#website" },
            about: { "@id": "https://www.samarthajourneys.in/#business" },
            breadcrumb: {
                "@type": "BreadcrumbList",
                itemListElement: [
                    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.samarthajourneys.in" },
                    { "@type": "ListItem", position: 2, name: "Services", item: "https://www.samarthajourneys.in/services" },
                ],
            },
        },
        {
            "@type": "Service",
            "@id": "https://www.samarthajourneys.in/services/#force-traveller",
            name: "Force Traveller Rental Ghoti Nashik",
            description: "Premium AC 17 seater Force Traveller on rent in Ghoti and Nashik Maharashtra for tours, trips and group travel.",
            provider: { "@id": "https://www.samarthajourneys.in/#business" },
            areaServed: { "@type": "State", name: "Maharashtra" },
            serviceType: "Vehicle Rental",
            offers: {
                "@type": "Offer",
                priceCurrency: "INR",
                availability: "https://schema.org/InStock",
                seller: { "@id": "https://www.samarthajourneys.in/#business" },
            },
        },
        {
            "@type": "Service",
            "@id": "https://www.samarthajourneys.in/services/#shirdi-tour",
            name: "Shirdi Tour Package from Nashik Ghoti",
            description: "Comfortable AC Force Traveller for Shirdi Sai Baba temple pilgrimage tour from Nashik and Ghoti Maharashtra.",
            provider: { "@id": "https://www.samarthajourneys.in/#business" },
            areaServed: { "@type": "State", name: "Maharashtra" },
            serviceType: "Tour Package",
        },
        {
            "@type": "Service",
            "@id": "https://www.samarthajourneys.in/services/#igatpuri-tour",
            name: "Igatpuri Tour Package from Nashik",
            description: "Igatpuri sightseeing, monsoon trips and weekend getaway from Nashik with AC Force Traveller.",
            provider: { "@id": "https://www.samarthajourneys.in/#business" },
            areaServed: { "@type": "City", name: "Igatpuri" },
            serviceType: "Tour Package",
        },
        {
            "@type": "Service",
            "@id": "https://www.samarthajourneys.in/services/#harihar-fort",
            name: "Harihar Fort Trekking Transport Nashik",
            description: "Harihar Fort trek transportation service from Ghoti and Nashik Maharashtra with AC Force Traveller.",
            provider: { "@id": "https://www.samarthajourneys.in/#business" },
            areaServed: { "@type": "State", name: "Maharashtra" },
            serviceType: "Adventure Travel",
        },
        {
            "@type": "Service",
            "@id": "https://www.samarthajourneys.in/services/#wedding-traveller",
            name: "Wedding Traveller Booking Maharashtra",
            description: "AC Force Traveller rental for weddings, marriages and family functions across Maharashtra.",
            provider: { "@id": "https://www.samarthajourneys.in/#business" },
            areaServed: { "@type": "State", name: "Maharashtra" },
            serviceType: "Wedding Transport",
        },
        {
            "@type": "Service",
            "@id": "https://www.samarthajourneys.in/services/#corporate-travel",
            name: "Corporate Travel Service Nashik",
            description: "Office trips and employee transportation service with AC Force Traveller in Nashik and Maharashtra.",
            provider: { "@id": "https://www.samarthajourneys.in/#business" },
            areaServed: { "@type": "City", name: "Nashik" },
            serviceType: "Corporate Travel",
        },
        {
            "@type": "Service",
            "@id": "https://www.samarthajourneys.in/services/#kalsubai-trek",
            name: "Kalsubai Peak Trek Transport Maharashtra",
            description: "Transport service for Kalsubai peak — highest point in Maharashtra — trek from Nashik Ghoti.",
            provider: { "@id": "https://www.samarthajourneys.in/#business" },
            areaServed: { "@type": "State", name: "Maharashtra" },
            serviceType: "Adventure Travel",
        },
        {
            "@type": "Service",
            "@id": "https://www.samarthajourneys.in/services/#goa-trip",
            name: "Goa Trip from Nashik by Force Traveller",
            description: "Long distance AC Force Traveller booking from Nashik to Goa for group and family travel.",
            provider: { "@id": "https://www.samarthajourneys.in/#business" },
            serviceType: "Outstation Travel",
        },
        {
            "@type": "FAQPage",
            "@id": "https://www.samarthajourneys.in/services/#faq",
            mainEntity: [
                {
                    "@type": "Question",
                    name: "What services does Shree Swami Samartha Tours & Travels offer?",
                    acceptedAnswer: { "@type": "Answer", text: "We offer AC Force Traveller rental, Shirdi tours, Igatpuri trips, Harihar Fort & Kalsubai trek transport, wedding traveller booking, corporate travel and group tours across Maharashtra from Ghoti and Nashik." },
                },
                {
                    "@type": "Question",
                    name: "How much does Force Traveller rental cost in Nashik?",
                    acceptedAnswer: { "@type": "Answer", text: "Force Traveller rental price depends on destination, distance and duration. Call or WhatsApp +91 9373545169 for best rates from Ghoti and Nashik." },
                },
                {
                    "@type": "Question",
                    name: "Do you offer one day trip packages from Nashik?",
                    acceptedAnswer: { "@type": "Answer", text: "Yes, we offer one day trips to Igatpuri, Harihar Fort, Kalsubai, Trimbakeshwar, Bhandardara and nearby destinations from Nashik and Ghoti." },
                },
                {
                    "@type": "Question",
                    name: "Can I book a traveller for a wedding in Maharashtra?",
                    acceptedAnswer: { "@type": "Answer", text: "Yes, we provide premium AC Force Traveller for weddings, marriages and family functions anywhere in Maharashtra. Call +91 9373545169." },
                },
                {
                    "@type": "Question",
                    name: "Do you provide Goa trips from Nashik?",
                    acceptedAnswer: { "@type": "Answer", text: "Yes, we provide long distance AC Force Traveller from Nashik to Goa for group and family tours. Contact us at +91 9373545169." },
                },
            ],
        },
    ],
};

export default function ServicesPage() {
    return (
        <main style={{ background: "#0e0d0b", minHeight: "100vh", color: "#f5f0e8", overflowX: "hidden" }}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }} />
            <ServicesHero />
            <ServicesIntro />
            <ServicesGrid />
            <PricingSection />
            <JourneySection />
            <WhyChooseUs />
            <ServiceProcess />
            <ServicesCTA />
        </main>
    );
}