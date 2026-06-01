export const metadata = {
    title: "Terms & Conditions | Shree Swami Samartha Tours & Travels",
    description: "Terms and conditions for booking Force Traveller rental, Maharashtra tours, Shirdi packages and travel services with Shree Swami Samartha Tours & Travels, Ghoti, Nashik.",
    keywords: ["terms and conditions Force Traveller booking", "travel agency terms Nashik", "tour booking policy Ghoti Maharashtra"],
    alternates: { canonical: "https://www.samarthajourneys.in/terms-and-conditions" },
    robots: { index: true, follow: true },
};

const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://www.samarthajourneys.in/terms-and-conditions/#webpage",
    url: "https://www.samarthajourneys.in/terms-and-conditions",
    name: "Terms & Conditions | Shree Swami Samartha Tours & Travels",
    isPartOf: { "@id": "https://www.samarthajourneys.in/#website" },
    breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://www.samarthajourneys.in" },
            { "@type": "ListItem", position: 2, name: "Terms & Conditions", item: "https://www.samarthajourneys.in/terms-and-conditions" },
        ],
    },
};

export default function TermsPage() {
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
                        Terms & Conditions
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
                        title: "1. Acceptance of Terms",
                        content: "By booking any service — Force Traveller rental, Maharashtra tour package, Shirdi trip, Igatpuri sightseeing, wedding transport or corporate travel — with Shree Swami Samartha Tours & Travels, you agree to these terms and conditions.",
                    },
                    {
                        title: "2. Booking & Confirmation",
                        content: "All bookings are confirmed only after direct confirmation from our team via call or WhatsApp (+91 9373545169). A booking is not guaranteed until you receive a confirmation message from us.",
                    },
                    {
                        title: "3. Payment Terms",
                        content: "We accept cash, UPI and bank transfer. An advance payment may be required to confirm certain bookings, especially for long-distance trips, wedding transport and group tours. Full payment is due before departure unless otherwise agreed.",
                    },
                    {
                        title: "4. Cancellation Policy",
                        content: "Cancellations made 48+ hours before departure: full refund of advance. Cancellations within 24–48 hours: 50% advance retained. Cancellations within 24 hours or no-shows: full advance amount retained. For special occasions like weddings, different cancellation terms may apply.",
                    },
                    {
                        title: "5. Vehicle & Driver",
                        content: "We provide well-maintained AC Force Traveller vehicles with professional licensed drivers. We reserve the right to substitute a similar vehicle in case of emergency. Passengers must follow driver instructions for safety.",
                    },
                    {
                        title: "6. Passenger Conduct",
                        content: "Passengers must not carry illegal items, consume alcohol inside the vehicle or behave in a way that endangers others. We reserve the right to terminate a trip without refund if these rules are violated.",
                    },
                    {
                        title: "7. Delays & Route Changes",
                        content: "We are not responsible for delays caused by traffic, road conditions, weather, government restrictions or other factors beyond our control. Route changes may be made for safety reasons.",
                    },
                    {
                        title: "8. Liability",
                        content: "Shree Swami Samartha Tours & Travels is not liable for loss of personal belongings during travel. Passengers are advised to keep valuables secure. Our liability is limited to the cost of the booked service.",
                    },
                    {
                        title: "9. Tour Packages",
                        content: "Tour package inclusions (meals, entry fees, hotel) are as specified at the time of booking. Any additional expenses incurred during the trip are the passenger's responsibility.",
                    },
                    {
                        title: "10. Governing Law",
                        content: "These terms are governed by the laws of India. Any disputes shall be subject to the jurisdiction of courts in Nashik, Maharashtra.",
                    },
                    {
                        title: "11. Contact",
                        content: "For questions about these terms, call or WhatsApp us at +91 9373545169 or visit us at Ghoti, Nashik District, Maharashtra — 422402.",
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