/* eslint-disable react/no-unescaped-entities */
/* eslint-disable @next/next/no-img-element */
import Layout from "@/components/layout/Layout"
import Breadcrumbs from "@/components/elements/Breadcrumbs"
import BlogContent from "@/components/blog/BlogContent"
import BlogContentV2, { tocFrom, pick } from "@/components/blog/BlogContentV2"
import { ReadingProgress, Toc } from "@/components/blog/BlogInteractive"
import "@/components/blog/blog-post.css"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { BLOG_POSTS, getBlogPost } from "@/content/blog"
import { BLOG_CONTENT } from "@/content/blog-content"
import { SITE } from "@/content/site"
import { fmtDate } from "@/lib/format"

export const dynamicParams = false

export function generateStaticParams() {
    return BLOG_POSTS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }) {
    const { slug } = await params
    const post = getBlogPost(slug)
    if (!post) return {}
    return {
        // ABSOLUTE — the root layout already applies `%s | Build First Site`.
        // Appending it here rendered the brand twice and truncated the headline
        // in SERPs on all 15 posts.
        title: { absolute: post.metaTitle || post.title },
        description: post.metaDescription || post.excerpt,
        // `canonicalTo` lets a post defer to a stronger page in its cluster.
        // Used where Google has already chosen a different canonical itself —
        // declaring it explicitly just confirms the decision instead of
        // leaving the post competing with its own hub.
        alternates: { canonical: post.canonicalTo || `/blog/${post.slug}/` },
        openGraph: {
            title: post.title,
            description: post.metaDescription || post.excerpt,
            url: `https://buildfirstsite.com/blog/${post.slug}/`,
            type: "article",
            images: post.image
                ? [{ url: `https://buildfirstsite.com${post.image}`, width: 1200, height: 675 }]
                : [],
        },
    }
}


export default async function BlogPost({ params }) {
    const { slug } = await params
    const post = getBlogPost(slug)
    if (!post) notFound()

    const article = BLOG_CONTENT[slug] || { lead: post.excerpt, content: [] }

    /* Related posts = same category first, then anything else, up to 3 */
    const related = BLOG_POSTS
        .filter((p) => p.slug !== slug)
        .sort((a, b) => (a.category === post.category ? -1 : 1))
        .slice(0, 3)

    /* ── Structured data: Article + BreadcrumbList ── */
    const url = `https://buildfirstsite.com/blog/${slug}/`
    const jsonLd = [
        {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.excerpt,
            datePublished: post.date,
            dateModified: post.updated || post.date,
            mainEntityOfPage: { "@type": "WebPage", "@id": url },
            author: {
                "@type": "Person",
                name: "Aman Singh",
                jobTitle: "Software Engineer",
                description:
                    "Seven years building web, mobile and AI software, including enterprise fintech at L&T Finance. Writes and builds everything at Build First Site.",
                url: "https://buildfirstsite.com/about/",
                sameAs: [SITE.social.linkedin, SITE.social.github].filter(Boolean),
                worksFor: { "@type": "Organization", name: "Build First Site", url: "https://buildfirstsite.com/" },
            },
            publisher: {
                "@type": "Organization",
                name: "Build First Site",
                url: "https://buildfirstsite.com/",
                logo: { "@type": "ImageObject", url: "https://buildfirstsite.com/assets/imgs/New_logo/logo.png" },
            },
            inLanguage: "en-AU",
        },
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://buildfirstsite.com/" },
                { "@type": "ListItem", position: 2, name: "Blog", item: "https://buildfirstsite.com/blog/" },
                { "@type": "ListItem", position: 3, name: post.title, item: url },
            ],
        },
    ]

    /* FAQPage — built from any {type:"faq"} blocks in the article body.
       Only emitted when real Q&As exist; an empty FAQPage is a schema error. */
    const faqs = (article.content || []).filter((b) => b.type === "faq")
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

    /* ── New format (Nov 2026): posts opt in with `format: "v2"` in blog-content.js ── */
    if (article.format === "v2") {
        const toc = tocFrom(article.content)
        return (
            <Layout>
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
                <ReadingProgress />
                <div className="bp">
                    <header className="bp-hero">
                        <div className="container">
                            <div className="bp-hero-grid">
                                <div>
                                    <Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: post.title }]} />
                                    <span className="bp-chip">{article.chip || post.category}</span>
                                    <h1>{post.title}</h1>
                                    <p className="bp-lead">{article.lead || post.excerpt}</p>
                                    <div className="bp-byline">
                                        <span className="bp-avatar" aria-hidden="true">AS</span>
                                        <span>By <Link href="/about/">Aman Singh</Link>, engineer at Build First Site</span>
                                        <span>·</span>
                                        {post.updated
                                            ? <span>Updated <time dateTime={post.updated}>{fmtDate(post.updated)}</time></span>
                                            : <time dateTime={post.date}>{fmtDate(post.date)}</time>}
                                        {post.readingTime && <><span>·</span><span>{post.readingTime}</span></>}
                                    </div>
                                </div>
                                <div className="bp-heroimg">
                                    <Image src={pick(article.heroImage, post.image)} alt={article.heroAlt || post.title}
                                        width={1200} height={675} sizes="(max-width: 991px) 100vw, 520px" priority />
                                </div>
                            </div>
                            {article.answer && (
                                <div className="bp-answer">
                                    <div className="bp-ic" aria-hidden="true">💡</div>
                                    <div><h2>Short answer</h2><p>{article.answer}</p></div>
                                </div>
                            )}
                        </div>
                    </header>

                    <div className="container">
                        <div className="bp-layout">
                            <Toc items={toc} />
                            <article className="bp-article">
                                {article.takeaways?.length > 0 && (
                                    <div className="bp-takeaways">
                                        <h2>⚡ Key takeaways</h2>
                                        <ul>
                                            {article.takeaways.map((t, i) => (
                                                <li key={i}><span className="bp-tick" aria-hidden="true">✓</span><span dangerouslySetInnerHTML={{ __html: t }} /></li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                                <BlogContentV2 blocks={article.content} />

                                <div className="bp-author">
                                    <span className="bp-avatar" aria-hidden="true">AS</span>
                                    <div>
                                        <h3>Written by Aman Singh</h3>
                                        <p>Software engineer at Build First Site. Builds fast, accessible websites for Australian small businesses. <Link href="/about/">More about Aman →</Link></p>
                                    </div>
                                </div>

                                <div className="bp-end">
                                    <h3>{article.endTitle || "Want to see this applied to your business?"}</h3>
                                    <p style={{ margin: 0 }}>{article.endText || "We’ll design your homepage free, with your real business name and services, so you can judge the work before deciding anything."}</p>
                                    <div className="row-btns">
                                        <Link href="/free-homepage-design/" data-event="free_design_cta" data-package="blog-post" className="bp-btn bp-btn-k">Get a free homepage design</Link>
                                        <a data-loc="blog-post" href={SITE.calendly} target="_blank" rel="noopener noreferrer" className="bp-btn bp-btn-o">Book a free call</a>
                                    </div>
                                </div>
                            </article>
                        </div>

                        {related.length > 0 && (
                            <section aria-label="Related reading" style={{ marginBottom: 80 }}>
                                <h2 style={{ fontSize: 28, marginBottom: 20 }}>Keep reading</h2>
                                <div className="bp-rel">
                                    {related.map((r) => (
                                        <Link key={r.slug} href={r.href}><span>{r.category}</span><h3>{r.title}</h3></Link>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>
                </div>
            </Layout>
        )
    }

    return (
        <Layout>
            <div>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />

                {/* ── HERO with title + tag ── */}
                <section className="section-box">
                    <div className="banner-hero banner-head-image"
                        style={{ background: "linear-gradient(135deg, #101828 0%, #1D2939 100%)", padding: "120px 0 90px" }}>
                        <div className="container">
                            <div className="text-center">
                                <span className="tag-1 bg-6 color-green-900">{post.category.toUpperCase()}</span>
                                <h1 className="text-heading-1 color-white mt-30" style={{ maxWidth: 900, margin: '30px auto 0' }}>
                                    {post.title}
                                </h1>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── LEAD + META (author, date, share) ── */}
                <section className="section-box mt-50 mb-50">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-1 col-md-12" />
                            <div className="col-lg-1 col-md-2 col-sm-2 col-3 text-center">
                                <div className="social-sticky">
                                    <h3 className="text-heading-6 color-gray-400 mb-20 mt-5">Share</h3>
                                    <a href={`https://twitter.com/intent/tweet?url=https://buildfirstsite.com/blog/${post.slug}/&text=${encodeURIComponent(post.title)}`}
                                        target="_blank" rel="noopener noreferrer" className="share-social share-tw" />
                                    <br />
                                    <a href={`https://www.facebook.com/sharer/sharer.php?u=https://buildfirstsite.com/blog/${post.slug}/`}
                                        target="_blank" rel="noopener noreferrer" className="share-social share-fb" />
                                    <br />
                                    <a href={`https://www.linkedin.com/sharing/share-offsite/?url=https://buildfirstsite.com/blog/${post.slug}/`}
                                        target="_blank" rel="noopener noreferrer" className="share-social share-pi" />
                                </div>
                            </div>
                            <div className="col-lg-8 col-md-8 col-sm-10 col-9">
                                {/* Matches the BreadcrumbList JSON-LD above. */}
                                <Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: post.title }]} />
                                <div className="text-summary">
                                    {article.lead || post.excerpt}
                                </div>
                                {article.answer && (
                                <div className="mt-25 mb-0" style={{ background: "#E6F3F5", borderLeft: "4px solid #006D77", borderRadius: 12, padding: "20px 24px" }}>
                                    <h2 className="text-body-lead color-gray-900 mb-5" style={{ fontSize: 15, textTransform: "uppercase", letterSpacing: ".06em" }}>Short answer</h2>
                                    <p className="text-body-text color-gray-900 mb-0">{article.answer}</p>
                                </div>
                            )}
                            </div>
                        </div>

                        {/* BYLINE — one quiet line, no avatar.
                            The previous block showed user-1.png, a stock photo of a
                            stranger from the Agon template, captioned "Aman Singh".
                            A fake face on a real name is the §1 misleading-conduct
                            problem. Google's helpful-content guide still asks for
                            bylines ("Do pages carry a byline, where one might be
                            expected?"), so the name stays and links to /about/.
                            "Updated" only appears when post.updated is set — never
                            bump it without a substantive edit (Google flags
                            date-changing for fake freshness). */}
                        <div className="row">
                            <div className="col-lg-2" />
                            <div className="col-lg-8">
                                <p className="text-body-small color-gray-500 mb-0" style={{ fontSize: 14 }}>
                                    By <Link href="/about/" className="color-gray-900">Aman Singh</Link>
                                    {" · "}
                                    {post.updated
                                        ? <>Updated <time dateTime={post.updated}>{fmtDate(post.updated)}</time></>
                                        : <time dateTime={post.date}>{fmtDate(post.date)}</time>}
                                    {post.readingTime ? <>{" · "}{post.readingTime}</> : null}
                                </p>
                            </div>
                        </div>

                        {/* ── ARTICLE BODY ── */}
                        <div className="row">
                            <div className="col-lg-2" />
                            <div className="col-lg-8">
                                <div className="single-detail mt-50">
                                    <Image
                                        width={0} height={0} sizes="100vw"
                                        style={{ width: "100%", height: "auto" }}
                                        className="img-responsive bdr-16 mb-30"
                                        src={pick(post.thumb, post.image) || "/assets/imgs/page/blog/website-cost-australia.webp"}
                                        alt={post.title}
                                        fetchpriority="high"
                                    />

                                    <BlogContent blocks={article.content} />

                                    <div className="border-bottom mt-50 mb-50" />

                                    {/* Tag chips */}
                                    <div>
                                        <Link href="/blog/" className="btn btn-tag mr-10">Blog</Link>
                                        <Link href="/blog/" className="btn btn-tag mr-10">{post.category}</Link>
                                        <Link href="/contact/" className="btn btn-tag mr-10">Get a quote</Link>
                                    </div>
                                </div>

                                {/* ── Soft end-of-post CTA (27 Sep 2026) ──
                                    One gentle next step instead of a sales box. Readers of a
                                    how-to or checklist are still researching; a free design
                                    is a low-commitment ask. Pricing Guide posts get a quote
                                    ask, because those readers came for a number. */}
                                {post.category === "Pricing Guide" ? (
                                    <div className="mt-60 p-40 bdrd-16" style={{ background: '#EEF6F2', border: '1px solid #DBECE5' }}>
                                        <h4 className="text-heading-4">Want a number for your own site?</h4>
                                        <p className="text-body-lead color-gray-700 mt-15">
                                            Tell us what the business does and what the site needs to achieve.
                                            We reply within one business day, talk it through, then send a written scope and estimate.
                                        </p>
                                        <div className="mt-25">
                                            <Link href="/contact/" className="btn btn-black icon-arrow-right-white mr-15">Get an estimate</Link>
                                            <Link href="/pricing/" className="btn btn-link icon-arrow-right color-gray-900">See all packages</Link>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="mt-60 p-40 bdrd-16" style={{ background: '#EEF6F2', border: '1px solid #DBECE5' }}>
                                        <h4 className="text-heading-4">Want to see this applied to your business?</h4>
                                        <p className="text-body-lead color-gray-700 mt-15">
                                            We’ll design your homepage free, with your real business name and services,
                                            so you can judge the work before deciding anything.
                                        </p>
                                        <div className="mt-25">
                                            <Link href="/free-homepage-design/" data-event="free_design_cta" data-package="blog-post" className="btn btn-black icon-arrow-right-white mr-15">Get a free homepage design</Link>
                                            <Link href="/how-much-does-a-website-cost-australia/" className="btn btn-link icon-arrow-right color-gray-900">See what a site like this would cost</Link>
                                        </div>
                                        <p className="text-body-small color-gray-500 mt-20 mb-0">
                                            Prefer to talk? <a data-loc="blog-post" href={SITE.calendly} target="_blank" rel="noopener noreferrer" className="color-green-900">Book a free call</a>.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── RELATED POSTS ── */}
                {related.length > 0 && (
                    <section className="section-box mt-100 mb-100">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-8">
                                    <h3 className="text-heading-2 mb-10">Related reading</h3>
                                    <p className="text-body-lead-large color-gray-600">
                                        More from the {post.category.toLowerCase()} section
                                    </p>
                                </div>
                                <div className="col-lg-4 text-lg-end text-start pt-30">
                                    <Link href="/blog/" className="btn btn-black icon-arrow-right-white">All posts</Link>
                                </div>
                            </div>
                            <div className="row mt-60">
                                {related.map((r, i) => (
                                    <div className="col-lg-4 col-sm-12 pr-30 mb-30" key={r.slug}>
                                        <div className="card-grid-style-4">
                                            <span className="tag-dot">{r.category}</span>
                                            <Link href={r.href} className="text-heading-4">{r.title}</Link>
                                            <div className={`grid-4-img color-bg-${(i * 2) + 2}`}>
                                                <Link href={r.href}>
                                                    <Image
                                                        width={0} height={0} sizes="100vw"
                                                        style={{ width: "100%", height: "auto" }}
                                                        src={pick(r.thumb, r.image) || "/assets/imgs/page/blog/website-cost-australia.webp"}
                                                        alt={r.title}
                                                    />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

            </div>
        </Layout>
    )
}
