"use client";

import { useEffect } from "react";

/**
 * Monetag Clean Ads Component for Shree Swami Samartha Tours (samarthajourneys.in)
 * - Zone 12381834: Vignette Banner (Clean interstitial with close button)
 * - Zone 12381889: In-Page Push Banner (Clean corner alert notification)
 *
 * Safety & Quality:
 * - Dedicated zones for Samartha Journeys (ID: 3559413)
 * - Safe dynamic injection avoiding duplicate scripts on route changes
 */
export default function MonetagAds() {
  useEffect(() => {
    // 1. Inject Vignette Banner (Zone: 12381834)
    if (!document.querySelector('script[data-zone="12381834"]')) {
      try {
        const s1 = document.createElement("script");
        s1.dataset.zone = "12381834";
        s1.src = "https://n6wxm.com/vignette.min.js";
        s1.async = true;
        document.body.appendChild(s1);
      } catch {
        // Ignore injection error
      }
    }

    // 2. Inject In-Page Push Banner (Zone: 12381889)
    if (!document.querySelector('script[data-zone="12381889"]')) {
      try {
        const s2 = document.createElement("script");
        s2.dataset.zone = "12381889";
        s2.src = "https://nap5k.com/tag.min.js";
        s2.async = true;
        document.body.appendChild(s2);
      } catch {
        // Ignore injection error
      }
    }
  }, []);

  return null;
}
