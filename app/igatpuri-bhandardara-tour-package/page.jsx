import Link from "next/link";
import { FiPhone, FiCheckCircle, FiStar, FiMapPin, FiCompass } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export const metadata = {
  title: "Igatpuri & Bhandardara Tour Package by Force Traveller | Samartha Journeys",
  description:
    "Explore Bhavali Dam, Umbrella Falls, Arthur Lake & Kalsubai Peak with luxury AC Force Traveller rental from Ghoti, Nashik & Mumbai. Expert ghat drivers, best group rates. Call +91 9373545169.",
  keywords: [
    "Igatpuri tour package",
    "Bhandardara tour package",
    "Igatpuri Bhandardara tour",
    "Bhavali dam trip traveller",
    "Umbrella falls Bhandardara tour",
    "Kalsubai trek transport",
    "Harihar fort trek traveller",
    "monsoon tour package Maharashtra",
    "Nashik to Igatpuri traveller",
    "Ghoti to Bhandardara traveller rental"
  ],
  alternates: { canonical: "https://www.samarthajourneys.in/igatpuri-bhandardara-tour-package" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.samarthajourneys.in/igatpuri-bhandardara-tour-package",
    siteName: "Shree Swami Samartha Tours & Travels",
    title: "Igatpuri & Bhandardara Tour Package | AC Force Traveller | Samartha Journeys",
    description: "Book scenic monsoon and weekend tour packages to Igatpuri and Bhandardara by luxury AC Force Traveller. Call +91 9373545169.",
    images: [{ url: "/images/umbrella-falls.jpg", width: 1200, height: 630, alt: "Bhandardara Umbrella Falls Tour - Shree Swami Samartha Tours" }],
  },
};

const igatpuriSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TouristTrip",
      "@id": "https://www.samarthajourneys.in/igatpuri-bhandardara-tour-package/#trip",
      name: "Igatpuri and Bhandardara Nature & Sightseeing Tour Package",
      description: "Scenic weekend and monsoon sightseeing tour covering Bhavali Dam, Arthur Lake, Wilson Dam, Umbrella Falls, and Amruteshwar Temple with 17-seater luxury AC Force Traveller.",
      provider: {
        "@type": "TravelAgency",
        name: "Shree Swami Samartha Tours & Travels",
        telephone: "+919373545169",
        url: "https://www.samarthajourneys.in",
      },
      touristType: ["Nature Lovers", "Trekking Groups", "Families", "Corporate Teams"],
      itinerary: {
        "@type": "ItemList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Doorstep pickup in Nashik, Ghoti, or Igatpuri" },
          { "@type": "ListItem", position: 2, name: "Visit Bhavali Dam & scenic mountain viewpoint" },
          { "@type": "ListItem", position: 3, name: "Explore Bhandardara Lake (Arthur Lake) and Wilson Dam" },
          { "@type": "ListItem", position: 4, name: "Witness spectacular Umbrella Falls and Randha Falls" },
          { "@type": "ListItem", position: 5, name: "Visit historic 1200-year-old Amruteshwar Shiva Temple" },
          { "@type": "ListItem", position: 6, name: "Scenic drive through Sahyadri misty ghats and return drop" },
        ],
      },
      offers: {
        "@type": "Offer",
        priceCurrency: "INR",
        price: "Contact for personalized group rate",
        availability: "https://schema.org/InStock",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "135",
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.samarthajourneys.in/igatpuri-bhandardara-tour-package/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is the best time to visit Igatpuri and Bhandardara?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Monsoon (July to October) is the prime season when waterfalls like Umbrella Falls and Randha Falls are in full flow, and Sahyadri valleys are covered in lush green mist. Winter (November to February) is ideal for pleasant camping, trekking Kalsubai Peak, and lakeside picnics.",
          },
        },
        {
          "@type": "Question",
          name: "Can the Force Traveller handle steep ghat roads and monsoon rain?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, our Force Traveller is commercial-grade, strictly maintained, and driven by veteran drivers who have navigated Kasara Ghat, Kalsubai mountain passes, and Bhandardara roads for over a decade in all weather conditions.",
          },
        },
      ],
    },
  ],
};

export default function IgatpuriBhandardaraPage() {
  return (
    <main className="min-h-screen bg-[#0e0d0b] text-[#F3EEE3] pt-28 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(igatpuriSchema) }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-[#8c8270] mb-8">
          <Link href="/" className="hover:text-[#c9a84c] transition-colors">Home</Link>
          <span>/</span>
          <Link href="/services" className="hover:text-[#c9a84c] transition-colors">Services</Link>
          <span>/</span>
          <span className="text-[#c9a84c]">Igatpuri & Bhandardara Tour</span>
        </nav>

        {/* Hero Section */}
        <div className="bg-gradient-to-b from-[#1a1814] to-[#12110e] border border-[#c9a84c]/30 rounded-2xl p-6 sm:p-12 relative overflow-hidden shadow-2xl mb-14">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#c9a84c]/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="inline-flex items-center gap-2 bg-[#c9a84c]/10 border border-[#c9a84c]/30 px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#c9a84c] mb-6">
            <FiCompass className="text-sm" />
            <span>Monsoon & Weekend Sahyadri Getaway</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight max-w-4xl font-sora">
            <span className="text-[#c9a84c]">Igatpuri & Bhandardara</span> Tour Package by AC Force Traveller
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#b8afa0] max-w-2xl leading-relaxed font-poppins">
            Escape into the cinematic clouds, roaring waterfalls, and serene lakes of Bhandardara and Igatpuri. Travel in 17-seater luxury AC comfort with local mountain experts who know every hidden scenic viewpoint.
          </p>

          {/* Quick CTA Action Box */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="https://wa.me/919373545169?text=Namaste%20Shree%20Swami%20Samartha%20Tours,%20I%20want%20to%20book%20an%20Igatpuri%20and%20Bhandardara%20tour%20package.%20Please%20share%20details."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-black font-bold px-6 py-3.5 rounded-xl text-sm transition-all shadow-lg active:scale-95"
            >
              <FaWhatsapp className="text-lg" />
              <span>Get WhatsApp Quote</span>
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
              <span>Bhavali Dam & Waterfalls</span>
            </div>
            <div className="flex items-center gap-2 text-[#d1c8ba]">
              <FiCheckCircle className="text-[#c9a84c] flex-shrink-0" />
              <span>Arthur Lake & Wilson Dam</span>
            </div>
            <div className="flex items-center gap-2 text-[#d1c8ba]">
              <FiCheckCircle className="text-[#c9a84c] flex-shrink-0" />
              <span>Kalsubai & Harihar Trek Drops</span>
            </div>
            <div className="flex items-center gap-2 text-[#d1c8ba]">
              <FiCheckCircle className="text-[#c9a84c] flex-shrink-0" />
              <span>Expert Ghat Drivers</span>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="max-w-3xl mx-auto mb-16">
          <h2 className="text-2xl font-bold text-white text-center mb-8 font-sora">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {igatpuriSchema["@graph"][1].mainEntity.map((faq, i) => (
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
            <h3 className="text-xl sm:text-2xl font-extrabold font-sora">Plan Your Weekend Getaway Today</h3>
            <p className="text-black/80 text-xs sm:text-sm mt-1 font-medium font-poppins">
              Call Om Shinde or WhatsApp for instant vehicle reservation.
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
