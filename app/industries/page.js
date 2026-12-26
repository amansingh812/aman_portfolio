/* eslint-disable react/no-unescaped-entities */
/* eslint-disable @next/next/no-img-element */
import Accordion from "@/components/elements/Accordion"
import Layout from "@/components/layout/Layout"
import HubSchema from "@/components/elements/HubSchema"
import Image from "next/image"
import Link from "next/link"
import { SITE } from "@/content/site"

export const metadata = {
    title: "Industries We Build For — Australia",
    description:
        "Websites and apps built for Australian industries: healthcare, real estate, trades, hospitality, education, retail, finance and startups. You own the code.",
    alternates: { canonical: "/industries/" },
    openGraph: {
        title: "Industries — Build First Site",
        description: "Websites and apps built for Australian industries. You own the code.",
        url: "https://buildfirstsite.com/industries/",
    },
}

/**
 * Eight industry cards for the project section.
 * `image` points to /public/assets/imgs/page/industries/<slug>.png — right now
 * these are stylised placeholders; drop real renders in with the same
 * filename and the page picks them up automatically.
 *
 * Card colour rotates bg-2 / bg-6 / bg-9 / bg-5 to match the Agon palette.
 */
const INDUSTRIES = [
    {
        title: "Healthcare",
        blurb: "Clinics, telehealth pages and online booking, with privacy-aware forms built around the Australian Privacy Principles.",
        href: "/industries/healthcare/",
        image: "/assets/imgs/page/industries/industry-healthcare.png",
        bg: "bg-2",
        bgInner: "bg-color-1",
    },
    {
        title: "Real Estate",
        blurb: "Property listings, agent sites, buyer portals. IDX-friendly, fast image loading, lead capture.",
        href: "/real-estate-website-design/",
        image: "/assets/imgs/page/industries/industry-real-estate.png",
        bg: "bg-6",
        bgInner: "bg-color-2",
    },
    {
        title: "Construction & Trades",
        blurb: "Tradie sites, quote forms, job management. Built for phone-first traffic and fast enquiries.",
        href: "/industries/construction-trades/",
        image: "/assets/imgs/page/industries/industry-construction.png",
        bg: "bg-9",
        bgInner: "bg-color-1",
    },
    {
        title: "Hospitality",
        blurb: "Restaurants, cafés and hotels. Menus, reservations, direct-booking flows that cut third-party fees.",
        href: "/industries/hospitality/",
        image: "/assets/imgs/page/industries/industry-hospitality.png",
        bg: "bg-5",
        bgInner: "bg-color-2",
    },
    {
        title: "Education",
        blurb: "Schools, courses, LMS and student portals. Enrolment forms, course catalogues, payment gateways.",
        href: "/industries/education/",
        image: "/assets/imgs/page/industries/industry-education.png",
        bg: "bg-2",
        bgInner: "bg-color-1",
    },
    {
        title: "Retail & E-Commerce",
        blurb: "Online stores with Stripe payments, inventory management and no per-sale platform fees.",
        href: "/industries/retail-ecommerce/",
        image: "/assets/imgs/page/industries/industry-retail-ecommerce.png",
        bg: "bg-6",
        bgInner: "bg-color-2",
    },
    {
        title: "Finance & Legal",
        blurb: "Compliance-ready sites for regulated industries. Client portals, secure document upload, audit trails.",
        href: "/industries/finance-legal/",
        image: "/assets/imgs/page/industries/industry-finance-legal.png",
        bg: "bg-9",
        bgInner: "bg-color-1",
    },
    {
        title: "Startups & SaaS",
        blurb: "MVPs, SaaS products, growth-stage apps. Ship fast, iterate faster, scale when the traction comes.",
        href: "/industries/startups-saas/",
        image: "/assets/imgs/page/industries/industry-startups-saas.png",
        bg: "bg-5",
        bgInner: "bg-color-2",
    },
]

/* Value strip in the "What we offer" section */
const OFFERS = [
    { title: "Industry-aware design", body: "We start every project by studying the top 5 sites in your industry. What works, what fails, what's missing." },
    { title: "Written estimates", body: "You get a written estimate before any work starts, phase by phase. It only changes if the scope does." },
    { title: "Modern stack", body: "Next.js, React, Tailwind, Node — the same modern stack used by large tech companies." },
    { title: "You own the code", body: "Full repo, hosting, domain, every account — yours on completion. No vendor lock-in." },
]

export default function IndustriesPage() {
    return (
        <Layout>
            <HubSchema name="Industries" path="/industries/" items={INDUSTRIES.map((x) => ({ name: x.title, href: x.href }))} />

            {/* ── HERO — the layout the homepage used until 25 Sep 2026
                (banner-1: copy left, cut-out image right). Copy unchanged.
                This also retires the template dashboards that sat here
                ("68K+ User Activated", "22 Projects Completed This Year"),
                which read as our own stats. ── */}
            <section className="section-box">
                <div className="banner-hero banner-1">
                    <div className="container">
                        <div className="row align-items-center">
                            <div className="col-lg-7">
                                <span className="tag-1">Industries we build for</span>
                                <h1 className="text-display-2 mt-20">
                                    Websites built for{" "}
                                    <span className="color-green-900">how your industry works</span>
                                </h1>
                                <p className="text-body-lead-large color-gray-500 mt-30 pr-40">
                                    Healthcare needs bookings. Trades need quote forms. Real estate
                                    needs listings. Retail needs Stripe. We&apos;ve built these features for
                                    real clients — and we&apos;ll bring what we&apos;ve learned to yours.
                                </p>
                                <div className="mt-40">
                                    <Link href="/contact/" className="btn btn-black icon-arrow-right-white mr-10">
                                        Get a quote
                                    </Link>
                                    <a data-loc="industries-hub" href={SITE.calendly} target="_blank" rel="noopener noreferrer"
                                        className="btn btn-link icon-arrow-right color-gray-900 text-heading-6">
                                        Book a free call
                                    </a>
                                </div>
                            </div>
                            <div className="col-lg-5 d-none d-lg-block">
                                <Image
                                    width={520}
                                    height={520}
                                    className="img-responsive shape-2"
                                    src="/assets/imgs/page/homepage1/banner.png"
                                    alt="Web design and development studio"
                                    priority
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── INDUSTRIES GRID (2 per row, mockup card style) ── */}
            <section className="section-box mt-90">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-2 col-sm-1 col-12" />
                        <div className="col-lg-8 col-sm-10 col-12 text-center mt-40">
                            <h2 className="text-heading-1 color-gray-900 mb-10">
                                Eight industries,<br className="d-lg-block d-none" />
                                one honest studio
                            </h2>
                            <p className="text-body-lead-large color-gray-600 mt-20">
                                Click any industry to see how we approach it, what a typical build
                                looks like, and where AUD pricing lands.
                            </p>
                        </div>
                        <div className="col-lg-2 col-sm-1 col-12" />
                    </div>
                </div>

                <div className="container mt-90 mb-100">
                    <div className="row">
                        {INDUSTRIES.map((ind) => (
                            <div className="col-lg-6 col-sm-12 mb-30" key={ind.title}>
                                <Link href={ind.href} className="d-block" style={{ textDecoration: 'none' }}>
                                    <div className={`${ind.bg} box-square hover-up h-100`}>
                                        <h4 className="text-heading-4 color-gray-900 mb-15">{ind.title}</h4>
                                        <p className="text-body-text-md color-gray-600">{ind.blurb}</p>
                                        <div className="mt-20 mb-20">
                                            <span className="text-heading-6 color-green-900">
                                                See how we build for {ind.title.toLowerCase()} →
                                            </span>
                                        </div>
                                        <div className={`box-image-inner ${ind.bgInner}`}>
                                            <Image
                                                width={0}
                                                height={0}
                                                sizes="100vw"
                                                style={{ width: "auto", height: "auto" }}
                                                src={ind.image}
                                                alt={`${ind.title} website mockup`}
                                            />
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── WHAT WE OFFER STRIP ── */}
            <section className="section-box">
                <div className="container mt-120">
                    <div className="bg-2 bdrd-58 pattern-white none-pattern pb-60">
                        <div className="row">
                            <div className="col-lg-2 col-sm-1 col-12" />
                            <div className="col-lg-8 col-sm-10 col-12 text-center mt-70">
                                <h2 className="text-heading-1 color-gray-900">What every build gets</h2>
                                <p className="text-body-lead-large color-gray-600 mt-20">
                                    No matter the industry, four things stay the same. This is what
                                    you get with any Build First Site project.
                                </p>
                            </div>
                            <div className="col-lg-2 col-sm-1 col-12" />
                        </div>

                        <div className="container mt-70">
                            <div className="row">
                                {OFFERS.map((o) => (
                                    <div className="col-lg-6 col-sm-12 mb-40" key={o.title}>
                                        <div className="p-30">
                                            <h4 className="text-heading-4 icon-leaf">{o.title}</h4>
                                            <p className="text-body-text color-gray-600 mt-15">{o.body}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── FAQ ── */}
            <section className="section-box pt-140 pb-50">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-5 mb-40">
                            <h3 className="text-heading-1">Frequently asked questions</h3>
                            <p className="text-body-text color-gray-600 mt-30">
                                Common questions from businesses across every industry we build for.
                            </p>
                            <div className="row">
                                <div className="col-lg-12 mt-50">
                                    <h4 className="text-heading-6 icon-leaf">Not sure which fits?</h4>
                                    <p className="text-body-excerpt color-gray-600 mt-15">
                                        Book a 30-minute call. We&apos;ll listen, ask questions, and tell
                                        you honestly what your industry needs — even if it&apos;s not us.
                                    </p>
                                </div>
                                <div className="col-lg-12 mt-50">
                                    <h4 className="text-heading-6 icon-leaf">Don&apos;t see your industry?</h4>
                                    <p className="text-body-excerpt color-gray-600 mt-15">
                                        These 8 are the ones we&apos;ve built for most. But we&apos;ve built for
                                        others too. Tell us what you do and we&apos;ll take it from there.
                                    </p>
                                </div>
                            </div>
                            <div className="mt-60">
                                <Link href="/contact/" className="btn btn-black icon-arrow-right-white">
                                    Contact us
                                </Link>
                                <Link href="/services/" className="btn btn-link text-heading-6">
                                    See our services
                                </Link>
                            </div>
                        </div>
                        <div className="col-lg-7">
                            <Accordion />
                        </div>
                    </div>
                </div>
            </section>

            {/* ── CTA ── */}
            <section className="section-box overflow-visible mb-100">
                <div className="container mt-100">
                    <div className="row">
                        <div className="col-lg-10 mx-auto">
                            <div className="bg-6 box-newsletter position-relative">
                                <div className="row">
                                    <div className="col-lg-7 col-md-8">
                                        <span className="text-body-capitalized color-gray-500 text-uppercase">Your industry, our next build</span>
                                        <h4 className="text-heading-2 mb-10 mt-10">
                                            Ready to see what we&apos;d build for you?
                                        </h4>
                                        <p className="text-body-text color-gray-500">
                                            Tell us about your business — we&apos;ll come back with a
                                            written scope, an AUD price and a delivery date within
                                            one business day.
                                        </p>
                                        <div className="mt-30">
                                            <Link href="/contact/" className="btn btn-black icon-arrow-right-white mr-15">
                                                Get a quote
                                            </Link>
                                            <a data-loc="industries-hub" href={SITE.calendly} target="_blank" rel="noopener noreferrer"
                                                className="btn btn-link icon-arrow-right color-gray-900">
                                                Book a free call
                                            </a>
                                        </div>
                                    </div>
                                    <div className="col-lg-5 col-md-4 mt-30 mt-lg-0 mt-md-30 mt-sm-30 position-relative text-end">
                                        <div className="block-chart shape-1">
                                            <Image width={0} height={0} sizes="100vw" style={{ width: "auto", height: "auto" }}
                                                src="/assets/imgs/template/chart.png" alt="Analytics" />
                                        </div>
                                        <Image width={0} height={0} sizes="(max-width: 992px) 60vw, 420px" style={{ width: "auto", height: "auto" }}
                                            className="img-responsive img-newsletter"
                                            src="/assets/imgs/template/img-newsletter.webp" alt="Book a call" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </Layout>
    )
}
