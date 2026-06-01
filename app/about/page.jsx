import AboutHero from "@/components/about/Abouthero";
import FounderStory from "@/components/about/Founderstory";
import VisionSection from "@/components/about/Visionsection";
import JourneySection from "@/components/about/Journeysection";
import TrustSection from "@/components/about/Trustsection";
import AboutQuote from "@/components/about/Aboutquote";
import AboutCTA from "@/components/about/Aboutcta";

export const metadata = {
    title: "About Us | Trusted Force Traveller Service Ghoti Nashik | Shree Swami Samartha Tours",
    description: "Meet Om Vilas Shinde & the story behind Shree Swami Samartha Tours & Travels — Ghoti's most trusted AC Force Traveller rental & Maharashtra tour operator. Call +91 9373545169.",
    keywords: [
        "about Shree Swami Samartha Tours", "travel agency Ghoti Maharashtra",
        "Om Vilas Shinde traveller service", "best tour operator Ghoti",
        "trusted travel agency Nashik", "Force Traveller service Ghoti",
        "Maharashtra travel company", "reliable traveller rental Nashik",
        "about us tours travels Maharashtra", "premium travel agency Ghoti Nashik"
    ],
    alternates: { canonical: "https://www.samarthajourneys.in/about" },
    openGraph: {
        type: "website",
        locale: "en_IN",
        url: "https://www.samarthajourneys.in/about",
        siteName: "Shree Swami Samartha Tours & Travels",
        title: "About Us | Trusted Force Traveller Service Ghoti Nashik | Shree Swami Samartha Tours",
        description: "Meet Om Vilas Shinde & the story behind Shree Swami Samartha Tours & Travels — Ghoti's most trusted AC Force Traveller rental & Maharashtra tour operator.",
        images: [{ url: "/images/logo.png", width: 512, height: 512, alt: "Shree Swami Samartha Tours & Travels - About Us" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "About Us | Shree Swami Samartha Tours & Travels Ghoti",
        description: "Meet the team behind Ghoti's most trusted Force Traveller rental & Maharashtra tour service. Call +91 9373545169.",
        images: ["/images/logo.png"],
    },
};

const aboutSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "AboutPage",
            "@id": "https://www.samarthajourneys.in/about/#webpage",
            url: "https://www.samarthajourneys.in/about",
            name: "About Us | Shree Swami Samartha Tours & Travels",
            description: "Learn about Shree Swami Samartha Tours & Travels — Ghoti's trusted Force Traveller rental and Maharashtra tour operator founded by Om Vilas Shinde.",
            inLanguage: "en-IN",
            isPartOf: { "@id": "https://www.samarthajourneys.in/#website" },
            about: { "@id": "https://www.samarthajourneys.in/#business" },
            breadcrumb: {
                "@type": "BreadcrumbList",
                itemListElement: [
                    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.samarthajourneys.in" },
                    { "@type": "ListItem", position: 2, name: "About Us", item: "https://www.samarthajourneys.in/about" },
                ],
            },
        },
        {
            "@type": "Person",
            "@id": "https://www.samarthajourneys.in/#founder",
            name: "Om Vilas Shinde",
            jobTitle: "Founder & Owner",
            worksFor: { "@id": "https://www.samarthajourneys.in/#business" },
            address: {
                "@type": "PostalAddress",
                addressLocality: "Ghoti",
                addressRegion: "Maharashtra",
                addressCountry: "IN",
            },
            sameAs: ["https://www.instagram.com/_omm.46_"],
        },
    ],
};

export default function AboutPage() {
    return (
        <main style={{ background: "#0e0d0b", minHeight: "100vh", color: "#f5f0e8", overflowX: "hidden" }}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }} />
            <AboutHero />
            <FounderStory />
            <VisionSection />
            <JourneySection />
            <TrustSection />
            <AboutQuote />
            <AboutCTA />
        </main>
    );
}