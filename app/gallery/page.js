import GalleryPage from "@/components/gallery/GalleryPage";

export const metadata = {
    title: "Travel Gallery | Maharashtra Tours & Force Traveller Trips | Shree Swami Samartha Tours",
    description: "Explore our cinematic travel gallery — Force Traveller journeys, Shirdi tours, Igatpuri trips, Harihar Fort, Kalsubai trek, Goa road trips & Maharashtra sightseeing. Book now: +91 9373545169.",
    keywords: [
        "Maharashtra travel gallery", "Force Traveller trip photos Nashik",
        "Shirdi tour photos", "Igatpuri trip gallery", "Harihar Fort trek photos",
        "Kalsubai peak trek images", "Bhandardara tour photos",
        "Goa road trip Maharashtra", "travel photos Ghoti Nashik",
        "group tour gallery Maharashtra", "luxury traveller journey photos",
        "wedding traveller photos Maharashtra", "Sahyadri trek travel gallery",
        "Trimbakeshwar tour images", "Anjaneri Fort photos",
        "Force Traveller rental photos", "tour operator gallery Nashik",
        "Maharashtra sightseeing gallery", "spiritual tour photos Maharashtra",
        "adventure travel gallery Nashik"
    ],
    alternates: { canonical: "https://www.samarthajourneys.in/gallery" },
    openGraph: {
        type: "website",
        locale: "en_IN",
        url: "https://www.samarthajourneys.in/gallery",
        siteName: "Shree Swami Samartha Tours & Travels",
        title: "Travel Gallery | Maharashtra Tours & Force Traveller Trips | Shree Swami Samartha Tours",
        description: "Cinematic travel gallery — Force Traveller journeys, Shirdi tours, Igatpuri trips, Harihar Fort, Kalsubai trek & Goa road trips from Ghoti, Nashik.",
        images: [{ url: "/images/logo.png", width: 512, height: 512, alt: "Shree Swami Samartha Tours Travel Gallery - Maharashtra Trips" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "Travel Gallery | Maharashtra Tours | Shree Swami Samartha Tours",
        description: "Cinematic travel gallery — Shirdi, Igatpuri, Harihar Fort, Kalsubai & Goa trips. Call +91 9373545169.",
        images: ["/images/logo.png"],
    },
};

const gallerySchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "CollectionPage",
            "@id": "https://www.samarthajourneys.in/gallery/#webpage",
            url: "https://www.samarthajourneys.in/gallery",
            name: "Travel Gallery | Shree Swami Samartha Tours & Travels",
            description: "Cinematic gallery of Force Traveller journeys, Maharashtra tours, Shirdi trips, Igatpuri sightseeing and adventure travel from Ghoti, Nashik.",
            inLanguage: "en-IN",
            isPartOf: { "@id": "https://www.samarthajourneys.in/#website" },
            about: { "@id": "https://www.samarthajourneys.in/#business" },
            breadcrumb: {
                "@type": "BreadcrumbList",
                itemListElement: [
                    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.samarthajourneys.in" },
                    { "@type": "ListItem", position: 2, name: "Gallery", item: "https://www.samarthajourneys.in/gallery" },
                ],
            },
        },
        {
            "@type": "ImageGallery",
            "@id": "https://www.samarthajourneys.in/gallery/#imagegallery",
            name: "Shree Swami Samartha Tours & Travels — Travel Photo Gallery",
            description: "Photos from Force Traveller trips, Maharashtra tours, Shirdi pilgrimages, Igatpuri, Harihar Fort, Kalsubai trek and Goa road trips.",
            url: "https://www.samarthajourneys.in/gallery",
            author: { "@id": "https://www.samarthajourneys.in/#business" },
            about: [
                { "@type": "Place", name: "Harihar Fort", address: { "@type": "PostalAddress", addressRegion: "Maharashtra", addressCountry: "IN" } },
                { "@type": "Place", name: "Kalsubai Peak", address: { "@type": "PostalAddress", addressRegion: "Maharashtra", addressCountry: "IN" } },
                { "@type": "Place", name: "Igatpuri", address: { "@type": "PostalAddress", addressRegion: "Maharashtra", addressCountry: "IN" } },
                { "@type": "Place", name: "Shirdi", address: { "@type": "PostalAddress", addressRegion: "Maharashtra", addressCountry: "IN" } },
                { "@type": "Place", name: "Bhandardara", address: { "@type": "PostalAddress", addressRegion: "Maharashtra", addressCountry: "IN" } },
                { "@type": "Place", name: "Goa", address: { "@type": "PostalAddress", addressRegion: "Goa", addressCountry: "IN" } },
            ],
        },
    ],
};

export default function GalleryPageWrapper() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(gallerySchema) }} />
            <GalleryPage />
        </>
    );
}