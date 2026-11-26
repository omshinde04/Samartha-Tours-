import Link from "next/link";
import { FiPhone, FiCheckCircle, FiShield, FiStar, FiMapPin, FiCalendar, FiUsers } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export const metadata = {
  title: "Force Traveller on Rent in Ghoti (17 Seater AC Luxury) | Best Rates",
  description:
    "Book 17-seater luxury AC Force Traveller on rent in Ghoti Budruk & Igatpuri. Best per km rates, 24x7 doorstep pickup, experienced drivers for Shirdi, Bhandardara & wedding tours. Call +91 9373545169.",
  keywords: [
    "Force Traveller on rent Ghoti",
    "Force Traveller on rent in Ghoti",
    "17 seater traveller Ghoti",
    "tempo traveller on rent Ghoti",
    "Ghoti to Shirdi traveller",
    "Ghoti to Mumbai airport traveller",
    "traveller rental Ghoti Budruk",
    "travel agency in Ghoti",
    "Shree Swami Samartha Tours Ghoti",
    "wedding traveller booking Ghoti",
    "Igatpuri traveller rental"
  ],
  alternates: { canonical: "https://www.samarthajourneys.in/force-traveller-on-rent-ghoti" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.samarthajourneys.in/force-traveller-on-rent-ghoti",
    siteName: "Shree Swami Samartha Tours & Travels",
    title: "Force Traveller on Rent in Ghoti | 17 Seater Luxury AC | Samartha Journeys",
    description: "Premium 17-seater AC Force Traveller rental in Ghoti & Igatpuri. Perfect for Shirdi, weddings, family picnics, and outstation trips. Call +91 9373545169.",
    images: [{ url: "/images/logo.png", width: 512, height: 512, alt: "Force Traveller Rental Ghoti - Shree Swami Samartha Tours" }],
  },
};

const ghotiSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://www.samarthajourneys.in/force-traveller-on-rent-ghoti/#service",
      name: "Force Traveller on Rent in Ghoti",
      serviceType: "Vehicle Rental & Group Travel",
      provider: {
        "@type": "TravelAgency",
        name: "Shree Swami Samartha Tours & Travels",
        telephone: "+919373545169",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Ghoti Budruk",
          addressLocality: "Ghoti",
          addressRegion: "Maharashtra",
          postalCode: "422402",
          addressCountry: "IN",
        },
      },
      areaServed: {
        "@type": "City",
        name: "Ghoti",
      },
      description: "Premium 17-seater AC Force Traveller rental service in Ghoti Budruk, Igatpuri, and Nashik district for pilgrimages, family functions, and outstation journeys.",
      offers: {
        "@type": "Offer",
        priceCurrency: "INR",
        price: "Contact for best customized per km & package quote",
        availability: "https://schema.org/InStock",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "148",
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.samarthajourneys.in/force-traveller-on-rent-ghoti/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "How much does a Force Traveller on rent in Ghoti cost?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Rates depend on destination, total kilometers, and duration (1-day, weekend, or multi-day). Shree Swami Samartha Tours offers the most competitive rates in Ghoti with zero hidden fees. Call or WhatsApp +91 9373545169 for an instant personalized quote.",
          },
        },
        {
          "@type": "Question",
          name: "Is the Force Traveller air-conditioned (AC) with pushback seats?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, our flagship 17-seater Force Traveller features dual-zone powerful air conditioning, luxury 2x1 pushback reclining seats, high roof for easy movement, modern music system, and a separate rooftop luggage carrier.",
          },
        },
        {
          "@type": "Question",
          name: "Do you provide pickup directly from Ghoti or Igatpuri?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, we provide 24/7 doorstep pickup anywhere in Ghoti Budruk, Igatpuri town, local resorts, railway stations, and nearby villages.",
          },
        },
        {
          "@type": "Question",
          name: "Which popular routes are booked from Ghoti?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Popular routes from Ghoti include Shirdi Sai Baba Darshan, Trimbakeshwar Jyotirlinga, Bhandardara & Umbrella Falls, Harihar Fort, Kalsubai Peak, Mumbai Airport transfers, and Pune/Goa family tours.",
          },
        },
      ],
    },
  ],
};

export default function ForceTravellerGhotiPage() {
  return (
    <main className="min-h-screen bg-[#0e0d0b] text-[#F3EEE3] pt-28 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ghotiSchema) }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-[#8c8270] mb-8">
          <Link href="/" className="hover:text-[#c9a84c] transition-colors">Home</Link>
          <span>/</span>
          <Link href="/services" className="hover:text-[#c9a84c] transition-colors">Services</Link>
          <span>/</span>
          <span className="text-[#c9a84c]">Force Traveller in Ghoti</span>
        </nav>

        {/* Hero Section */}
        <div className="bg-gradient-to-b from-[#1a1814] to-[#12110e] border border-[#c9a84c]/30 rounded-2xl p-6 sm:p-12 relative overflow-hidden shadow-2xl mb-14">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#c9a84c]/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="inline-flex items-center gap-2 bg-[#c9a84c]/10 border border-[#c9a84c]/30 px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#c9a84c] mb-6">
            <FiMapPin className="text-sm" />
            <span>#1 Trusted Traveller Operator in Ghoti & Igatpuri</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight max-w-4xl font-sora">
            Premium <span className="text-[#c9a84c]">Force Traveller on Rent</span> in Ghoti Budruk
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#b8afa0] max-w-2xl leading-relaxed font-poppins">
            Looking for a clean, reliable 17-seater AC Force Traveller for weddings, Shirdi pilgrimage, Igatpuri sightseeing, or family vacations? Experience unmatched comfort with Shree Swami Samartha Tours & Travels.
          </p>

          {/* Quick CTA Action Box */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="https://wa.me/919373545169?text=Namaste%20Shree%20Swami%20Samartha%20Tours,%20I%20need%20a%20Force%20Traveller%20on%20rent%20from%20Ghoti.%20Please%20share%20rates%20and%20details."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-black font-bold px-6 py-3.5 rounded-xl text-sm transition-all shadow-lg active:scale-95"
            >
              <FaWhatsapp className="text-lg" />
              <span>Get Instant WhatsApp Quote</span>
            </a>

            <a
              href="tel:+919373545169"
              className="flex items-center gap-2 bg-[#c9a84c] hover:bg-[#b5943b] text-black font-bold px-6 py-3.5 rounded-xl text-sm transition-all shadow-lg active:scale-95"
            >
              <FiPhone className="text-base" />
              <span>Call: +91 9373545169</span>
            </a>
          </div>

          {/* Trust Highlights */}
          <div className="mt-10 pt-8 border-t border-[#c9a84c]/20 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs sm:text-sm">
            <div className="flex items-center gap-2 text-[#d1c8ba]">
              <FiCheckCircle className="text-[#c9a84c] flex-shrink-0" />
              <span>17 Luxury Pushback Seats</span>
            </div>
            <div className="flex items-center gap-2 text-[#d1c8ba]">
              <FiCheckCircle className="text-[#c9a84c] flex-shrink-0" />
              <span>Chilled Dual-Zone AC</span>
            </div>
            <div className="flex items-center gap-2 text-[#d1c8ba]">
              <FiCheckCircle className="text-[#c9a84c] flex-shrink-0" />
              <span>Verified Mountain Drivers</span>
            </div>
            <div className="flex items-center gap-2 text-[#d1c8ba]">
              <FiCheckCircle className="text-[#c9a84c] flex-shrink-0" />
              <span>24x7 Doorstep Pickup</span>
            </div>
          </div>
        </div>

        {/* Vehicle Features Grid */}
        <div className="mb-16">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs uppercase tracking-wider font-semibold text-[#c9a84c]">First-Class Comfort</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1 font-sora">
              Why Our Force Traveller is the #1 Choice in Ghoti
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-[#151411] border border-[#2b271f] p-6 rounded-xl">
              <div className="w-10 h-10 rounded-lg bg-[#c9a84c]/10 text-[#c9a84c] flex items-center justify-center mb-4 text-xl">
                <FiUsers />
              </div>
              <h3 className="text-lg font-bold text-white mb-2 font-sora">17-Seater Spacious Cabin</h3>
              <p className="text-xs sm:text-sm text-[#9c9384] leading-relaxed">
                Generous legroom, high ceiling for easy walking inside, and 2x1 luxury reclining pushback seats ensuring zero fatigue on long road trips.
              </p>
            </div>

            <div className="bg-[#151411] border border-[#2b271f] p-6 rounded-xl">
              <div className="w-10 h-10 rounded-lg bg-[#c9a84c]/10 text-[#c9a84c] flex items-center justify-center mb-4 text-xl">
                <FiShield />
              </div>
              <h3 className="text-lg font-bold text-white mb-2 font-sora">Expert Local Drivers</h3>
              <p className="text-xs sm:text-sm text-[#9c9384] leading-relaxed">
                Skilled drivers with 10+ years of mountain ghat experience (Kasara Ghat, Kalsubai, Bhandardara). Polite, punctual, and safety-focused.
              </p>
            </div>

            <div className="bg-[#151411] border border-[#2b271f] p-6 rounded-xl">
              <div className="w-10 h-10 rounded-lg bg-[#c9a84c]/10 text-[#c9a84c] flex items-center justify-center mb-4 text-xl">
                <FiStar />
              </div>
              <h3 className="text-lg font-bold text-white mb-2 font-sora">Entertainment & Comfort</h3>
              <p className="text-xs sm:text-sm text-[#9c9384] leading-relaxed">
                High-bass surround sound music system (Bluetooth/AUX/USB), fast mobile charging ports on seats, and rooftop waterproof luggage carrier.
              </p>
            </div>
          </div>
        </div>

        {/* Popular Outstation Routes from Ghoti */}
        <div className="bg-[#151411] border border-[#2b271f] rounded-2xl p-6 sm:p-10 mb-16">
          <h2 className="text-2xl font-bold text-white mb-6 font-sora">
            Most Popular Routes Booked from Ghoti Budruk
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { route: "Ghoti to Shirdi Sai Baba Darshan", distance: "85 km", time: "2.0 Hours" },
              { route: "Ghoti to Trimbakeshwar Jyotirlinga", distance: "45 km", time: "1.2 Hours" },
              { route: "Ghoti to Bhandardara & Arthur Lake", distance: "38 km", time: "1.0 Hour" },
              { route: "Ghoti to Igatpuri Sightseeing / Bhavali Dam", distance: "12 km", time: "20 Mins" },
              { route: "Ghoti to Mumbai International Airport", distance: "135 km", time: "3.5 Hours" },
              { route: "Ghoti to Pune City / Airport", distance: "210 km", time: "4.5 Hours" },
            ].map((r, i) => (
              <div key={i} className="p-4 bg-[#0e0d0b] border border-[#221f18] rounded-xl flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-white text-xs sm:text-sm">{r.route}</h4>
                  <p className="text-[11px] text-[#8c8270] mt-0.5">{r.distance} · Approx {r.time}</p>
                </div>
                <a
                  href={`https://wa.me/919373545169?text=Namaste%20Samartha%20Journeys,%20I%20want%20to%20book%20a%20Force%20Traveller%20for%20${encodeURIComponent(r.route)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 bg-[#c9a84c]/10 text-[#c9a84c] border border-[#c9a84c]/30 rounded-lg text-xs font-medium hover:bg-[#c9a84c] hover:text-black transition-colors"
                >
                  Book
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* FAQs */}
        <div className="max-w-3xl mx-auto mb-16">
          <h2 className="text-2xl font-bold text-white text-center mb-8 font-sora">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {ghotiSchema["@graph"][1].mainEntity.map((faq, i) => (
              <div key={i} className="bg-[#151411] border border-[#2b271f] p-5 rounded-xl">
                <h4 className="font-bold text-[#F3EEE3] text-sm sm:text-base font-sora">{faq.name}</h4>
                <p className="mt-2 text-xs sm:text-sm text-[#9c9384] leading-relaxed font-poppins">{faq.acceptedAnswer.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Booking Banner */}
        <div className="bg-gradient-to-r from-[#c9a84c] to-[#a07830] text-black rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold font-sora">Plan Your Journey from Ghoti Today</h3>
            <p className="text-black/80 text-xs sm:text-sm mt-1 font-medium font-poppins">
              Call us directly or WhatsApp for immediate vehicle confirmation & best quote.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="tel:+919373545169"
              className="px-6 py-3 bg-black hover:bg-[#1a1814] text-white font-bold rounded-xl text-sm transition-all shadow-md whitespace-nowrap"
            >
              Call +91 9373545169
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
