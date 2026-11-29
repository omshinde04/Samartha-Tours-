"use client";

import { useEffect } from "react";

/**
 * Monetag Clean Ads Component for Shree Swami Samartha Tours (samarthajourneys.in)
 * - Zone 12365108: Vignette Banner (Clean interstitial with close button)
 * - Zone 12365112: In-Page Push Banner (Clean corner alert notification)
 *
 * Safety & Quality:
 * - Clean ads only (Coursera, Udemy, booking, utility brands)
 * - Safe dynamic injection avoiding duplicate scripts on route changes
 */
export default function MonetagAds() {
  useEffect(() => {
    // 1. Inject Vignette Banner (Zone: 12365108)
    if (!document.querySelector('script[data-zone="12365108"]')) {
      try {
        const vignetteScript = document.createElement("script");
        vignetteScript.dataset.zone = "12365108";
        vignetteScript.src = "https://n6wxm.com/vignette.min.js";
        vignetteScript.async = true;
        document.body.appendChild(vignetteScript);
      } catch {
        // Ignore injection error
      }
    }

    // 2. Inject In-Page Push Banner (Zone: 12365112)
    if (!document.querySelector('script[src*="z=12365112"]')) {
      try {
        const inPagePushScript = document.createElement("script");
        inPagePushScript.src = "https://5gvci.com/act/files/tag.min.js?z=12365112";
        inPagePushScript.dataset.cfasync = "false";
        inPagePushScript.async = true;
        document.body.appendChild(inPagePushScript);
      } catch {
        // Ignore injection error
      }
    }
  }, []);

  return null;
}
