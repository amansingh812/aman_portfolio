/* eslint-disable react/no-unescaped-entities */
/* eslint-disable @next/next/no-img-element */
import Layout from "@/components/layout/Layout"
import ContactPageForm from "@/components/elements/ContactPageForm"
import Image from "next/image"
import Link from "next/link"
import { SITE } from "@/content/site"

export const metadata = {
    title: "Contact Us — Tell Us About Your Project",
    description:
        "Tell us what you're building. We reply within one business day to talk it through, then send a written estimate. Or book a free 30-minute call — no obligation.",
    alternates: { canonical: "/contact/" },
    openGraph: {
        title: "Contact Build First Site",
        description: "Tell us about your project and get a written estimate, or book a free call.",
        url: "https://buildfirstsite.com/contact/",
    },
}

/* Three ways to reach us — email, Australia phone, WhatsApp / Calendly.
   No invented office addresses. Just the real contact points we use. */
const REACH = [
    {
        icon: "/assets/imgs/page/homepage2/icon-acquis.svg",
        title: "Email",
        lines: [
            "Best for detailed briefs, files or long-form questions.",
            SITE.email,
            "Reply within one business day.",
        ],
        action: `mailto:${SITE.email}`,
        actionLabel: "Send an email",
    },
    {
        icon: "/assets/imgs/page/homepage2/icon-active.svg",
        title: "Phone (Australia)",
        lines: [
            "Speak directly to our Australian contact.",
            SITE.phone,
            "AEST business hours, Mon–Fri.",
        ],
        action: `tel:${SITE.phone.replace(/\s+/g, "")}`,
        actionLabel: "Call now",
    },
    {
        icon: "/assets/imgs/page/homepage2/icon-retent.svg",
        title: "Book a call",
        lines: [
            "A free 30-minute call to discuss your project.",
            "No obligation, no sales pitch.",
            "Pick any time on the calendar.",
        ],
        action: SITE.calendly,
        actionLabel: "Book on Calendly",
        external: true,
    },
]

const CONTACT_SCHEMA = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "ContactPage",
            "@id": "https://buildfirstsite.com/contact/#webpage",
            "url": "https://buildfirstsite.com/contact/",
            "name": "Contact Us — Tell Us About Your Project | Build First Site",
            "description": "Tell us what you're building. We reply within one business day to talk it through, design a free homepage concept, and send a written estimate.",
            "isPartOf": { "@id": "https://buildfirstsite.com/#website" },
            "about": { "@id": "https://buildfirstsite.com/#organization" },
            "inLanguage": "en-AU",
        },
        {
            "@type": "BreadcrumbList",
            "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://buildfirstsite.com/" },
                { "@type": "ListItem", "position": 2, "name": "Contact", "item": "https://buildfirstsite.com/contact/" },
            ],
        },
    ],
}

export default function ContactPage() {
    return (
        <Layout>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(CONTACT_SCHEMA) }}
            />

            <style dangerouslySetInnerHTML={{ __html: `
.ct-step{background:#F8FAFB;border:1px solid #E4E7EC;border-radius:18px;padding:28px 24px;height:100%;text-align:left}
.ct-num{display:inline-grid;place-items:center;width:40px;height:40px;border-radius:10px;background:#006D77;color:#fff;font-weight:800;font-size:15px;margin-bottom:16px}
.ct-step h3{font-size:19px;color:#101828;margin:0 0 8px}
.ct-step p{font-size:15px;color:#475467;line-height:1.6;margin:0}
.ct-band{background:#004349;border-radius:20px;padding:36px 40px;color:#fff;display:flex;align-items:center;justify-content:space-between;gap:24px;flex-wrap:wrap}
.ct-band h3{color:#fff;font-size:24px;margin:0 0 8px}
.ct-band p{color:#E6F3F5;font-size:15px;line-height:1.6;margin:0;max-width:580px}
.ct-links{display:flex;flex-wrap:wrap;gap:12px}
@media(max-width:767px){.ct-band{padding:26px 20px}}
` }} />

            {/* ── HERO ── */}
            <section className="section-box">
                <div className="banner-hero banner-breadcrums">
                    <div className="container text-center">
                        <h1 className="text-heading-2 color-gray-1000 mb-20">Contact Us</h1>
                        <p className="text-body-text color-gray-500">
                            Tell us what you&apos;re trying to build. We&apos;ll come back with a
                            <br className="d-lg-block d-none" />
                            written scope and estimate after a short call.
                        </p>
                    </div>
                </div>
            </section>

            {/* ── PROJECT FORM SECTION ── */}
            <section className="section-box">
                <div className="container mb-20 mt-140">
                    <div className="bdrd-58 box-gray-100 icon-wave">
                        <div className="row">
                            <div className="col-lg-12 mb-60">
                                <span className="text-body-capitalized text-uppercase">Get a quote</span>
                                <h2 className="text-heading-3 color-gray-900 mt-10">Have a project in mind?</h2>
                                <p className="text-body-text color-gray-600 mt-20">
                                    The right build at the right price saves you months of headache.
                                    <br className="d-lg-block d-none" />
                                    Share your idea below — we&apos;ll talk it through and send a written estimate.
                                </p>
                            </div>

                            <div className="col-lg-4 mb-40">
                                <h4 className="text-heading-6 color-gray-900 icon-home mb-10 mt-10">
                                    Build First Site
                                </h4>
                                <p className="text-body-text color-gray-600">
                                    Australia (local contact)
                                </p>
                                <p className="text-body-text color-gray-600">
                                    <a href={`tel:${SITE.phone.replace(/\s+/g, "")}`} style={{ color: 'inherit' }}>
                                        {SITE.phone}
                                    </a>
                                </p>
                                <p className="text-body-text color-gray-600">
                                    <a href={`mailto:${SITE.email}`} style={{ color: 'inherit' }}>
                                        {SITE.email}
                                    </a>
                                </p>
                                <p className="text-body-text color-gray-600 mt-15">
                                    <a data-loc="contact-page" href={SITE.whatsapp} target="_blank" rel="noopener noreferrer"
                                        style={{ color: 'inherit', fontWeight: 500 }}>
                                        WhatsApp us →
                                    </a>
                                </p>
                                <p className="text-body-text color-gray-600 mt-15">
                                    <a data-loc="contact-google" href={SITE.googleReviews} target="_blank" rel="noopener"
                                        style={{ color: 'inherit', fontWeight: 500 }}>
                                        Find us on Google Maps · read our reviews →
                                    </a>
                                </p>
                                <p className="text-body-text color-gray-600">
                                    <a data-loc="contact-review" href={SITE.googleReviewWrite} target="_blank" rel="noopener"
                                        style={{ color: 'inherit' }}>
                                        Worked with us? Leave a Google review →
                                    </a>
                                </p>
                            </div>

                            <ContactPageForm />
                        </div>
                    </div>
                </div>
            </section>

            {/* ── THREE WAYS TO REACH US ── */}
            <section className="section-box mt-100">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12 col-sm-10 col-12 text-center mt-40">
                            <h2 className="text-heading-1 color-gray-900 mb-20">Three ways to reach us</h2>
                            <p className="text-body-lead-large color-gray-600 mt-20">
                                Prefer email, phone, or a quick call? Pick whatever suits you —
                                <br className="d-lg-block d-none" />
                                it reaches the same person either way.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="container mt-70">
                    <div className="row">
                        {REACH.map((r) => (
                            <div className="col-lg-4 col-md-12 col-sm-12 mb-30" key={r.title}>
                                <div className="list-icons hover-up h-100">
                                    <div className="item-icon">
                                        <span className="icon-left">
                                            <Image
                                                width={0} height={0} sizes="100vw"
                                                style={{ width: "auto", height: "auto" }}
                                                src={r.icon}
                                                alt={r.title}
                                            />
                                        </span>
                                        <h4 className="text-heading-4">{r.title}</h4>
                                        <p className="text-body-text color-gray-1100 mt-15">
                                            {r.lines.map((line, i) => (
                                                <span key={i}>
                                                    {line}
                                                    {i < r.lines.length - 1 && <br />}
                                                </span>
                                            ))}
                                        </p>
                                        <div className="mt-20">
                                            <a href={r.action}
                                                target={r.external ? "_blank" : undefined}
                                                rel={r.external ? "noopener noreferrer" : undefined}
                                                className="color-green-900 text-heading-6"
                                                style={{ textDecoration: 'none', fontWeight: 700 }}>
                                                {r.actionLabel} →
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── WHAT HAPPENS NEXT ── */}
            <section className="section-box mt-100 mb-100">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-10 text-center">
                            <span className="tag-1 bg-6 color-green-900">What happens next</span>
                            <h2 className="text-heading-1 color-gray-900 mt-20 mb-20">
                                Three steps, one business day
                            </h2>
                        </div>
                    </div>
                    <div className="row mt-50">
                        {[
                            { n: "01", h: "We read your brief", b: "Usually within a few hours, always within one business day." },
                            { n: "02", h: "Free homepage concept & written estimate", b: "After a short call, we design your homepage free and send a clear written scope and timeline—no hourly surprises." },
                            { n: "03", h: "You decide, zero pressure", b: "Review the design and estimate at your own pace. Say yes and we build; say no and you owe nothing." },
                        ].map((s) => (
                            <div className="col-lg-4 col-md-6 mb-30" key={s.n}>
                                <div className="ct-step">
                                    <span className="ct-num">{s.n}</span>
                                    <h3>{s.h}</h3>
                                    <p>{s.b}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="ct-band mt-50">
                        <div>
                            <h3>Want to see our work or starting prices first?</h3>
                            <p>
                                Every project comes with direct access to our builders, an Australian contact,
                                and 100% ownership of your code, domain, and hosting.
                            </p>
                            <div className="mt-15">
                                <Link href="/hire-website-builder/" style={{ color: "#83C5BE", fontWeight: 700, fontSize: 15, textDecoration: "none" }}>
                                    How hiring us works →
                                </Link>
                            </div>
                        </div>
                        <div className="ct-links">
                            <Link href="/work/" className="btn btn-default">
                                See our work
                            </Link>
                            <Link href="/pricing/" className="btn btn-black">
                                Starting prices
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

        </Layout>
    )
}
