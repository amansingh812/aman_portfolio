/* eslint-disable react/no-unescaped-entities */
/**
 * LandingPage — shared renderer for every page in content/landing-pages.js.
 *
 * This is the replacement for the standalone HTML under public/<slug>/.
 * Because it wraps <Layout>, every page rendered here gets the real Header
 * (with NAV dropdowns), the real Footer, and the Agon design system for free.
 * No page-level header, footer, font import or colour definition belongs here.
 *
 * TYPOGRAPHY AND COLOUR COME FROM THE TEMPLATE. Use the Agon utility classes
 * (text-heading-*, text-body-*, color-gray-*, color-green-*, tag-1, bg-6,
 * btn-black) — never hardcoded px sizes or hex values.
 *
 * PRICES ARE IMPORTED from content/pricing.js, never copied. That is the whole
 * point of the migration: change pricing.js once and every page updates.
 *
 * Body content renders through BlogContent so landing pages and blog posts
 * share one content model — h2/h3/p/ul/ol/table/quote/faq.
 */
import Layout from "@/components/layout/Layout"
import BlogContent from "@/components/blog/BlogContent"
import BlogContentV2, { tocFrom, pick } from "@/components/blog/BlogContentV2"
import { ReadingProgress, Toc } from "@/components/blog/BlogInteractive"
import "@/components/blog/blog-post.css"
import Image from "next/image"
import Breadcrumbs from "@/components/elements/Breadcrumbs"
import Link from "next/link"
import { SITE, NAP } from "@/content/site"
import { BUILD_TIERS, RETAINER, CARE_PLAN, instalmentLabel } from "@/content/pricing"
import { priceContext } from "@/components/landing/ServiceKit"
import ContactPageForm from "@/components/elements/ContactPageForm"

export function buildMetadata(page) {
    if (!page) return {}
    const url = `https://buildfirstsite.com/${page.slug}/`
    return {
        // ABSOLUTE title — deliberately bypasses the root `%s | Build First Site`
        // template. That suffix costs 19 characters of a ~60-character SERP
        // budget to promote a brand nobody is searching for yet. Those
        // characters are worth more spent on the keyword. Revisit once we have
        // brand search volume worth capturing.
        title: { absolute: page.metaTitle },
        description: page.metaDescription,
        alternates: { canonical: `/${page.slug}/` },
        openGraph: {
            title: page.metaTitle,
            description: page.metaDescription,
            url,
            type: "website",
            locale: "en_AU",
            // Falls back to the site-wide OG card when a page has no hero of
            // its own, so a shared link is never a blank preview.
            images: [
                {
                    url: page.image || "/assets/imgs/og/default-og.webp",
                    width: 1200,
                    height: 630,
                    alt: page.imageAlt || page.h1 || page.metaTitle,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: page.metaTitle,
            description: page.metaDescription,
            images: [page.image || "/assets/imgs/og/default-og.webp"],
        },
        // Local-search signal for city landing pages — set page.geo to emit.
        ...(page.geo && {
            other: {
                "geo.region": page.geo.region,
                "geo.placename": page.geo.placename,
                "geo.position": `${page.geo.latitude};${page.geo.longitude}`,
                ICBM: `${page.geo.latitude}, ${page.geo.longitude}`,
            },
        }),
    }
}

export default function LandingPage({ page }) {
    const url = `https://buildfirstsite.com/${page.slug}/`

    /* Only the tiers this page cares about, pulled live from pricing.js */
    /* Prices show ONLY on price-intent pages (page.showPrices). Aman, 15 Oct 2026:
       visitors come for their problem, not a price tag; the estimate follows a
       conversation, phase by phase. /pricing/ and cost pages keep the numbers. */
    const tiers = page.showPrices && page.priceTiers?.length
        ? BUILD_TIERS.filter((t) => page.priceTiers.includes(t.id))
        : []

    const faqs = (page.body || []).filter((b) => b.type === "faq")

    // ARTICLE vs SERVICE — these need different property sets.
    //
    // Until 21 Sep 2026 this emitted `@type: page.schemaType` with the SERVICE
    // shape underneath it regardless. So the four pages declaring
    // `schemaType: 'Article'` output an Article carrying name/provider/
    // areaServed and NO headline, datePublished, dateModified or author —
    // every property Google actually requires. Verified in the live DOM:
    // `datePublished: MISSING`. An invalid Article cannot produce a rich
    // result and cannot put a date in the SERP, which matters because every
    // page-one competitor for our cost queries is date-stamped and we were
    // the only undated result (docs/COST-PAGE-DEEP-DIVE-2026-09-18.md §3).
    const isArticle = page.schemaType === "Article"
    const published = page.datePublished || "2026-08-08"
    const modified = page.lastUpdated || published

    const jsonLd = [
        isArticle
            ? {
                "@context": "https://schema.org",
                "@type": "Article",
                headline: page.metaTitle,
                description: page.metaDescription,
                url,
                mainEntityOfPage: { "@type": "WebPage", "@id": url },
                datePublished: published,
                dateModified: modified,
                author: { "@type": "Organization", name: "Build First Site", url: "https://buildfirstsite.com/" },
                publisher: { "@id": "https://buildfirstsite.com/#organization" },
                inLanguage: "en-AU",
                ...(page.image && { image: `https://buildfirstsite.com${page.image}` }),
            }
            : {
            "@context": "https://schema.org",
            "@type": page.schemaType || "Service",
            name: page.metaTitle,
            description: page.metaDescription,
            url,
            // One business entity, declared only on /web-design-melbourne/.
            provider: { "@type": "Organization", "@id": "https://buildfirstsite.com/#organization", name: SITE.name, url: SITE.url },
            areaServed: page.areaServed || { "@type": "Country", name: "Australia" },
            inLanguage: "en-AU",
            ...(page.image && { image: `https://buildfirstsite.com${page.image}` }),
            ...(tiers.length && {
                offers: {
                    "@type": "Offer",
                    priceCurrency: "AUD",
                    price: Math.min(...tiers.map((t) => t.price)),
                    url: "https://buildfirstsite.com/pricing/",
                    availability: "https://schema.org/InStock",
                },
            }),
        },
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://buildfirstsite.com/" },
                { "@type": "ListItem", position: 2, name: page.breadcrumb || page.metaTitle, item: url },
            ],
        },
    ]

    /*
     * ONE business entity, declared ONLY when page.localBusiness is true —
     * currently only /web-design-melbourne/, our single verified GBP location.
     * Built from content/site.js NAP so the GBP-synced facts (geo, hours,
     * service areas) live in exactly one place. Every other landing page's
     * `Service` block above points at this @id rather than declaring its own.
     */
    if (page.localBusiness) {
        jsonLd.unshift({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            "@id": "https://buildfirstsite.com/#localbusiness",
            name: NAP.businessName,
            url: SITE.url,
            telephone: NAP.phoneE164,
            email: NAP.email,
            description: page.metaDescription,
            priceRange: "$$",
            currenciesAccepted: "AUD",
            paymentAccepted: "Credit Card, Bank Transfer, PayPal, Stripe",
            inLanguage: "en-AU",
            geo: {
                "@type": "GeoCoordinates",
                latitude: NAP.geo.latitude,
                longitude: NAP.geo.longitude,
            },
            areaServed: NAP.serviceAreas.map((name) => ({ "@type": "City", name })),
            openingHoursSpecification: NAP.openingHours.map((h) => ({
                "@type": "OpeningHoursSpecification",
                dayOfWeek: h.days,
                opens: h.opens,
                closes: h.closes,
            })),
            hasMap: SITE.social.google,
            sameAs: Object.values(SITE.social),
        })
    }

    /* Emitted only when real Q&As exist — an empty FAQPage is a schema error. */
    if (faqs.length) {
        jsonLd.push({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
        })
    }

    const pricingSection = tiers.length > 0 && (
                <section className="section-box mt-80">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-10 mx-auto">
                                <span className="tag-1 bg-6 color-green-900">Pricing</span>
                                <h2 className="text-heading-2 color-gray-900 mt-25 mb-15">
                                    Starting prices
                                </h2>
                                {/* Price framing (27 Sep 2026): what's included first, then the
                                    number, with honest reference points from pricing.js. */}
                                <p className="text-body-text color-gray-600 mb-30">
                                    What’s included, then what it costs. For context, a custom small-business
                                    site from an Australian agency is commonly quoted at {priceContext()[0].value},
                                    and a DIY builder costs {priceContext()[1].value} over five years without
                                    you ever owning the site. Every figure below is a starting point. Your
                                    estimate depends on what your project needs, and we send it in writing,
                                    phase by phase, after we have talked it through.
                                </p>
                                <div className="table-responsive">
                                    <table style={{ width: "100%", borderCollapse: "collapse" }}>
                                        <thead>
                                            <tr style={{ borderBottom: "2px solid #004E56" }}>
                                                <th className="text-body-lead color-gray-900" style={{ padding: 16, textAlign: "left" }}>Package</th>
                                                <th className="text-body-lead color-gray-900" style={{ padding: 16, textAlign: "left" }}>What’s included</th>
                                                <th className="text-body-lead color-gray-900" style={{ padding: 16, textAlign: "left" }}>Delivery</th>
                                                <th className="text-body-lead color-gray-900" style={{ padding: 16, textAlign: "right" }}>Price</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {tiers.map((t) => (
                                                <tr key={t.id} style={{ borderBottom: "1px solid #E4E7EC" }}>
                                                    <td style={{ padding: 18 }}>
                                                        <span className="text-heading-6 color-gray-900">{t.name}</span>
                                                        <p className="text-body-small color-gray-500 mb-0 mt-5">{t.tagline}</p>
                                                    </td>
                                                    <td className="text-body-text color-gray-600" style={{ padding: 18 }}>{t.scope}</td>
                                                    <td className="text-body-text color-gray-600" style={{ padding: 18 }}>{t.delivery}</td>
                                                    <td style={{ padding: 18, textAlign: "right" }}>
                                                        {!/^from/i.test(t.priceLabel) && <span className="text-body-small color-gray-500 d-block">From</span>}
                                                        <span className="text-heading-5 color-green-900">{t.priceLabel}</span>
                                                        <span className="text-body-small color-gray-500 d-block">{instalmentLabel(t) ? `or ${instalmentLabel(t)}` : "starting price"}</span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                                <p className="text-body-text color-gray-600 mt-25">
                                    Ongoing <strong>{CARE_PLAN.name} from {CARE_PLAN.priceLabel}{CARE_PLAN.period}</strong>,
                                    or {RETAINER.name} at {RETAINER.priceLabel}{RETAINER.period}. Both optional, cancel with 30 days notice.
                                    Your homepage is designed free before you pay anything.{" "}
                                    <Link href="/pricing/" className="color-green-900">See all pricing →</Link>
                                </p>
                                <p className="text-body-small color-gray-500">
                                    All prices AUD · GST not included · You own the code
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            )

    return (
        <Layout>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            {/* ── HERO (v2 format, Nov 2026) ── */}
            {page.format === "v2" ? (
                <div className="bp">
                    <ReadingProgress />
                    <header className="bp-hero">
                        <div className="container">
                            <div className="bp-hero-grid">
                                <div>
                                    <Breadcrumbs items={[{ name: page.breadcrumb || page.metaTitle }]} />
                                    <span className="bp-chip">{page.eyebrow}</span>
                                    <h1>{page.h1}</h1>
                                    <p className="bp-lead">{page.lead}</p>
                                    <div className="bp-byline">
                                        <span className="bp-avatar" aria-hidden="true">BFS</span>
                                        <span>By <Link href="/about/">Build First Site</Link></span>
                                        <span>·</span>
                                        <span>Updated <time dateTime={modified}>{new Date(modified).toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric" })}</time></span>
                                    </div>
                                    <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 26 }}>
                                        <Link href={page.inlineForm ? "#quote" : "/free-homepage-design/"} data-event="free_design_cta" data-package="landing-hero" className="bp-btn bp-btn-k">{page.heroCta || "Get a free homepage design"}</Link>
                                        <a data-loc="landing-page" href={SITE.calendly} target="_blank" rel="noopener noreferrer" className="bp-btn bp-btn-o">Book a free call</a>
                                    </div>
                                </div>
                                {page.image && (
                                    <div className="bp-heroimg">
                                        <Image src={pick(page.heroImage, page.image)} alt={page.imageAlt || page.h1} width={1200} height={675}
                                            sizes="(max-width: 991px) 100vw, 520px" priority />
                                    </div>
                                )}
                            </div>
                            {page.answer && (
                                <div className="bp-answer">
                                    <div className="bp-ic" aria-hidden="true">💡</div>
                                    <div><h2>Short answer</h2><p>{page.answer}</p></div>
                                </div>
                            )}
                        </div>
                    </header>
                    {pricingSection}
                    <div className="container">
                        <div className="bp-layout">
                            <Toc items={tocFrom(page.body)} />
                            <article className="bp-article">
                                {page.takeaways?.length > 0 && (
                                    <div className="bp-takeaways">
                                        <h2>⚡ Key takeaways</h2>
                                        <ul>{page.takeaways.map((t, k) => <li key={k}><span className="bp-tick" aria-hidden="true">✓</span><span dangerouslySetInnerHTML={{ __html: t }} /></li>)}</ul>
                                    </div>
                                )}
                                <BlogContentV2 blocks={page.body} />
                            </article>
                        </div>
                    </div>
                </div>
            ) : (<>
            {/* ── HERO ── */}
            <section className="section-box mt-70">
                <div className="container">
                    <div className="row">
                        <div className={page.image ? "col-lg-7" : "col-lg-9"}>
                            {/* Same trail as the BreadcrumbList JSON-LD above —
                                keep them in sync or the markup describes
                                something the user cannot see. */}
                            <Breadcrumbs items={[{ name: page.breadcrumb || page.metaTitle }]} />
                            <span className="tag-1 bg-6 color-green-900">{page.eyebrow}</span>
                            <h1 className="text-heading-1 color-gray-900 mt-25 mb-20">{page.h1}</h1>
                            <p className="text-body-lead-large color-gray-600 mb-20">{page.lead}</p>
                            {/* Visible date on guide-style pages. The schema
                                carries dateModified, but a date a reader can
                                see is the point: every page-one competitor for
                                these queries shows one, and on a pricing page
                                "is this still current?" is the first thing a
                                reader needs answered. Rendered from the same
                                value the schema uses so they can't drift. */}
                            {isArticle && (
                                <p className="text-body-text color-gray-500 mb-40">
                                    Last updated{" "}
                                    <time dateTime={modified}>
                                        {new Date(modified).toLocaleDateString("en-AU", {
                                            day: "numeric", month: "long", year: "numeric",
                                        })}
                                    </time>
                                </p>
                            )}
                            {page.answer && (
                                <div className="mb-30" style={{ background: "#E6F3F5", borderLeft: "4px solid #006D77", borderRadius: 12, padding: "20px 24px" }}>
                                    <h2 className="text-body-lead color-gray-900 mb-5" style={{ fontSize: 15, textTransform: "uppercase", letterSpacing: ".06em" }}>Short answer</h2>
                                    <p className="text-body-text color-gray-900 mb-0">{page.answer}</p>
                                </div>
                            )}
                            {/* Pages with an inline form scroll to it; others go to /contact/. */}
                            <Link href={page.inlineForm ? "#quote" : "/contact/"} className="btn btn-black icon-arrow-right-white mr-15">
                                Get an estimate
                            </Link>
                            <a data-loc="landing-page" href={SITE.calendly} target="_blank" rel="noopener noreferrer"
                                className="btn btn-default">
                                Book a free call
                            </a>
                        </div>
                        {/* ONE hero image. There were two of these blocks until
                            21 Sep 2026 — a later edit added a second copy rather
                            than editing the first, so every landing page with art
                            rendered the same image twice on desktop, once beside
                            the heading and once below the CTAs.

                            The survivor is the one carrying `priority` (this is
                            the LCP element) and it no longer hides below lg, so
                            phones get the art too. Renders only when the page
                            defines an image, so pages without art keep the wide
                            text layout instead of an empty column. */}
                        {page.image && (
                            <div className="col-lg-5">
                                <Image
                                    src={page.image}
                                    alt={page.imageAlt || page.h1}
                                    width={1200}
                                    height={675}
                                    sizes="(max-width: 992px) 100vw, 480px"
                                    style={{ width: "100%", height: "auto", borderRadius: 16, marginTop: 25 }}
                                    priority
                                />
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {pricingSection}

            {/* ── BODY ── */}
            <section className="section-box mt-80">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-10 mx-auto">
                            <div className="single-detail">
                                <BlogContent blocks={page.body} />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            </>)}

            {/* ── INLINE QUOTE FORM — only on pages with `inlineForm: true`.
                ONE form, after the prices, body and FAQs. Until 8 Oct 2026 there
                was a second identical form directly under the hero; Aman flagged
                the page as asking twice. The hero "Get an estimate" button now
                scrolls here (#quote) instead. ── */}
            {page.inlineForm && (
                <section className="section-box mt-80" id="quote" style={{ scrollMarginTop: 110 }}>
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-10 mx-auto">
                                <div className="p-40 bdrd-16" style={{ background: "#EEF6F2", border: "1px solid #DBECE5" }}>
                                    <h2 className="text-heading-3 color-gray-900">Ready when you are</h2>
                                    <p className="text-body-lead color-gray-600 mt-10 mb-30">Send the details and we’ll get back to you within one business day to talk through your project.</p>
                                    <div className="row">
                                        <ContactPageForm source={`${page.breadcrumb || page.slug} (page form)`} wrapperClass="col-lg-12" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* ── RELATED ── */}
            {page.related?.length > 0 && (
                <section className="section-box mt-60">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-10 mx-auto">
                                <p className="text-body-small color-gray-500">
                                    Related:{" "}
                                    {page.related.map((r, i) => (
                                        <span key={r.href}>
                                            {i > 0 && " · "}
                                            <Link href={r.href} className="color-green-900">{r.label}</Link>
                                        </span>
                                    ))}
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* ── CTA ── */}
            <section className="section-box mt-80 mb-100">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-10 mx-auto">
                            <div style={{ background: "#006D77", borderRadius: 16, padding: "56px 44px", textAlign: "center" }}>
                                <h2 className="text-heading-2 mb-20" style={{ color: "#fff" }}>
                                    Tell us about your project
                                </h2>
                                <p className="text-body-lead-large mb-40"
                                    style={{ color: "#BEE1E6", maxWidth: 620, margin: "0 auto 40px" }}>
                                    Tell us what the business needs to do. We will talk it through, then send
                                    a plan and an estimate, phase by phase.
                                </p>
                                <Link href="/contact/" className="btn btn-black mr-15"
                                    style={{ background: "#83C5BE", color: "#004E56" }}>
                                    Get an estimate
                                </Link>
                                <a data-loc="landing-page" href={SITE.calendly} target="_blank" rel="noopener noreferrer"
                                    className="btn btn-default">
                                    Book a free call
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    )
}
