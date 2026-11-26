"use client";

import { useState, useEffect } from "react";
import { FiPhone, FiMessageCircle } from "react-icons/fi";

export default function FloatingContactBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Mobile Sticky Bottom Action Bar */}
      <div
        className={`md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#0e0d0b]/95 backdrop-blur-md border-t border-[#c9a84c]/30 px-3 py-2.5 transition-transform duration-300 ${
          visible ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
          {/* Call Button */}
          <a
            href="tel:+919373545169"
            className="flex items-center justify-center gap-2 py-3 px-3 rounded-lg bg-[#1a1814] border border-[#c9a84c]/40 text-[#c9a84c] font-semibold text-xs tracking-wide shadow-md active:scale-95 transition-all"
          >
            <FiPhone className="text-base animate-pulse" />
            <span>Call Driver</span>
          </a>

          {/* WhatsApp Button */}
          <a
            href="https://wa.me/919373545169?text=Namaste%20Shree%20Swami%20Samartha%20Tours,%20I%20want%20to%20inquire%20about%20Force%20Traveller%20rental%20rates%20and%20availability."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-3 px-3 rounded-lg bg-[#25D366] hover:bg-[#20ba5a] text-black font-bold text-xs tracking-wide shadow-md active:scale-95 transition-all"
          >
            <FiMessageCircle className="text-base text-black" />
            <span>WhatsApp Booking</span>
          </a>
        </div>
      </div>

      {/* Desktop Floating WhatsApp Badge */}
      <div
        className={`hidden md:flex fixed bottom-8 right-8 z-50 flex-col gap-3 transition-opacity duration-300 ${
          visible ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <a
          href="https://wa.me/919373545169?text=Namaste%20Shree%20Swami%20Samartha%20Tours,%20I%20want%20to%20inquire%20about%20Force%20Traveller%20rental%20rates%20and%20availability."
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-3 bg-[#25D366] hover:bg-[#20ba5a] text-black font-semibold text-sm px-4 py-3 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all"
        >
          <FiMessageCircle className="text-xl" />
          <span className="pr-1">Book on WhatsApp</span>
        </a>

        <a
          href="tel:+919373545169"
          className="group flex items-center gap-3 bg-[#0e0d0b] border border-[#c9a84c]/60 text-[#c9a84c] hover:bg-[#c9a84c] hover:text-black font-semibold text-sm px-4 py-2.5 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all"
        >
          <FiPhone className="text-base" />
          <span className="pr-1">+91 9373545169</span>
        </a>
      </div>
    </>
  );
}
