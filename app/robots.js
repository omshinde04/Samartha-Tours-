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
                userAgent: "Googlebot",
                allow: "/",
            },
            {
                userAgent: "Googlebot-Image",
                allow: [
                    "/images/",
                    "/",
                ],
            },
        ],

        sitemap:
            "https://www.samarthajourneys.in/sitemap.xml",

        host:
            "https://www.samarthajourneys.in",
    };
}