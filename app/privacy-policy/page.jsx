export const metadata = {
    title: "Privacy Policy | Shree Swami Samartha Tours & Travels",
    description: "Read the privacy policy of Shree Swami Samartha Tours & Travels. We protect your personal data collected during Force Traveller bookings and tour inquiries from Ghoti, Nashik, Maharashtra.",
    keywords: ["privacy policy Shree Swami Samartha Tours", "data policy travel agency Nashik", "Force Traveller booking privacy Ghoti"],
    alternates: { canonical: "https://www.samarthajourneys.in/privacy-policy" },
    robots: { index: true, follow: true },
};

const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://www.samarthajourneys.in/privacy-policy/#webpage",
    url: "https://www.samarthajourneys.in/privacy-policy",
    name: "Privacy Policy | Shree Swami Samartha Tours & Travels",
    isPartOf: { "@id": "https://www.samarthajourneys.in/#website" },
    breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://www.samarthajourneys.in" },
            { "@type": "ListItem", position: 2, name: "Privacy Policy", item: "https://www.samarthajourneys.in/privacy-policy" },
        ],
    },
};

export default function PrivacyPolicyPage() {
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
                        Privacy Policy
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
                        title: "1. Information We Collect",
                        content: "When you contact us or book a Force Traveller or tour package, we may collect your name, phone number, WhatsApp number, email address, travel dates, pickup location and destination. This information is collected only to process your booking and provide our travel services.",
                    },
                    {
                        title: "2. How We Use Your Information",
                        content: "We use your information to confirm bookings, send trip details, communicate updates, respond to inquiries and improve our services. We do not sell, rent or share your personal data with third parties for marketing purposes.",
                    },
                    {
                        title: "3. WhatsApp & Phone Communication",
                        content: "By contacting us via WhatsApp (+91 9373545169) or phone, you consent to receive booking confirmations, trip updates and service messages from Shree Swami Samartha Tours & Travels.",
                    },
                    {
                        title: "4. Cookies",
                        content: "Our website may use basic cookies to improve your browsing experience. No personally identifiable information is stored in cookies. You can disable cookies in your browser settings.",
                    },
                    {
                        title: "5. Data Security",
                        content: "We take reasonable steps to protect your information. However, no internet transmission is 100% secure. We encourage you to contact us directly at +91 9373545169 for sensitive booking information.",
                    },
                    {
                        title: "6. Third-Party Links",
                        content: "Our website may contain links to Google Maps, Instagram and WhatsApp. We are not responsible for the privacy practices of these external platforms.",
                    },
                    {
                        title: "7. Children's Privacy",
                        content: "We do not knowingly collect personal information from children under 13. Our services are intended for adults booking travel on behalf of themselves or their families.",
                    },
                    {
                        title: "8. Changes to This Policy",
                        content: "We may update this privacy policy from time to time. Continued use of our website or services after changes means you accept the updated policy.",
                    },
                    {
                        title: "9. Contact Us",
                        content: "For any privacy concerns, contact us at +91 9373545169 or visit us at Ghoti, Nashik District, Maharashtra — 422402.",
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