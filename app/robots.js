export default function robots() {
    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
                disallow: [
                    "/api/",
                    "/admin/",
                ],
            },
            {
                userAgent: [
                    "Googlebot",
                    "Googlebot-Image",
                    "GPTBot",
                    "ChatGPT-User",
                    "PerplexityBot",
                    "ClaudeBot",
                    "Claude-Web",
                    "anthropic-ai",
                    "Applebot",
                    "Applebot-Extended",
                    "Google-Extended",
                    "cohere-ai",
                    "Bytespider",
                    "CCBot"
                ],
                allow: "/",
            },
        ],

        sitemap:
            "https://www.samarthajourneys.in/sitemap.xml",

        host:
            "https://www.samarthajourneys.in",
    };
}