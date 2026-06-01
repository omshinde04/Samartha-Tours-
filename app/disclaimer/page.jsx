export const metadata = {
    title: "Disclaimer | Shree Swami Samartha Tours & Travels",
    description: "Disclaimer for Shree Swami Samartha Tours & Travels. Information about our Force Traveller rental and Maharashtra tour services based in Ghoti, Nashik.",
    keywords: ["disclaimer Shree Swami Samartha Tours", "travel agency disclaimer Nashik", "tour operator disclaimer Maharashtra"],
    alternates: { canonical: "https://www.samarthajourneys.in/disclaimer" },
    robots: { index: true, follow: true },
};

const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://www.samarthajourneys.in/disclaimer/#webpage",
    url: "https://www.samarthajourneys.in/disclaimer",
    name: "Disclaimer | Shree Swami Samartha Tours & Travels",
    isPartOf: { "@id": "https://www.samarthajourneys.in/#website" },
    breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://www.samarthajourneys.in" },
            { "@type": "ListItem", position: 2, name: "Disclaimer", item: "https://www.samarthajourneys.in/disclaimer" },
        ],
    },
};

export default function DisclaimerPage() {
    return (
        <main style={{ background: "#0e0d0b", minHeight: "100vh", color: "#f5f0e8", overflowX: "hidden" }}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* Hero */}
            <section style={{ borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "120px 24px 60px" }}>
                <div style={{ maxWidth: "800px", margin: "0 auto" }}>
                    <p style={{ fontSize: "10px", letterSpacing: "0.5em", textTransform: "uppercase", color: "#c9a84c", marginBottom: "16px" }}>
                        Legal
                    </p>
                    <h1 style={{ fontSize: "clamp(2.2rem,6vw,4rem)", fontWeight: 300, lineHeight: 1.1, marginBottom: "24px" }}>
                        Disclaimer
                    </h1>
                    <p style={{ color: "rgba(245,240,232,0.4)", fontSize: "14px", lineHeight: 1.8 }}>
                        Last updated: June 2025 &nbsp;·&nbsp; Shree Swami Samartha Tours & Travels, Ghoti, Nashik, Maharashtra
                    </p>
                </div>
            </section>

            {/* Content */}
            <section style={{ maxWidth: "800px", margin: "0 auto", padding: "60px 24px 100px" }}>
                {[
                    {
                        title: "1. General Information",
                        content: "The information provided on samarthajourneys.in is for general travel information purposes only. While we strive to keep all content accurate and up to date, we make no warranties about the completeness or accuracy of the information.",
                    },
                    {
                        title: "2. Pricing Disclaimer",
                        content: "Tour package prices, Force Traveller rental rates and trip costs displayed or mentioned are indicative only and may vary based on season, fuel prices, distance and group size. Final pricing is confirmed at the time of booking via call or WhatsApp.",
                    },
                    {
                        title: "3. Destination Information",
                        content: "Information about destinations like Harihar Fort, Kalsubai, Shirdi, Igatpuri, Trimbakeshwar, Bhandardara and Goa is provided for guidance only. Entry fees, timings and accessibility of these destinations may change without notice.",
                    },
                    {
                        title: "4. Travel Risk",
                        content: "All travel involves inherent risks including road conditions, weather, and unforeseen circumstances. Shree Swami Samartha Tours & Travels takes all reasonable precautions for safe travel but cannot guarantee the absence of all risks.",
                    },
                    {
                        title: "5. Third-Party Services",
                        content: "We may arrange third-party services like hotels or guides as part of tour packages. We are not responsible for the quality, safety or conduct of third-party service providers.",
                    },
                    {
                        title: "6. Website Links",
                        content: "Our website may link to external sites like Google Maps, Instagram or WhatsApp. We have no control over the content of those sites and accept no responsibility for them.",
                    },
                    {
                        title: "7. No Professional Advice",
                        content: "Nothing on this website constitutes legal, financial or medical advice. For travel insurance and health advice for specific destinations, please consult a qualified professional.",
                    },
                    {
                        title: "8. Contact",
                        content: "If you have any questions about this disclaimer, contact us at +91 9373545169 or visit us at Ghoti, Nashik District, Maharashtra — 422402.",
                    },
                ].map((section) => (
                    <div key={section.title} style={{ marginBottom: "48px", paddingBottom: "48px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                        <h2 style={{ fontSize: "1.1rem", fontWeight: 400, color: "#c9a84c", marginBottom: "16px", letterSpacing: "0.02em" }}>
                            {section.title}
                        </h2>
                        <p style={{ color: "rgba(245,240,232,0.6)", fontSize: "15px", lineHeight: 1.9 }}>
                            {section.content}
                        </p>
                    </div>
                ))}
            </section>
        </main>
    );
}