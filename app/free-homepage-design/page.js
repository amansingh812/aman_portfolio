/* eslint-disable react/no-unescaped-entities */
/**
 * /free-homepage-design/ — the risk-reversal offer as its own page (Sprint 1,
 * 6 Oct 2026). Built to be the ad landing page and the target of every
 * "free homepage design" CTA on the site.
 *
 * HONESTY (CLAUDE.md §1): what the client receives is a DESIGN of their
 * homepage, not a working site. Never call it a "demo site" or "free website".
 * The turnaround comes from FREE_DESIGN in content/pricing.js.
 *
 * Primary keyword: "free homepage design" / "free website design mockup".
 * /website-design-quote/ owns "website design quote"; do not compete with it.
 */
import Layout from "@/components/layout/Layout"
import Link from "next/link"
import Image from "next/image"
import fs from "node:fs"
import path from "node:path"

const has = (src) => fs.existsSync(path.join(process.cwd(), "public", src))
const FD_IMG = "/assets/imgs/page/services/x/free-design.png"
import ContactPageForm from "@/components/elements/ContactPageForm"
import { SITE } from "@/content/site"
import { FREE_DESIGN } from "@/content/pricing"

const URL = "https://buildfirstsite.com/free-homepage-design/"

export const metadata = {
    title: { absolute: "Free Homepage Design Before You Pay | Build First Site" },
    description:
        `See your homepage designed free, with your real business name and services, usually within ${FREE_DESIGN.turnaround}. Pay only if you go ahead. A written estimate, and you own the code.`,
    alternates: { canonical: "/free-homepage-design/" },
    openGraph: {
        title: "See your homepage designed free, before you pay",
        description: FREE_DESIGN.promise,
        url: URL,
        type: "website",
    },
}

const STEPS = [
    { t: "Tell us about the business", b: "What you do, who you serve, and what the website should help with. Two minutes, no call needed." },
    { t: `See your homepage in ${FREE_DESIGN.turnaround}`, b: "A design of your homepage using your real business name, services and photos (or good placeholders if you don't have any yet)." },
    { t: "Decide, with no pressure", b: "Love it? We talk it through and send a written estimate and a delivery date. Not for you? You walk away and owe nothing." },
]

const YOU_GET = [
    "A homepage design for your actual business, not a template preview",
    "Your services, your suburbs, your call to action",
    "Desktop and mobile views",
    "A short note on the pages we'd recommend and why",
    "A written estimate if you want to go ahead",
]

const FAQS = [
    { q: "Is it actually free?", a: "Yes. There is no deposit, no card and no obligation. We do it because seeing the work on your own business is the fastest way for you to decide whether we're the right fit." },
    { q: "Is this a working website?", a: "No. It is a design of your homepage: what it will look like and say. The build starts only if you decide to go ahead, after you have a written estimate." },
    { q: `How long does it take?`, a: `Usually ${FREE_DESIGN.turnaround} from when we have the details we need. If we need anything else, we'll ask in one message rather than a back-and-forth.` },
    { q: "What does the full website cost?", a: "It depends on the size of the site and the features it needs. After the design and a short call, you get a written estimate, broken into phases if that suits your budget. Typical starting points are on our pricing page." },
    { q: "Do I own the website if I go ahead?", a: "Yes. The code, domain and hosting are in your name. No proprietary platform, no lock-in." },
    { q: "Why would you do this for free?", a: "Because it's the honest way to sell a website. You judge real work instead of a sales pitch, and we only build for people who already like what they've seen." },
]

const css = `
.fd-ans{display:grid;grid-template-columns:auto 1fr;gap:18px;background:#004349;border-radius:18px;padding:24px 28px;margin-top:40px}
.fd-ans h2{font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#BEE1E6;margin:0 0 6px}
.fd-ans p{margin:0;color:#fff;font-size:18px;line-height:1.6}
.fd-story{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center}
.fd-story img{width:100%;height:auto;border-radius:22px;box-shadow:0 26px 50px -30px rgba(16,24,40,.45)}
.fd-ind{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:30px}
.fd-ind div{background:#fff;border:1px solid #E4E7EC;border-radius:14px;padding:18px}
.fd-ind b{display:block;color:#101828;margin-bottom:4px}
.fd-ind span{font-size:15px;color:#475467}
.fd-ceo{display:grid;grid-template-columns:auto 1fr;gap:22px;background:#F8FAFB;border:1px solid #E4E7EC;border-radius:22px;padding:32px}
.fd-av{width:60px;height:60px;border-radius:50%;background:#006D77;color:#fff;display:grid;place-items:center;font-weight:800;font-size:20px}
@media(max-width:991px){.fd-story{grid-template-columns:1fr;gap:26px}.fd-ind{grid-template-columns:1fr 1fr}}
@media(max-width:560px){.fd-ind{grid-template-columns:1fr}.fd-ans,.fd-ceo{grid-template-columns:1fr}}

.fd-hero { background:#F4FAFB; border-radius:24px; padding:70px 50px; }
@media (max-width:767px){ .fd-hero{ padding:44px 22px; } }
.fd-steps { display:grid; grid-template-columns:repeat(3,1fr); gap:24px; }
@media (max-width:860px){ .fd-steps{ grid-template-columns:1fr; } }
.fd-box { background:#fff; border:1px solid #E4E7EC; border-radius:16px; padding:30px; height:100%; }
.fd-n { width:44px; height:44px; border-radius:50%; background:#006D77; color:#fff; display:grid;
  place-items:center; font-weight:700; margin-bottom:18px; }
.fd-list { list-style:none; padding:0; margin:0; }
.fd-list li { position:relative; padding:9px 0 9px 30px; }
.fd-list li::before { content:"✓"; position:absolute; left:0; top:8px; color:#006D77; font-weight:800; }
.fd-form { background:#fff; border:1px solid #E4E7EC; border-radius:20px; padding:36px 30px;
  box-shadow:0 20px 50px rgba(16,24,40,.07); }
.fd-faq { border-bottom:1px solid #E4E7EC; padding:26px 0; }
`

export default function FreeHomepageDesignPage() {
    const jsonLd = [
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://buildfirstsite.com/" },
                { "@type": "ListItem", position: 2, name: "Free homepage design", item: URL },
            ],
        },
        {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Free homepage design",
            serviceType: "Website homepage design",
            provider: { "@type": "Organization", name: SITE.name, url: SITE.url },
            areaServed: { "@type": "Country", name: "Australia" },
            offers: { "@type": "Offer", price: 0, priceCurrency: "AUD", url: URL },
        },
        {
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to get a free homepage design",
            step: STEPS.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.t, text: s.b })),
        },
        {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        },
    ]

    return (
        <Layout>
            <style dangerouslySetInnerHTML={{ __html: css }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            {/* HERO + FORM */}
            <section className="section-box mt-50" id="get-started">
                <div className="container">
                    <div className="fd-hero">
                        <div className="row align-items-center">
                            <div className="col-lg-6 mb-40">
                                <span className="tag-1 bg-6 color-green-900">Free · no obligation</span>
                                <h1 className="text-heading-1 color-gray-900 mt-25 mb-20">
                                    See your homepage designed free, before you pay
                                </h1>
                                <p className="text-body-lead-large color-gray-600 mb-30">
                                    Tell us about your business and we'll design your homepage, usually
                                    within {FREE_DESIGN.turnaround}. If you love it, you get a written estimate.
                                    If not, you walk away and owe nothing.
                                </p>
                                <ul className="fd-list">
                                    <li className="text-body-text color-gray-900">No deposit, no card, no obligation</li>
                                    <li className="text-body-text color-gray-900">Designed for your real business, not a template</li>
                                    <li className="text-body-text color-gray-900">A written estimate for the full site, phase by phase</li>
                                </ul>
                                {/* Phones: the form sits ~870px down, so give a jump to it
                                    (Impeccable critique, 9 Oct 2026). Hidden on desktop. */}
                                <a href="#fd-form" className="btn btn-black icon-arrow-right-white mt-30 d-lg-none">Get my free homepage design</a>
                            </div>
                            <div className="col-lg-6">
                                <div className="fd-form" id="fd-form" style={{ scrollMarginTop: 110 }}>
                                    <h2 className="text-heading-4 color-gray-900 mb-20">Get my free homepage design</h2>
                                    <div className="row">
                                        <ContactPageForm
                                            source="Free homepage design"
                                            variant="free-design"
                                            wrapperClass="col-lg-12"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="fd-ans">
                        <div aria-hidden="true" style={{ fontSize: 26 }}>💡</div>
                        <div>
                            <h2>Short answer</h2>
                            <p>
                                Build First Site designs your website homepage for free, usually within {FREE_DESIGN.turnaround}, using your
                                real business name, services and photos. There is no deposit and no obligation. If you like it, you get a
                                written estimate for the full site; if not, you walk away and owe nothing. Available to businesses in Australia
                                and worldwide.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* WHY DESIGN FIRST (12 Nov 2026) */}
            <section className="section-box mt-100">
                <div className="container">
                    <div className="fd-story">
                        <div>
                            {has(FD_IMG) && (
                                <Image src={FD_IMG} alt="A homepage design mock-up on a designer's monitor with colour swatches and wireframe sketches"
                                    width={1200} height={900} loading="lazy" sizes="(max-width: 991px) 100vw, 560px" />
                            )}
                        </div>
                        <div>
                            <span className="tag-1 bg-6 color-green-900">Why we design first</span>
                            <h2 className="text-heading-2 color-gray-900 mt-20 mb-20">Hiring a web developer shouldn’t be a leap of faith</h2>
                            <p className="text-body-lead color-gray-600">
                                Most agencies ask for a deposit before you have seen a single screen. You choose based on a sales call and a
                                portfolio of other people’s businesses, then hope the result fits yours.
                            </p>
                            <p className="text-body-lead color-gray-600">
                                We flip that. You see your own homepage, designed for your business, before you spend anything. It is the
                                fastest way for you to judge our work, and for us to understand what you need. See what the full build involves on our{" "}
                                <Link href="/services/web-development/" className="color-green-900">website development page</Link>.
                            </p>
                            <ul className="fd-list mt-20">
                                <li className="text-body-text color-gray-900">Your logo, colours, services and photos, not placeholder text</li>
                                <li className="text-body-text color-gray-900">Desktop and mobile versions of the homepage</li>
                                <li className="text-body-text color-gray-900">Sent as a design preview, with notes on the rest of the site</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* HOW IT WORKS */}
            <section className="section-box mt-100">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8 mx-auto text-center">
                            <span className="tag-1 bg-6 color-green-900">How it works</span>
                            <h2 className="text-heading-2 color-gray-900 mt-25 mb-50">Three steps, no pressure</h2>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-10 mx-auto">
                            <div className="fd-steps">
                                {STEPS.map((s, i) => (
                                    <div key={s.t} className="fd-box">
                                        <div className="fd-n">{i + 1}</div>
                                        <h3 className="text-heading-5 color-gray-900 mb-10">{s.t}</h3>
                                        <p className="text-body-text color-gray-600 mb-0">{s.b}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* WHAT YOU GET + PROOF */}
            <section className="section-box mt-100">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-5 mx-auto mb-40">
                            <span className="tag-1 bg-6 color-green-900">What you get</span>
                            <h2 className="text-heading-2 color-gray-900 mt-25 mb-25">Real work on your business</h2>
                            <ul className="fd-list">
                                {YOU_GET.map((y) => <li key={y} className="text-body-text color-gray-900">{y}</li>)}
                            </ul>
                        </div>
                        <div className="col-lg-5 mx-auto">
                            <div className="fd-box">
                                <h3 className="text-heading-5 color-gray-900 mb-10">Judge us on live work</h3>
                                <p className="text-body-text color-gray-600 mb-20">
                                    These are live sites we built for real clients. Open them on your
                                    phone and check how fast they load.
                                </p>
                                <ul className="fd-list mb-20">
                                    <li><Link href="/work/hs-race-gear/" className="color-green-900">HS Race Gear</Link> <span className="color-gray-500 text-body-small">· online store</span></li>
                                    <li><Link href="/work/mobile-armour/" className="color-green-900">Mobile Armour</Link> <span className="color-gray-500 text-body-small">· online store</span></li>
                                    <li><Link href="/work/autozenlyai/" className="color-green-900">Autozenly AI</Link> <span className="color-gray-500 text-body-small">· AI web app</span></li>
                                </ul>
                                <Link href="/work/" className="btn btn-default icon-arrow-right">See all our work</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* WHO IT'S FOR */}
            <section className="section-box mt-100">
                <div className="container">
                    <div className="row"><div className="col-lg-8 mx-auto text-center">
                        <span className="tag-1 bg-6 color-green-900">Who it’s for</span>
                        <h2 className="text-heading-2 color-gray-900 mt-25">Any business that wants to see before it buys</h2>
                    </div></div>
                    <div className="fd-ind">
                        <div><b>New businesses</b><span>Your first website, designed around what you sell.</span></div>
                        <div><b>Businesses with an old site</b><span>See how a redesign would look before committing. <Link href="/small-business-website-redesign/" className="color-green-900">Redesigns →</Link></span></div>
                        <div><b>Trades and local services</b><span>Call-first homepages built to win local jobs. <Link href="/tradie-website-design/" className="color-green-900">Tradie sites →</Link></span></div>
                        <div><b>Clinics and NDIS providers</b><span>Accessible, booking-focused homepages. <Link href="/ndis-website-design/" className="color-green-900">NDIS sites →</Link></span></div>
                        <div><b>Online sellers</b><span>A store homepage that showcases your best products. <Link href="/ecommerce-development/" className="color-green-900">E-commerce →</Link></span></div>
                        <div><b>Hospitality</b><span>Menus, bookings and atmosphere on the first screen. <Link href="/restaurant-website-design/" className="color-green-900">Restaurant sites →</Link></span></div>
                    </div>
                </div>
            </section>

            {/* FOUNDER NOTE */}
            <section className="section-box mt-100">
                <div className="container">
                    <div className="row"><div className="col-lg-10 mx-auto">
                        <div className="fd-ceo">
                            <span className="fd-av" aria-hidden="true">BFS</span>
                            <div>
                                <p className="text-body-lead color-gray-700 mb-10">
                                    “We offer the homepage design free because we’d rather earn your trust with real work than with a pitch.
                                    If the design isn’t right for you, you’ve lost nothing, and we’ve learned what you need.”
                                </p>
                                <p className="text-heading-6 color-gray-900 mb-0">Build First Site <span className="color-gray-500" style={{ fontWeight: 400 }}>· Engineering &amp; Client Team</span></p>
                            </div>
                        </div>
                    </div></div>
                </div>
            </section>

            {/* FAQ */}
            <section className="section-box mt-100">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8 mx-auto">
                            <h2 className="text-heading-2 color-gray-900 mb-30 text-center">Questions</h2>
                            {FAQS.map((f) => (
                                <div key={f.q} className="fd-faq">
                                    <h3 className="text-heading-6 color-gray-900 mb-10">{f.q}</h3>
                                    <p className="text-body-text color-gray-600 mb-0">{f.a}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section-box mt-100 mb-100">
                <div className="container text-center">
                    <h2 className="text-heading-2 color-gray-900 mb-20">Ready to see it?</h2>
                    <p className="text-body-lead-large color-gray-600 mb-30">{FREE_DESIGN.promise}</p>
                    <a href="#get-started" className="btn btn-black icon-arrow-right-white mr-10 mb-10">Get my free homepage design</a>
                    <a data-loc="free-design-page" href={SITE.calendly} target="_blank" rel="noopener noreferrer"
                        className="btn btn-default mb-10">Book a free call instead</a>
                    <p className="text-body-small color-gray-500 mt-25">
                        Related: <Link href="/pricing/" className="color-green-900">pricing</Link>{" · "}
                        <Link href="/how-much-does-a-website-cost-australia/" className="color-green-900">what a website costs</Link>{" · "}
                        <Link href="/website-design-quote/" className="color-green-900">get a website quote</Link>
                    </p>
                </div>
            </section>
        </Layout>
    )
}
