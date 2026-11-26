export default function sitemap() {

    const baseUrl =
        "https://www.samarthajourneys.in";

    const lastModified =
        new Date();


    return [

        {
            url: baseUrl,
            lastModified,
            changeFrequency: "daily",
            priority: 1,
        },


        {
            url: `${baseUrl}/about`,
            lastModified,
            changeFrequency: "monthly",
            priority: 0.8,
        },


        {
            url: `${baseUrl}/services`,
            lastModified,
            changeFrequency: "weekly",
            priority: 0.9,
        },


        {
            url: `${baseUrl}/gallery`,
            lastModified,
            changeFrequency: "weekly",
            priority: 0.8,
        },


        {
            url: `${baseUrl}/contact`,
            lastModified,
            changeFrequency: "monthly",
            priority: 0.9,
        },


        // High-Intent Commercial Ranking Landing Pages
        {
            url: `${baseUrl}/force-traveller-on-rent-ghoti`,
            lastModified,
            changeFrequency: "weekly",
            priority: 0.95,
        },

        {
            url: `${baseUrl}/force-traveller-on-rent-nashik`,
            lastModified,
            changeFrequency: "weekly",
            priority: 0.95,
        },

        {
            url: `${baseUrl}/shirdi-tour-package`,
            lastModified,
            changeFrequency: "weekly",
            priority: 0.9,
        },

        {
            url: `${baseUrl}/igatpuri-bhandardara-tour-package`,
            lastModified,
            changeFrequency: "weekly",
            priority: 0.9,
        },


        {
            url: `${baseUrl}/privacy-policy`,
            lastModified,
            changeFrequency: "yearly",
            priority: 0.3,
        },

        {
            url: `${baseUrl}/terms-and-conditions`,
            lastModified,
            changeFrequency: "yearly",
            priority: 0.3,
        },

        {
            url: `${baseUrl}/disclaimer`,
            lastModified,
            changeFrequency: "yearly",
            priority: 0.3,
        },
    ];
}