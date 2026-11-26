import Link from "next/link";
import { FiPhone, FiCheckCircle, FiShield, FiStar, FiMapPin, FiUsers } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export const metadata = {
  title: "Force Traveller on Rent in Nashik (17 Seater AC Luxury) | Best Rates",
  description:
    "Hire premium 17-seater AC Force Traveller on rent in Nashik. Doorstep pickup across College Road, Panchavati, Nashik Road & CIDCO. Weddings, Shirdi, Trimbakeshwar & outstation tours. Call +91 9373545169.",
  keywords: [
    "Force Traveller on rent Nashik",
    "Force Traveller on rent in Nashik",
    "17 seater traveller on rent Nashik",
    "tempo traveller on rent Nashik",
    "Nashik to Shirdi traveller booking",
    "Nashik to Goa traveller rental",
    "wedding traveller booking Nashik",
    "corporate traveller rental Nashik",
    "AC traveller booking Nashik",
    "best travel agency in Nashik",
    "Shree Swami Samartha Tours Nashik"
  ],
  alternates: { canonical: "https://www.samarthajourneys.in/force-traveller-on-rent-nashik" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.samarthajourneys.in/force-traveller-on-rent-nashik",
    siteName: "Shree Swami Samartha Tours & Travels",
    title: "Force Traveller on Rent in Nashik | 17 Seater AC Luxury | Samartha Journeys",
    description: "Premium 17-seater AC Force Traveller rental in Nashik. Ideal for Shirdi darshan, wedding guests, corporate tours, and Sahyadri treks. Call +91 9373545169.",
    images: [{ url: "/images/logo.png", width: 512, height: 512, alt: "Force Traveller Rental Nashik - Shree Swami Samartha Tours" }],
  },
};

const nashikSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://www.samarthajourneys.in/force-traveller-on-rent-nashik/#service",
      name: "Force Traveller on Rent in Nashik",
      serviceType: "Vehicle Rental & Group Travel",
      provider: {
        "@type": "TravelAgency",
        name: "Shree Swami Samartha Tours & Travels",
        telephone: "+919373545169",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Ghoti Budruk, Nashik District",
          addressLocality: "Nashik",
          addressRegion: "Maharashtra",
          postalCode: "422001",
          addressCountry: "IN",
        },
      },
      areaServed: {
        "@type": "City",
        name: "Nashik",
      },
      description: "Premium 17-seater AC Force Traveller rental service in Nashik city and district for outstation tours, corporate transport, family events, and religious pilgrimages.",
      offers: {
        "@type": "Offer",
        priceCurrency: "INR",
        price: "Contact for best per km and package rate",
        availability: "https://schema.org/InStock",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "172",
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.samarthajourneys.in/force-traveller-on-rent-nashik/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Which areas in Nashik do you provide pickup for Force Traveller?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We provide 24/7 doorstep pickup across all areas of Nashik including College Road, Gangapur Road, Panchavati, Mumbai Naka, Indiranagar, CIDCO, Satpur MIDC, Ambad MIDC, Nashik Road, and Deolali Camp.",
          },
        },
        {
          "@type": "Question",
          name: "Can I book a Force Traveller for wedding and marriage functions in Nashik?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, we specialize in wedding and marriage group transportation in Nashik and across Maharashtra. Our clean, sanitized 17-seater luxury AC travellers ensure your guests and family travel in royal comfort.",
          },
        },
        {
          "@type": "Question",
          name: "What are the rates for a Force Traveller on rent in Nashik?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We offer transparent per-kilometer rates as well as fixed package pricing for Shirdi, Trimbakeshwar, Saputara, Bhandardara, Mumbai Airport, and Goa. Call or WhatsApp +91 9373545169 for an instant exact quote.",
          },
        },
        {
          "@type": "Question",
          name: "Are toll, parking, and driver allowances included?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We provide 100% transparent billing. You can choose an all-inclusive fixed package or a standard per-kilometer quote with clear driver allowance and toll breakdown.",
          },
        },
      ],
    },
  ],
};

export default function ForceTravellerNashikPage() {
  return (
    <main className="min-h-screen bg-[#0e0d0b] text-[#F3EEE3] pt-28 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(nashikSchema) }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-[#8c8270] mb-8">
          <Link href="/" className="hover:text-[#c9a84c] transition-colors">Home</Link>
          <span>/</span>
          <Link href="/services" className="hover:text-[#c9a84c] transition-colors">Services</Link>
          <span>/</span>
          <span className="text-[#c9a84c]">Force Traveller in Nashik</span>
        </nav>

        {/* Hero Section */}
        <div className="bg-gradient-to-b from-[#1a1814] to-[#12110e] border border-[#c9a84c]/30 rounded-2xl p-6 sm:p-12 relative overflow-hidden shadow-2xl mb-14">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#c9a84c]/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="inline-flex items-center gap-2 bg-[#c9a84c]/10 border border-[#c9a84c]/30 px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#c9a84c] mb-6">
            <FiMapPin className="text-sm" />
            <span>Nashik City & Outstation Traveller Specialist</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight max-w-4xl font-sora">
            Luxury <span className="text-[#c9a84c]">Force Traveller on Rent</span> in Nashik
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#b8afa0] max-w-2xl leading-relaxed font-poppins">
            Need a reliable 17-seater AC Force Traveller in Nashik? Whether it&apos;s a Shirdi Sai Baba darshan, destination wedding, corporate retreat, or a weekend trek to Harihar Fort, travel in first-class luxury with Shree Swami Samartha Tours & Travels.
          </p>

          {/* Quick CTA Action Box */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="https://wa.me/919373545169?text=Namaste%20Shree%20Swami%20Samartha%20Tours,%20I%20need%20a%20Force%20Traveller%20on%20rent%20in%20Nashik.%20Please%20share%20rates%20and%20availability."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-black font-bold px-6 py-3.5 rounded-xl text-sm transition-all shadow-lg active:scale-95"
            >
              <FaWhatsapp className="text-lg" />
              <span>Get WhatsApp Quote in 2 Mins</span>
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
              <span>Doorstep Pickup Anywhere in Nashik</span>
            </div>
            <div className="flex items-center gap-2 text-[#d1c8ba]">
              <FiCheckCircle className="text-[#c9a84c] flex-shrink-0" />
              <span>17 Luxury Pushback Reclining Seats</span>
            </div>
            <div className="flex items-center gap-2 text-[#d1c8ba]">
              <FiCheckCircle className="text-[#c9a84c] flex-shrink-0" />
              <span>Powerful Chilled Air Conditioning</span>
            </div>
            <div className="flex items-center gap-2 text-[#d1c8ba]">
              <FiCheckCircle className="text-[#c9a84c] flex-shrink-0" />
              <span>Zero Breakdown Guarantee</span>
            </div>
          </div>
        </div>

        {/* Nashik Localities Covered */}
        <div className="bg-[#151411] border border-[#2b271f] rounded-2xl p-6 sm:p-10 mb-16">
          <h2 className="text-2xl font-bold text-white mb-4 font-sora">
            Pickup & Drop Locations Across Nashik
          </h2>
          <p className="text-xs sm:text-sm text-[#9c9384] mb-6 font-poppins">
            We provide on-time pickup from your doorstep, hotel, railway station, or office anywhere in Nashik:
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs sm:text-sm">
            {[
              "College Road", "Gangapur Road", "Panchavati", "Mumbai Naka",
              "Indiranagar", "CIDCO Colony", "Satpur MIDC", "Ambad MIDC",
              "Nashik Road Station", "Deolali Camp", "Pathardi Phata", "Dwarka Circle"
            ].map((loc, idx) => (
              <div key={idx} className="p-3 bg-[#0e0d0b] border border-[#221f18] rounded-lg text-[#d1c8ba] flex items-center gap-2">
                <FiMapPin className="text-[#c9a84c] flex-shrink-0 text-xs" />
                <span>{loc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Outstation Tour Packages from Nashik */}
        <div className="mb-16">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs uppercase tracking-wider font-semibold text-[#c9a84c]">Popular Journeys</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1 font-sora">
              Top Outstation Traveller Packages from Nashik
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-[#151411] border border-[#2b271f] p-6 rounded-xl flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-semibold text-[#c9a84c] bg-[#c9a84c]/10 px-2.5 py-1 rounded">Pilgrimage</span>
                <h3 className="text-lg font-bold text-white mt-3 mb-2 font-sora">Nashik to Shirdi Sai Baba</h3>
                <p className="text-xs text-[#9c9384] leading-relaxed">
                  Same-day or overnight VIP darshan trip. Covers Shirdi Sai Baba temple, Dwarkamai, and Shani Shingnapur.
                </p>
              </div>
              <a
                href="https://wa.me/919373545169?text=Namaste,%20I%20want%20to%20inquire%20about%20Nashik%20to%20Shirdi%20Force%20Traveller%20package."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 block text-center py-2.5 bg-[#c9a84c] hover:bg-[#b5943b] text-black font-bold text-xs rounded-lg transition-colors"
              >
                Inquire Rates
              </a>
            </div>

            <div className="bg-[#151411] border border-[#2b271f] p-6 rounded-xl flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-semibold text-[#c9a84c] bg-[#c9a84c]/10 px-2.5 py-1 rounded">Jyotirlinga Darshan</span>
                <h3 className="text-lg font-bold text-white mt-3 mb-2 font-sora">Nashik to Trimbakeshwar</h3>
                <p className="text-xs text-[#9c9384] leading-relaxed">
                  Sacred Jyotirlinga pilgrimage tour including Kushavarta Kund, Brahmagiri hills, and Anjaneri birthplace of Lord Hanuman.
                </p>
              </div>
              <a
                href="https://wa.me/919373545169?text=Namaste,%20I%20want%20to%20inquire%20about%20Trimbakeshwar%20tour%20from%20Nashik."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 block text-center py-2.5 bg-[#c9a84c] hover:bg-[#b5943b] text-black font-bold text-xs rounded-lg transition-colors"
              >
                Inquire Rates
              </a>
            </div>

            <div className="bg-[#151411] border border-[#2b271f] p-6 rounded-xl flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-semibold text-[#c9a84c] bg-[#c9a84c]/10 px-2.5 py-1 rounded">Hill Station & Nature</span>
                <h3 className="text-lg font-bold text-white mt-3 mb-2 font-sora">Nashik to Saputara / Bhandardara</h3>
                <p className="text-xs text-[#9c9384] leading-relaxed">
                  Scenic weekend group trip to Saputara hill station or Bhandardara waterfalls and Arthur lake. Safe mountain drivers.
                </p>
              </div>
              <a
                href="https://wa.me/919373545169?text=Namaste,%20I%20want%20to%20inquire%20about%20Saputara/Bhandardara%20tour%20from%20Nashik."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 block text-center py-2.5 bg-[#c9a84c] hover:bg-[#b5943b] text-black font-bold text-xs rounded-lg transition-colors"
              >
                Inquire Rates
              </a>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="max-w-3xl mx-auto mb-16">
          <h2 className="text-2xl font-bold text-white text-center mb-8 font-sora">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {nashikSchema["@graph"][1].mainEntity.map((faq, i) => (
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
            <h3 className="text-xl sm:text-2xl font-extrabold font-sora">Book Your Force Traveller in Nashik</h3>
            <p className="text-black/80 text-xs sm:text-sm mt-1 font-medium font-poppins">
              Available 24x7 for weddings, pilgrimages, and outstation family trips.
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
