/* eslint-disable react/no-unescaped-entities */
/* eslint-disable @next/next/no-img-element */
import Accordion from "@/components/elements/Accordion"
import AboutContactForm from "@/components/elements/AboutContactForm"
import Layout from "@/components/layout/Layout"
import ProjectThumb from "@/components/portfolio/ProjectThumb"
import Image from "next/image"
import Link from "next/link"
import { SITE } from "@/content/site"
import { BLOG_POSTS } from "@/content/blog"
import { CASE_STUDIES } from "@/content/case-studies"
import { ABOUT_FAQS } from "@/content/pricing"
import { HOME_FAQS } from "@/content/home"

export const metadata = {
    title: { absolute: "About Build First Site — Web Development, SEO & AEO Team in Australia" },
    description:
        "Meet the engineering and client team behind Build First Site. From scratch to customer engagement: custom websites, technical SEO, Answer Engine Optimization (AEO) for ChatGPT, Claude & Gemini, free homepage design first, and 100% code ownership.",
    alternates: { canonical: "/about/" },
    openGraph: {
        title: "About Build First Site — From Scratch to Customer Engagement",
        description:
            "Custom websites, web apps, technical SEO, and AEO built by our engineering and client team in Australia. Free homepage design first and full code ownership.",
        url: "https://buildfirstsite.com/about/",
    },
}

const FEATURED_SLUGS = [
    "hs-race-gear",
    "mobile-armour",
    "autozenlyai",
    "school-scout",
]

const SEO_AEO_POINTS = [
    {
        tag: "Google SEO",
        title: "Technical & Local SEO",
        body: "Clean URLs, semantic HTML, sitemaps, and Google Business Profile setup built in from day one.",
    },
    {
        tag: "AI Search (AEO)",
        title: "Found on ChatGPT, Claude & Gemini",
        body: "Structured answers, JSON-LD schema, and llms.txt so AI search engines cite your business.",
    },
    {
        tag: "Speed & Mobile",
        title: "Built for Australian 4G",
        body: "Custom Next.js & React targeting Lighthouse 90+—no slow themes or page-builder bloat.",
    },
    {
        tag: "Engagement",
        title: "Turn Visits Into Enquiries",
        body: "Clear offers, fast quote forms, GA4 & Search Console tracking, plus optional lead follow-up.",
    },
]

const ABOUT_SCHEMA = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "AboutPage",
            "@id": "https://buildfirstsite.com/about/#webpage",
            "url": "https://buildfirstsite.com/about/",
            "name": "About Build First Site — Web Development, SEO & AEO Team in Australia",
            "description":
                "How our engineering and client team takes Australian businesses from scratch to customer engagement with custom websites, technical SEO, and AEO for ChatGPT, Claude, and Gemini.",
            "isPartOf": { "@id": "https://buildfirstsite.com/#website" },
            "about": { "@id": "https://buildfirstsite.com/#organization" },
            "inLanguage": "en-AU",
        },
        {
            "@type": "BreadcrumbList",
            "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://buildfirstsite.com/" },
                { "@type": "ListItem", "position": 2, "name": "About", "item": "https://buildfirstsite.com/about/" },
            ],
        },
        {
            "@type": "FAQPage",
            "mainEntity": [...HOME_FAQS, ...ABOUT_FAQS].map((item) => ({
                "@type": "Question",
                "name": item.q,
                "acceptedAnswer": { "@type": "Answer", "text": item.a },
            })),
        },
    ],
}

export default function AboutPage() {
    const posts = [...BLOG_POSTS]
        .sort((a, b) => new Date(b.updated || b.date) - new Date(a.updated || a.date))
        .slice(0, 3)
    const featuredWork = FEATURED_SLUGS.map((slug) =>
        CASE_STUDIES.find((cs) => cs.slug === slug)
    ).filter(Boolean)

    return (
        <Layout>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(ABOUT_SCHEMA) }}
            />

            <style dangerouslySetInnerHTML={{ __html: `
.ab-aeo-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-top:44px}
.ab-aeo-box{background:#F8FAFB;border:1px solid #E4E7EC;border-radius:16px;padding:22px;height:100%}
.ab-aeo-tag{display:inline-block;background:#E6F3F5;color:#004349;font-size:12px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;padding:4px 10px;border-radius:99px;margin-bottom:12px}
.ab-aeo-box h3{font-size:17px;line-height:1.3;color:#101828;margin:0 0 8px}
.ab-aeo-box p{font-size:14px;color:#475467;line-height:1.6;margin:0}
.ab-card{background:#fff;border:1px solid #E4E7EC;border-radius:18px;padding:20px;height:100%;display:flex;flex-direction:column}
.ab-why-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
@media(max-width:991px){.ab-aeo-grid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:560px){.ab-aeo-grid{grid-template-columns:1fr}}
` }} />

            {/* ── 1. HERO (Original visual layout & images kept intact) ── */}
            <section className="section-box">
                <div className="banner-hero bg-about-2">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-6 box-banner-left">
                                <span className="tag-1 bg-6 color-green-900">About Us</span>
                                <h1 className="text-display-3 mt-30">
                                    Building Digital Products<br />
                                    That Help Businesses Grow
                                </h1>
                                <p className="text-body-lead-large color-gray-500 mt-40 pr-40">
                                    Custom websites, web apps, and AI tools for Australian businesses—built to rank,
                                    convert leads, and stay 100% yours.
                                </p>
                                <div className="mt-40">
                                    <Link href="/work/" className="btn btn-black shape-square icon-arrow-right-white">
                                        See our work
                                    </Link>
                                    <Link href="/free-homepage-design/" className="btn btn-link color-gray-900 icon-arrow-right text-heading-6">
                                        Free homepage design
                                    </Link>
                                </div>
                            </div>

                            <div className="col-lg-6 d-none d-lg-block">
                                <div className="banner-imgs">
                                    <div className="block-1 shape-2">
                                        <Image
                                            width={0} height={0} sizes="100vw"
                                            style={{ width: "auto", height: "auto" }}
                                            src="/assets/imgs/page/about/2/banner.png"
                                            alt="Build First Site — software development studio"
                                        />
                                    </div>
                                    <div className="float-end col-lg-6 mt-90">
                                        <div className="list-icons mt-50">
                                            <div className="item-icon none-bd">
                                                <span className="icon-left">
                                                    <Image width={0} height={0} sizes="100vw" style={{ width: "auto", height: "auto" }}
                                                        src="/assets/imgs/page/about/2/icon-project-done.svg" alt="Clear estimates" />
                                                </span>
                                                <h4 className="text-heading-4"><span className="text-heading-3 color-green-900">AUD</span></h4>
                                                <p className="text-body-text color-gray-500">Written estimate upfront</p>
                                            </div>
                                            <div className="item-icon none-bd">
                                                <span className="icon-left">
                                                    <Image width={0} height={0} sizes="100vw" style={{ width: "auto", height: "auto" }}
                                                        src="/assets/imgs/page/about/2/icon-officer.svg" alt="Code ownership" />
                                                </span>
                                                <h4 className="text-heading-4"><span className="text-heading-3 color-green-900">100%</span></h4>
                                                <p className="text-body-text color-gray-500">You own the code</p>
                                            </div>
                                            <div className="item-icon none-bd">
                                                <span className="icon-left">
                                                    <Image width={0} height={0} sizes="100vw" style={{ width: "auto", height: "auto" }}
                                                        src="/assets/imgs/page/about/2/icon-constant.svg" alt="Direct access" />
                                                </span>
                                                <h4 className="text-heading-4"><span className="text-heading-3 color-green-900">1:1</span></h4>
                                                <p className="text-body-text color-gray-500">Direct access to the builders</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── 2. WHO WE ARE (Original layout + 5 steps + SEO/AEO pillars) ── */}
            <section className="section-box mt-70">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-1 col-sm-1 col-12" />
                        <div className="col-lg-10 col-sm-10 col-12 text-center">
                            <div className="text-center mb-20"><span className="tag-1">Who We Are</span></div>
                            <h2 className="text-display-3 color-gray-900 mb-30">
                                Fast. Modern. Built to Scale.
                            </h2>
                            <p className="text-body-lead-large color-gray-600 mb-60">
                                One team from first sketch to steady enquiries—Australian client contact, direct
                                access to the engineers, zero agency fluff.
                            </p>
                        </div>
                        <div className="col-lg-1 col-sm-1 col-12" />
                    </div>
                </div>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-1 col-sm-12 col-12" />
                        <div className="col-lg-10 col-sm-12 col-12">
                            <ul className="list-steps">
                                <li className="icon-asset1">
                                    <div className="text-center block-step">
                                        <div className="mb-30">
                                            <Image width={0} height={0} sizes="100vw" style={{ width: "auto", height: "auto" }}
                                                src="/assets/imgs/page/about/2/icon-start-plan.svg" alt="Free call and design" />
                                        </div>
                                        <h3 className="text-heading-5 mb-10">Free Call &amp; Concept</h3>
                                        <p className="text-body-text color-gray-500">Goals, SEO intent + free homepage design</p>
                                    </div>
                                </li>
                                <li className="icon-asset2">
                                    <div className="text-center block-step">
                                        <div className="mb-30">
                                            <Image width={0} height={0} sizes="100vw" style={{ width: "auto", height: "auto" }}
                                                src="/assets/imgs/page/about/2/icon-connect.svg" alt="Written estimate" />
                                        </div>
                                        <h3 className="text-heading-5 mb-10">Written Estimate</h3>
                                        <p className="text-body-text color-gray-500">Clear scope + phase-by-phase AUD quote</p>
                                    </div>
                                </li>
                                <li className="icon-asset3">
                                    <div className="text-center block-step bg-5">
                                        <div className="mb-30">
                                            <Image width={0} height={0} sizes="100vw" style={{ width: "auto", height: "auto" }}
                                                src="/assets/imgs/page/about/2/icon-match.svg" alt="Build with SEO and AEO" />
                                        </div>
                                        <h3 className="text-heading-5 mb-10">Build + SEO/AEO</h3>
                                        <p className="text-body-text color-gray-500">Live staging link, schema &amp; fast code</p>
                                    </div>
                                </li>
                                <li className="icon-asset4">
                                    <div className="text-center block-step bg-5">
                                        <div className="mb-30">
                                            <Image width={0} height={0} sizes="100vw" style={{ width: "auto", height: "auto" }}
                                                src="/assets/imgs/page/about/2/icon-complete.svg" alt="Review and refine" />
                                        </div>
                                        <h3 className="text-heading-5 mb-10">Review &amp; Test</h3>
                                        <p className="text-body-text color-gray-500">Mobile speed, forms &amp; feedback rounds</p>
                                    </div>
                                </li>
                                <li>
                                    <div className="text-center block-step bg-9">
                                        <div className="mb-30">
                                            <Image width={0} height={0} sizes="100vw" style={{ width: "auto", height: "auto" }}
                                                src="/assets/imgs/page/about/2/icon-review.svg" alt="Launch and grow" />
                                        </div>
                                        <h3 className="text-heading-5 mb-10">Launch &amp; Grow</h3>
                                        <p className="text-body-text color-gray-500">Full handover + Search Console &amp; care</p>
                                    </div>
                                </li>
                            </ul>

                            {/* SEO, AEO & Customer Engagement pillars */}
                            <div className="ab-aeo-grid">
                                {SEO_AEO_POINTS.map((item) => (
                                    <div className="ab-aeo-box" key={item.title}>
                                        <span className="ab-aeo-tag">{item.tag}</span>
                                        <h3>{item.title}</h3>
                                        <p>{item.body}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="col-lg-1 col-sm-12 col-12" />
                    </div>
                </div>
            </section>

            {/* ── 3. WHY CHOOSE US (Original gallery images kept + richer copy) ── */}
            <section className="section-box mt-100 bg-green-900 pt-90 pb-90">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6 col-sm-12 col-12 block-gallery-1">
                            <div className="row">
                                <div className="col-lg-6">
                                    <Image width={0} height={0} sizes="100vw" style={{ width: "auto", height: "auto" }}
                                        className="img-responsive mb-10"
                                        src="/assets/imgs/page/about/2/img-2.png" alt="Development process" />
                                    <Image width={0} height={0} sizes="100vw" style={{ width: "auto", height: "auto" }}
                                        className="img-responsive"
                                        src="/assets/imgs/page/about/2/img-3.png" alt="Code on screen" />
                                </div>
                                <div className="col-lg-6">
                                    <Image width={0} height={0} sizes="100vw" style={{ width: "auto", height: "auto" }}
                                        className="img-responsive"
                                        src="/assets/imgs/page/about/2/img-1.png" alt="Design process" />
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-sm-12 col-12 block-pl">
                            <h2 className="text-heading-1 color-white mt-20" style={{ marginBottom: 22 }}>
                                Why Choose Build First Site
                            </h2>
                            <p style={{ fontSize: 17, lineHeight: 1.75, color: "#E6F3F5", marginBottom: 18 }}>
                                We design and build custom websites for Australian businesses that want real
                                enquiries—not another slow template. Before you pay a deposit, you see a free
                                homepage design built around your business, followed by a clear written estimate.
                            </p>
                            <p style={{ fontSize: 17, lineHeight: 1.75, color: "#E6F3F5", marginBottom: 18 }}>
                                Every site is engineered from day one for mobile speed, local Google search, and
                                AI answer engines like ChatGPT, Claude, and Gemini—so customers actually find you
                                when they are ready to hire.
                            </p>
                            <p style={{ fontSize: 17, lineHeight: 1.75, color: "#E6F3F5", marginBottom: 0 }}>
                                You work with an Australian contact for calls and directly with the engineers
                                writing your code. On launch day, the code, domain, and hosting are 100% yours—no
                                platform lock-in and no agency overhead.
                            </p>
                            <div className="ab-why-actions">
                                <Link href="/work/" className="btn btn-black text-body-text">
                                    See our portfolio
                                </Link>
                                <Link href="/hire-website-builder/" className="btn btn-default text-body-text">
                                    How hiring us works
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── 4. FLAGSHIP PROJECTS WE HAVE SHIPPED ── */}
            <section className="section-box mt-100" id="projects">
                <div className="container">
                    <div className="row align-items-end mb-50">
                        <div className="col-lg-8">
                            <span className="tag-1 bg-6 color-green-900">Selected Work</span>
                            <h2 className="text-heading-1 color-gray-900 mt-20 mb-10">
                                Projects our team has built &amp; shipped
                            </h2>
                            <p className="text-body-lead-large color-gray-600 mb-0">
                                Real websites, e-commerce stores, and AI products live on their own domains—open
                                them on your phone and inspect the speed and craft yourself.
                            </p>
                        </div>
                        <div className="col-lg-4 text-lg-end mt-20 mt-lg-0">
                            <Link href="/work/" className="btn btn-black icon-arrow-right-white">
                                View full portfolio
                            </Link>
                        </div>
                    </div>
                    <div className="row">
                        {featuredWork.map((p) => (
                            <div className="col-lg-6 col-md-6 mb-30" key={p.slug}>
                                <div className="hover-up h-100" style={{ background: "#F1F4FB", borderRadius: 22, padding: 20 }}>
                                    <a href={p.liveUrl} target="_blank" rel="noopener noreferrer"
                                        style={{ display: "block", borderRadius: 14, overflow: "hidden" }}>
                                        <ProjectThumb
                                            slug={p.slug}
                                            remote={p.image}
                                            name={p.name}
                                            alt={`${p.name} — live project built by Build First Site`}
                                        />
                                    </a>
                                    <div className="d-flex justify-content-between align-items-center mt-20" style={{ gap: 12 }}>
                                        <div style={{ minWidth: 0, flex: 1 }}>
                                            <h3 className="text-heading-5 color-gray-900 mb-0">{p.name}</h3>
                                            <p className="text-body-small color-gray-500 mt-5 mb-0">{p.industry}</p>
                                        </div>
                                        <a href={p.liveUrl} target="_blank" rel="noopener noreferrer"
                                            style={{
                                                background: "#101828", color: "#fff", borderRadius: 999,
                                                padding: "10px 16px", fontSize: 12, fontWeight: 700,
                                                display: "inline-flex", alignItems: "center", gap: 7,
                                                textDecoration: "none", whiteSpace: "nowrap",
                                            }}>
                                            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#22C55E" }} />
                                            LIVE
                                        </a>
                                    </div>
                                    {p.outcome && (
                                        <p className="text-body-small color-gray-600 mt-15 mb-15">{p.outcome}</p>
                                    )}
                                    <Link href={`/work/${p.slug}/`} style={{ color: "#005F68", fontWeight: 700, textDecoration: "none", fontSize: 14 }}>
                                        Read the case study →
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 5. LATEST FROM THE BLOG (REAL HERO IMAGES) ── */}
            <section className="section-box mt-100">
                <div className="container">
                    <div className="row align-items-end mb-50">
                        <div className="col-lg-8">
                            <span className="tag-1 bg-6 color-green-900">Insights</span>
                            <h2 className="text-heading-1 mt-20 mb-10">Latest from the blog</h2>
                            <p className="text-body-lead-large color-gray-600 mb-0">
                                Practical guides on website costs, SEO, and hiring a developer in Australia
                            </p>
                        </div>
                        <div className="col-lg-4 text-lg-end mt-20 mt-lg-0">
                            <Link href="/blog/" className="btn btn-black icon-arrow-right-white">View all posts</Link>
                        </div>
                    </div>
                    <div className="row">
                        {posts.map((post) => (
                            <div className="col-lg-4 col-md-6 mb-30" key={post.slug}>
                                <div className="ab-card">
                                    <Link href={post.href} style={{ display: "block", borderRadius: 12, overflow: "hidden", marginBottom: 16 }}>
                                        <Image
                                            width={640}
                                            height={360}
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                            style={{ width: "100%", height: 190, objectFit: "cover" }}
                                            src={post.thumb || post.image}
                                            alt={post.title}
                                        />
                                    </Link>
                                    <div className="d-flex justify-content-between align-items-center mb-10" style={{ gap: 8 }}>
                                        <span className="tag-dot mb-0">{post.category}</span>
                                        <span className="text-body-small color-gray-500">
                                            {post.updated ? `Updated ${new Date(post.updated + "T00:00:00Z").toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}` : new Date(post.date + "T00:00:00Z").toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}
                                        </span>
                                    </div>
                                    <h3 style={{ fontSize: 18, lineHeight: 1.35, marginBottom: 10 }}>
                                        <Link href={post.href} className="color-gray-900" style={{ textDecoration: "none" }}>
                                            {post.title}
                                        </Link>
                                    </h3>
                                    <Link href={post.href} style={{ marginTop: "auto", color: "#005F68", fontWeight: 700, fontSize: 14, textDecoration: "none" }}>
                                        Read article →
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 6. FAQ ── */}
            <section className="section-box mt-100">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8 mx-auto text-center">
                            <span className="tag-1 bg-6 color-green-900">FAQ</span>
                            <h2 className="text-heading-1 color-gray-900 mt-20">Frequently asked questions</h2>
                            <p className="text-body-lead-large color-gray-600 mt-15">
                                Common questions about working with Build First Site
                            </p>
                        </div>
                    </div>
                    <div className="row mt-50">
                        <div className="col-lg-10 mx-auto">
                            <Accordion />
                            <div className="mt-40">
                                {ABOUT_FAQS.map((f) => (
                                    <div key={f.q} className="pt-25 pb-25" style={{ borderBottom: "1px solid #E4E7EC" }}>
                                        <h3 className="text-heading-6 color-gray-900 mb-10">{f.q}</h3>
                                        <p className="text-body-text color-gray-600 mb-0">{f.a}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-50 text-center">
                                <Link href="/hire-website-builder/" className="btn btn-black icon-arrow-right-white mr-15 mb-10">
                                    Hire a website developer
                                </Link>
                                <a data-loc="about-page" href={SITE.calendly} target="_blank" rel="noopener noreferrer"
                                    className="btn btn-default icon-arrow-right mb-10">
                                    Book a free call
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── 7. CONTACT FORM ── */}
            <section className="section-box box-gray-100 mt-100 mb-20">
                <div className="container">
                    <div className="icon-wave">
                        <div className="row">
                            <div className="col-lg-12 mb-50">
                                <span className="text-body-capitalized text-uppercase">Start a conversation</span>
                                <h2 className="text-heading-3 color-gray-900 mt-10">Have a project in mind?</h2>
                                <p className="text-body-text color-gray-600 mt-15">
                                    Tell us what you need built—our team will reply within one business day and can
                                    prepare a free homepage design before you commit.
                                </p>
                            </div>
                            <div className="col-lg-4 mb-40">
                                <h4 className="text-heading-6 color-gray-900 icon-home mb-10 mt-10">Build First Site</h4>
                                <p className="text-body-text color-gray-600">Melbourne, Australia · Worldwide remote</p>
                                <p className="text-body-text color-gray-600">{SITE.phone}</p>
                                <p className="text-body-text color-gray-600">{SITE.email}</p>
                            </div>
                            <AboutContactForm />
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    )
}
