import { SITE } from "@/content/site"

/** BreadcrumbList + ItemList for hub pages (/services/, /work/, /blog/, /industries/). */
export default function HubSchema({ name, path, items }) {
    const abs = (href) => `${SITE.url}${href}`
    const jsonLd = [
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
                { "@type": "ListItem", position: 2, name, item: abs(path) },
            ],
        },
        {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name,
            itemListElement: items.map((x, i) => ({
                "@type": "ListItem", position: i + 1, name: x.name, url: abs(x.href),
            })),
        },
    ]
    return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
}
