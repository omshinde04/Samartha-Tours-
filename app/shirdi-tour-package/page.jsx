import Link from "next/link";
import { FiPhone, FiCheckCircle, FiClock, FiStar, FiMapPin, FiCalendar } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export const metadata = {
  title: "Shirdi Tour Package by Force Traveller (Nashik & Ghoti) | Samartha Journeys",
  description:
    "Book 1-Day & 2-Day Shirdi Sai Baba Darshan tour package by luxury AC Force Traveller from Nashik & Ghoti. Includes Shani Shingnapur & Trimbakeshwar. Best rates, doorstep pickup. Call +91 9373545169.",
  keywords: [
    "Shirdi tour package",
    "Shirdi tour package from Nashik",
    "Shirdi traveller booking",
    "Shirdi tour package from Ghoti",
    "Nashik to Shirdi tempo traveller",
    "Shirdi Sai Baba darshan tour",
    "Shirdi Shani Shingnapur package",
    "AC Force Traveller for Shirdi",
    "same day Shirdi tour from Nashik",
    "Shree Swami Samartha Shirdi tours"
  ],
  alternates: { canonical: "https://www.samarthajourneys.in/shirdi-tour-package" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.samarthajourneys.in/shirdi-tour-package",
    siteName: "Shree Swami Samartha Tours & Travels",
    title: "Shirdi Tour Package by Force Traveller | Nashik & Ghoti | Samartha Journeys",
    description: "Premium AC Force Traveller for Shirdi Sai Baba & Shani Shingnapur pilgrimage from Nashik & Ghoti. Doorstep pickup, clean vehicles, polite drivers.",
    images: [{ url: "/images/shirdi-sai-baba.jpg", width: 1200, height: 630, alt: "Shirdi Sai Baba Tour Package - Shree Swami Samartha Tours" }],
  },
};

const shirdiSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TouristTrip",
      "@id": "https://www.samarthajourneys.in/shirdi-tour-package/#trip",
      name: "Shirdi Sai Baba Pilgrimage Tour Package by Force Traveller",
      description: "Comfortable spiritual pilgrimage tour to Shirdi Sai Baba Temple and Shani Shingnapur from Nashik and Ghoti with luxury 17-seater AC Force Traveller.",
      provider: {
        "@type": "TravelAgency",
        name: "Shree Swami Samartha Tours & Travels",
        telephone: "+919373545169",
        url: "https://www.samarthajourneys.in",
      },
      touristType: ["Pilgrims", "Families", "Senior Citizens", "Group Tours"],
      itinerary: {
        "@type": "ItemList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Doorstep Pickup from Nashik / Ghoti" },
          { "@type": "ListItem", position: 2, name: "Scenic drive via Samruddhi Mahamarg / Highway" },
          { "@type": "ListItem", position: 3, name: "Shirdi Sai Baba Samadhi Mandir, Dwarkamai & Chavadi Darshan" },
          { "@type": "ListItem", position: 4, name: "Lunch break at authentic Maharashtra dining" },
          { "@type": "ListItem", position: 5, name: "Optional visit to Shani Shingnapur Temple" },
          { "@type": "ListItem", position: 6, name: "Comfortable return drop at your residence" },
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
        reviewCount: "164",
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.samarthajourneys.in/shirdi-tour-package/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Can the Shirdi tour be completed in 1 day from Nashik or Ghoti?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, our Same-Day Shirdi Tour starts early morning (6:00 AM - 7:00 AM) from Nashik or Ghoti. You reach Shirdi in approximately 1.5 to 2 hours, complete Kakad Aarti or regular darshan, visit Dwarkamai and Chavadi, and return comfortably by evening.",
          },
        },
        {
          "@type": "Question",
          name: "Can we include Shani Shingnapur or Trimbakeshwar in the Shirdi package?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, we specialize in customized 1-Day and 2-Day spiritual circuits. We can combine Shirdi + Shani Shingnapur or Shirdi + Trimbakeshwar Jyotirlinga based on your family's preferences.",
          },
        },
        {
          "@type": "Question",
          name: "Is the vehicle comfortable for elderly family members and children?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Absolutely. Our 17-seater luxury AC Force Traveller has extra legroom, high roof, soft pushback reclining seats, smooth suspension, and separate luggage storage, making it ideal for senior citizens and young kids.",
          },
        },
      ],
    },
  ],
};

export default function ShirdiTourPackagePage() {
  return (
    <main className="min-h-screen bg-[#0e0d0b] text-[#F3EEE3] pt-28 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(shirdiSchema) }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-[#8c8270] mb-8">
          <Link href="/" className="hover:text-[#c9a84c] transition-colors">Home</Link>
          <span>/</span>
          <Link href="/services" className="hover:text-[#c9a84c] transition-colors">Services</Link>
          <span>/</span>
          <span className="text-[#c9a84c]">Shirdi Tour Package</span>
        </nav>

        {/* Hero Section */}
        <div className="bg-gradient-to-b from-[#1a1814] to-[#12110e] border border-[#c9a84c]/30 rounded-2xl p-6 sm:p-12 relative overflow-hidden shadow-2xl mb-14">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#c9a84c]/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="inline-flex items-center gap-2 bg-[#c9a84c]/10 border border-[#c9a84c]/30 px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#c9a84c] mb-6">
            <FiStar className="text-sm" />
            <span>Spiritual Pilgrimage Specialist · 150+ Shirdi Trips Completed</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight max-w-4xl font-sora">
            <span className="text-[#c9a84c]">Shirdi Sai Baba</span> Tour Package by Luxury Force Traveller
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#b8afa0] max-w-2xl leading-relaxed font-poppins">
            Experience a peaceful, unhurried pilgrimage to Shirdi Sai Baba Temple with Shree Swami Samartha Tours & Travels. Doorstep pickup from Nashik, Ghoti, or Igatpuri in a sanitized 17-seater AC Force Traveller.
          </p>

          {/* Quick CTA Action Box */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="https://wa.me/919373545169?text=Namaste%20Shree%20Swami%20Samartha%20Tours,%20I%20want%20to%20book%20a%20Shirdi%20Tour%20Package.%20Please%20share%20package%20details%20and%20rates."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-black font-bold px-6 py-3.5 rounded-xl text-sm transition-all shadow-lg active:scale-95"
            >
              <FaWhatsapp className="text-lg" />
              <span>Book Shirdi Package on WhatsApp</span>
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
              <span>Doorstep Pickup & Drop</span>
            </div>
            <div className="flex items-center gap-2 text-[#d1c8ba]">
              <FiCheckCircle className="text-[#c9a84c] flex-shrink-0" />
              <span>Reclining Pushback Seats</span>
            </div>
            <div className="flex items-center gap-2 text-[#d1c8ba]">
              <FiCheckCircle className="text-[#c9a84c] flex-shrink-0" />
              <span>Flexible Waiting Time</span>
            </div>
            <div className="flex items-center gap-2 text-[#d1c8ba]">
              <FiCheckCircle className="text-[#c9a84c] flex-shrink-0" />
              <span>All-Inclusive Package Quotes</span>
            </div>
          </div>
        </div>

        {/* Itinerary Options */}
        <div className="mb-16">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs uppercase tracking-wider font-semibold text-[#c9a84c]">Choose Your Circuit</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1 font-sora">
              Curated Shirdi Pilgrimage Itineraries
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-[#151411] border border-[#2b271f] p-8 rounded-2xl flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold text-[#c9a84c] bg-[#c9a84c]/10 px-3 py-1 rounded-md">Option 1</span>
                <h3 className="text-xl font-bold text-white mt-3 font-sora">Same-Day Shirdi Sai Baba Express Tour</h3>
                <p className="text-xs text-[#8c8270] mt-1">Duration: 1 Day (approx. 10 - 12 hours total)</p>
                
                <ul className="mt-6 space-y-3 text-xs sm:text-sm text-[#b8afa0]">
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#c9a84c] font-bold">06:30 AM:</span>
                    <span>Pickup from your home in Nashik / Ghoti</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#c9a84c] font-bold">08:30 AM:</span>
                    <span>Arrive at Shirdi, vehicle parking & darshan prep</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#c9a84c] font-bold">09:00 AM - 01:00 PM:</span>
                    <span>Samadhi Mandir darshan, Gurusthan, Dwarkamai & Chavadi</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#c9a84c] font-bold">01:30 PM:</span>
                    <span>Prasad / Lunch break at Sai Prasadalaya</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#c9a84c] font-bold">04:00 PM:</span>
                    <span>Relaxing AC drive back with doorstep drop</span>
                  </li>
                </ul>
              </div>

              <a
                href="https://wa.me/919373545169?text=Namaste,%20I%20want%20to%20book%20the%201-Day%20Shirdi%20Express%20Tour."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 block text-center py-3 bg-[#c9a84c] hover:bg-[#b5943b] text-black font-bold text-sm rounded-xl transition-colors"
              >
                Book 1-Day Tour
              </a>
            </div>

            <div className="bg-[#151411] border border-[#2b271f] p-8 rounded-2xl flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold text-[#c9a84c] bg-[#c9a84c]/10 px-3 py-1 rounded-md">Option 2 (Most Popular)</span>
                <h3 className="text-xl font-bold text-white mt-3 font-sora">Shirdi + Shani Shingnapur Combo Tour</h3>
                <p className="text-xs text-[#8c8270] mt-1">Duration: Full Day or 2-Day Circuit</p>
                
                <ul className="mt-6 space-y-3 text-xs sm:text-sm text-[#b8afa0]">
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#c9a84c] font-bold">Morning:</span>
                    <span>Pickup and peaceful journey to Shirdi Sai Baba Temple</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#c9a84c] font-bold">Midday:</span>
                    <span>Complete darshan & visit museum and holy places</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#c9a84c] font-bold">Afternoon:</span>
                    <span>Comfortable highway drive to Shani Shingnapur</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#c9a84c] font-bold">Evening:</span>
                    <span>Lord Shani Darshan at the sacred open-air shrine</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#c9a84c] font-bold">Night:</span>
                    <span>Safe, smooth return drive back to Nashik / Ghoti</span>
                  </li>
                </ul>
              </div>

              <a
                href="https://wa.me/919373545169?text=Namaste,%20I%20want%20to%20book%20the%20Shirdi%20%2B%20Shani%20Shingnapur%20Combo%20Tour."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 block text-center py-3 bg-[#c9a84c] hover:bg-[#b5943b] text-black font-bold text-sm rounded-xl transition-colors"
              >
                Book Combo Tour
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
            {shirdiSchema["@graph"][1].mainEntity.map((faq, i) => (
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
            <h3 className="text-xl sm:text-2xl font-extrabold font-sora">Ready for Your Shirdi Pilgrimage?</h3>
            <p className="text-black/80 text-xs sm:text-sm mt-1 font-medium font-poppins">
              Call Om Shinde directly or send a WhatsApp message to book your date.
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
