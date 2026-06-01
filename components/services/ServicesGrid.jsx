"use client";

/**
 * ServicesGrid.jsx
 * Fully responsive — mobile, tablet, desktop.
 * Same gold color scheme, same content.
 * Pure CSS hover (no framer-motion dependency for hover).
 * Inline SVGs replace react-icons for portability.
 */

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const G = "#c9a84c";
const ease = [0.16, 1, 0.3, 1];

const ICONS = {
    map: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
        </svg>
    ),
    sunrise: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2L4.5 20.5l7.5-4 7.5 4L12 2z" />
        </svg>
    ),
    calendar: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
        </svg>
    ),
    key: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />
        </svg>
    ),
    heart: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
    ),
    navigation: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="3 11 22 2 13 21 11 13 3 11" />
        </svg>
    ),
    briefcase: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
    ),
};

const SERVICES = [
    {
        num: "01", icon: ICONS.map, tag: "Most Popular",
        title: "Custom Tour Packages",
        body: "Maharashtra-wide tours, Goa trips, family travel, group outings — planned around your schedule, preferences, and comfort. Every package is built specifically for you.",
        highlights: ["Maharashtra Tours", "Goa Trips", "Family & Group Travel", "Custom Planning"],
        featured: true,
    },
    {
        num: "02", icon: ICONS.sunrise, tag: "Spiritual",
        title: "Temple & Pilgrimage Tours",
        body: "Sacred circuits across Maharashtra's most revered shrines — Trimbakeshwar, Bhimashankar, Jejuri, Tuljapur, Kolhapur Mahalaxmi, and Shani Shingnapur.",
        highlights: ["Trimbakeshwar", "Bhimashankar", "Kolhapur", "Shani Shingnapur"],
        featured: false,
    },
    {
        num: "03", icon: ICONS.calendar, tag: "Weekend Escape",
        title: "Weekend Getaways",
        body: "Short breaks to Maharashtra's scenic retreats. Mahabaleshwar, Lonavala, Pawna Lake, Bhandardara, Alibaug, and Kashid — reachable and refreshing.",
        highlights: ["Mahabaleshwar", "Lonavala", "Pawna Lake", "Alibaug"],
        featured: false,
    },
    {
        num: "04", icon: ICONS.key, tag: "Daily Service",
        title: "One Day Rentals",
        body: "Hourly bookings, local rides, short trips, personal errands, or business travel. Available for flexible pick-up and drop across the region.",
        highlights: ["Hourly Booking", "Local Rides", "Personal Travel", "Business Rides"],
        featured: false,
    },
    {
        num: "05", icon: ICONS.heart, tag: "Events",
        title: "Wedding & Function Travel",
        body: "Reliable group transport for weddings, family functions, and social events. Comfortable vehicles, timely arrivals, and stress-free coordination.",
        highlights: ["Wedding Transport", "Family Functions", "Group Pickup/Drop", "Event Travel"],
        featured: false,
    },
    {
        num: "06", icon: ICONS.navigation, tag: "Transfer",
        title: "Airport & Railway Transfers",
        body: "Smooth, punctual pickup and drop for flights and trains. Comfortable ride, driver on time, no last-minute stress.",
        highlights: ["Airport Pickup", "Railway Drop", "Flight Transfers", "Timely Service"],
        featured: false,
    },
    {
        num: "07", icon: ICONS.briefcase, tag: "Corporate",
        title: "Corporate Travel",
        body: "Professional, reliable transport for business rides, team outings, and office travel. Clean vehicles, presentable drivers, and dependable timing.",
        highlights: ["Business Rides", "Team Transport", "Office Transfers", "Professional Travel"],
        featured: false,
    },
];

const styles = {
    section: {
        position: "relative",
        background: "#0e0d0b",
        padding: "clamp(48px,8vw,110px) clamp(16px,5vw,80px)",
    },
    topRule: {
        position: "absolute", top: 0,
        left: "clamp(16px,5vw,80px)", right: "clamp(16px,5vw,80px)",
        height: 1,
        background: "linear-gradient(to right,transparent,rgba(255,255,255,0.06),transparent)",
    },
    inner: { maxWidth: 1200, margin: "0 auto" },
    eyebrow: { display: "flex", alignItems: "center", gap: 10, marginBottom: "clamp(12px,2vw,20px)" },
    eyebrowRule: { width: 18, height: 1, background: G, flexShrink: 0 },
    eyebrowLabel: {
        fontFamily: "'Outfit', sans-serif", fontWeight: 300,
        fontSize: "clamp(8px,1.6vw,10px)", letterSpacing: "0.36em",
        textTransform: "uppercase", color: "rgba(201,168,76,0.6)",
    },
    heading: {
        fontFamily: "'Cormorant Garamond', serif", fontWeight: 300,
        fontSize: "clamp(28px,5.5vw,64px)", lineHeight: 0.95,
        letterSpacing: "-0.02em", color: "rgba(245,240,232,0.94)",
        margin: "0 0 clamp(32px,5vw,64px)",
    },
    headingItalic: { fontStyle: "italic", color: G },
    cardTop: {
        display: "flex", alignItems: "center",
        justifyContent: "space-between",
        marginBottom: "clamp(14px,2.5vw,26px)",
    },
    num: {
        fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontWeight: 300,
        fontSize: "clamp(26px,4.5vw,44px)",
        color: "rgba(201,168,76,0.2)", lineHeight: 1,
    },
    meta: { display: "flex", alignItems: "center", gap: 8 },
    iconWrap: { color: "rgba(201,168,76,0.55)", display: "flex" },
    tag: {
        padding: "4px 12px", borderRadius: 99,
        background: "rgba(201,168,76,0.07)",
        border: "1px solid rgba(201,168,76,0.15)",
        fontFamily: "'Outfit', sans-serif", fontWeight: 300,
        fontSize: "clamp(7px,1.1vw,9px)", letterSpacing: "0.24em",
        textTransform: "uppercase", color: "rgba(201,168,76,0.65)",
        whiteSpace: "nowrap",
    },
    chips: { display: "flex", flexWrap: "wrap", gap: "6px 8px" },
    chip: {
        padding: "5px 12px", borderRadius: 99,
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)",
        fontFamily: "'Outfit', sans-serif", fontWeight: 300,
        fontSize: "clamp(9px,1.2vw,11px)", letterSpacing: "0.08em",
        color: "rgba(245,240,232,0.45)",
        whiteSpace: "nowrap",
    },
    glow: {
        position: "absolute", top: "-30%", right: "-10%",
        width: "50%", height: "80%", borderRadius: "50%",
        background: "radial-gradient(circle,rgba(201,168,76,0.05) 0%,transparent 70%)",
        pointerEvents: "none",
    },
};

function ServiceCard({ svc, index }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-8% 0px" });

    const cardStyle = {
        position: "relative",
        borderRadius: "clamp(14px,2vw,20px)",
        overflow: "hidden",
        cursor: "default",
        padding: svc.featured ? "clamp(24px,4vw,44px)" : "clamp(20px,3.5vw,32px)",
        background: svc.featured ? "rgba(201,168,76,0.04)" : "rgba(255,255,255,0.025)",
        border: svc.featured
            ? "1px solid rgba(201,168,76,0.22)"
            : "1px solid rgba(255,255,255,0.07)",
        // Grid span handled via className + CSS (see gridStyle below)
    };

    const titleStyle = {
        fontFamily: "'Cormorant Garamond', serif", fontWeight: 300,
        fontSize: svc.featured ? "clamp(22px,4vw,44px)" : "clamp(18px,3vw,30px)",
        lineHeight: 1.05, letterSpacing: "-0.015em",
        color: "rgba(245,240,232,0.94)",
        margin: "0 0 clamp(10px,1.8vw,18px)",
    };

    const bodyStyle = {
        fontFamily: "'Outfit', sans-serif", fontWeight: 300,
        fontSize: "clamp(12px,1.6vw,15px)", lineHeight: 1.82,
        color: "rgba(245,240,232,0.46)",
        margin: "0 0 clamp(14px,2.2vw,24px)",
        maxWidth: svc.featured ? 560 : "none",
    };

    return (
        <motion.div
            ref={ref}
            className={svc.featured ? "svc-card svc-card--featured" : "svc-card"}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease, delay: index * 0.07 }}
            style={cardStyle}
            onMouseEnter={e => {
                e.currentTarget.style.borderColor = "rgba(201,168,76,0.42)";
                e.currentTarget.style.transform = "translateY(-5px)";
            }}
            onMouseLeave={e => {
                e.currentTarget.style.borderColor = svc.featured
                    ? "rgba(201,168,76,0.22)"
                    : "rgba(255,255,255,0.07)";
                e.currentTarget.style.transform = "translateY(0)";
            }}
        >
            {svc.featured && <div style={styles.glow} />}

            <div style={styles.cardTop}>
                <span style={styles.num}>{svc.num}</span>
                <div style={styles.meta}>
                    <span style={styles.iconWrap}>{svc.icon}</span>
                    <span style={styles.tag}>{svc.tag}</span>
                </div>
            </div>

            <h3 style={titleStyle}>{svc.title}</h3>
            <p style={bodyStyle}>{svc.body}</p>

            <div style={styles.chips}>
                {svc.highlights.map((h, i) => (
                    <span key={i} style={styles.chip}>{h}</span>
                ))}
            </div>
        </motion.div>
    );
}

export default function ServicesGrid() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-10% 0px" });

    return (
        <>
            {/* Scoped responsive styles */}
            <style>{`
        .svc-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: clamp(10px, 1.8vw, 18px);
        }
        .svc-card {
          transition: border-color 0.35s, transform 0.3s;
        }
        .svc-card--featured {
          grid-column: 1 / -1;
        }
        @media (max-width: 680px) {
          .svc-grid {
            grid-template-columns: 1fr;
          }
          .svc-card--featured {
            grid-column: 1 / -1;
          }
        }
        @media (max-width: 480px) {
          .svc-grid {
            gap: 10px;
          }
        }
      `}</style>

            <section style={styles.section}>
                <div style={styles.topRule} />
                <div style={styles.inner}>

                    {/* Heading */}
                    <motion.div
                        ref={ref}
                        initial={{ opacity: 0, y: 30 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 1, ease }}
                    >
                        <div style={styles.eyebrow}>
                            <div style={styles.eyebrowRule} />
                            <span style={styles.eyebrowLabel}>All Services</span>
                        </div>
                        <h2 style={styles.heading}>
                            Seven ways we{" "}
                            <span style={styles.headingItalic}>serve you.</span>
                        </h2>
                    </motion.div>

                    {/* Grid */}
                    <div className="svc-grid">
                        {SERVICES.map((svc, i) => (
                            <ServiceCard key={i} svc={svc} index={i} />
                        ))}
                    </div>

                </div>
            </section>
        </>
    );
}