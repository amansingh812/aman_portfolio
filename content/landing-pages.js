/**
 * Landing pages — the migration target for the legacy static HTML pages.
 *
 * ── WHY THIS FILE EXISTS ─────────────────────────────────────────────────
 * Pages under public/<slug>/index.html are standalone HTML. They cannot use
 * components/layout/Layout.js, so each one hardcodes its own mini header and
 * footer, loads Tailwind from a CDN, and carries a COPY of the price table.
 * That is why they drift out of theme and why prices go stale in 19 places.
 *
 * Pages defined here render through components/landing/LandingPage.js, which
 * wraps Layout — so they get the real Header with NAV dropdowns, the real
 * Footer, and the Agon design system automatically. Prices are IMPORTED from
 * content/pricing.js rather than copied, so one edit updates everything.
 *
 * ── MIGRATING A PAGE (do these in order) ─────────────────────────────────
 *   1. Add an entry here
 *   2. Create app/<slug>/page.js re-exporting the renderer
 *   3. DELETE public/<slug>/index.html
 *
 * Step 3 is not optional. next.config.mjs rewrites use `beforeFiles`, so the
 * static file takes priority over the Next route and your new page will never
 * be served while it exists.
 *
 * The URL must not change. Same slug in, same slug out — that is what keeps
 * the existing rankings.
 *
 * ── CONTENT MODEL ────────────────────────────────────────────────────────
 * `body` uses the same block types as content/blog-content.js, rendered by
 * components/blog/BlogContent.js:
 *   h2 · h3 · p (html) · ul/ol (items) · table (headers, rows) · faq (q, a)
 * faq blocks also generate FAQPage schema automatically.
 */

import { BUILD_TIERS, CARE_PLAN, RETAINER, TYPICAL_RANGE, PLATFORM_PRICES } from './pricing.js'

/** Our package prices, by id, so prose on price-intent pages can't drift from pricing.js. */
const TIER = Object.fromEntries(BUILD_TIERS.map((t) => [t.id, t]))

export const LANDING_PAGES = [
  {
    slug: 'ai-web-development',
    lastUpdated: "2026-12-26",
    answer: "AI web development means building AI into a website or app so it does a specific job, such as qualifying enquiries, answering common customer questions or automating a repeated task. It works best on narrow tasks grounded in your own content. If a simple form or rule would do the job, that is the cheaper and more reliable choice.",
    image: '/assets/imgs/page/landing/ai-web-development.webp',
    imageAlt: 'AI chatbot connected to a website automating customer enquiries',
    metaTitle: 'AI Web Development Australia',
    metaDescription: 'AI web development in Australia — chatbots, SaaS platforms and automation built on OpenAI, Claude and Gemini.',
    eyebrow: 'AI & Automation',
    h1: 'AI web development for Australian businesses',
    lead: 'Most "AI features" are a chatbot bolted onto a website that nobody uses. We build AI that does a specific job — qualifying enquiries, automating a workflow, answering questions your team answers fifty times a week.',
    priceTiers: [
      'application',
      'custom-software',
    ],
    schemaType: 'Service',
    breadcrumb: 'AI Web Development',
    related: [
      { href: '/services/ai-automation/', label: 'AI & Automation service' },
      { href: '/pricing/', label: 'All pricing' },
      { href: '/how-much-does-a-website-cost-australia/', label: 'What a website costs' },
    ],
    body: [
      { type: 'h2', text: 'What we actually build with AI' },
      { type: 'p', html: 'The business outcome first, the technology second. Every one of these exists to save hours or capture enquiries you are currently losing.' },
      {
        type: 'ul',
        items: [
          '<strong>Enquiry qualification.</strong> A chatbot that asks the questions you would ask, then hands you a qualified lead with the answers attached instead of a name and an email address.',
          '<strong>Internal knowledge assistants.</strong> Trained on your own documents so staff stop asking the same question, and new staff get productive faster.',
          '<strong>Document and data extraction.</strong> Invoices, forms, applications — pulled into structured data instead of retyped by a person.',
          '<strong>Content automation.</strong> Product descriptions, service pages and summaries generated from data you already hold.',
          '<strong>Workflow automation.</strong> The chain of copy-paste steps between your systems, replaced by something that runs itself.',
        ],
      },
      { type: 'h2', text: 'Where AI is the wrong answer' },
      {
        type: 'p',
        html: 'Worth saying plainly, because most agencies selling AI will not. AI is a poor fit when the task needs to be exactly right every time, when you have too little data for the model to be useful, or when a simple rule would do the job more cheaply and more predictably.',
      },
      {
        type: 'p',
        html: 'If a form with conditional logic solves your problem, we will build that instead and charge you less. A chatbot that hallucinates your refund policy costs more than it saves.',
      },
      { type: 'h2', text: 'How pricing works' },
      {
        type: 'p',
        html: 'Every project is different, so we do not quote off a price list. Tell us what you need, we talk it through on a short call, and you get a written estimate, broken into phases if that suits your budget. Typical starting points are on our <a href="/pricing/" class="color-green-900">pricing page</a>.',
      },
      {
        type: 'p',
        html: 'If you have already built a prototype in Lovable, Bolt or Replit, we can <a href="/lovable-prototype-to-production/" class="color-green-900">turn it into a production app</a>.',
      },
      {
        type: 'p',
        html: 'Ongoing AI model costs are separate and belong to you. We set it up in your own account so you control the spend and can see exactly what it costs.',
      },
      { type: 'h2', text: 'How we build it' },
      {
        type: 'ul',
        items: [
          'Model choice driven by the task, not by fashion — often a smaller cheaper model beats the flagship for a narrow job',
          'Your data stays in your infrastructure where the use case allows',
          'Guardrails and fallbacks, so a failed AI call degrades to something sensible rather than breaking the page',
          'Usage logging from day one so you can see what it costs and what people actually ask',
          'Built on Next.js, deployed to Vercel — you own the code and the accounts',
        ],
      },
      { type: 'h2', text: 'Further reading' },
      {
        type: 'p',
        html: 'If you are still weighing up the build itself: <a href="/nextjs-development/" class="color-green-900">how we build</a>, <a href="/ecommerce-development/" class="color-green-900">ecommerce builds</a>, <a href="/pricing/" class="color-green-900">pricing</a>.',
      },
      { type: 'h2', text: 'Common questions' },
      {
        type: 'faq',
        q: 'How much does AI web development cost in Australia?',
        a: 'It depends on what you need: the number of pages, features such as bookings, payments or logins, and any integrations. After a short call we send a written estimate, broken into phases if that suits your budget. Typical starting points are on our <a href="/pricing/" class="color-green-900">pricing page</a>.',
      },
      {
        type: 'faq',
        q: 'Which AI models do you use?',
        a: 'Whichever fits the job. OpenAI, Claude and Gemini all have strengths, and for narrow tasks a smaller cheaper model often outperforms a flagship on both cost and speed. We pick based on the task and your budget rather than defaulting to one vendor, and we build so the model can be swapped later.',
      },
      {
        type: 'faq',
        q: 'Will an AI chatbot make things up about my business?',
        a: 'It can, which is why how it is built matters. We ground responses in your actual content rather than letting the model answer freely, add guardrails around topics like pricing and policy, and log every conversation so you can see what it is saying. For high-risk answers we route to a human instead of guessing.',
      },
      {
        type: 'faq',
        q: 'Do I own the AI system you build?',
        a: 'Completely — source code, repository and hosting in your name, with the model API keys in your own account. You can change providers or developers without a rebuild.',
      },
    ],
  },
  {
    slug: 'ecommerce-development',
    lastUpdated: "2026-12-26",
    format: 'v2',
    heroImage: '/assets/imgs/page/services/x/store-hero.png',
    answer: "Build First Site builds custom online stores for small and growing businesses in Australia and worldwide: fast product pages, secure Stripe checkout and your own admin for products, stock and orders. You pay only standard payment processing fees, with no monthly platform fee on top, and you own the store and its customer data.",
    takeaways: ["A custom store means <b>no monthly platform fee</b> and no per-sale cut beyond payment processing.", "You own the <b>code, catalogue and customer data</b>, so you can move or grow without rebuilding.", "Shopify is still the right answer for some stores, and we say so when it is.", "See your store homepage designed free before you commit."],
    image: '/assets/imgs/page/landing/ecommerce-development.webp',
    imageAlt: "A small product studio with an online store on a laptop and orders packed in shipping boxes",
    metaTitle: "Ecommerce Website Development Australia | Online Stores",
    metaDescription: 'Custom ecommerce development in Australia — Stripe checkout, your own inventory, zero platform commission.',
    eyebrow: 'Ecommerce',
    h1: 'Ecommerce development for Australian businesses',
    lead: 'A Shopify store is rented. You pay a monthly subscription, a transaction fee on every sale, and you are one plugin update away from something breaking. We build the store into your own codebase — real inventory, real Stripe checkout, and nobody taking a cut of your sales.',
    priceTiers: [
      'ecommerce',
      'custom-software',
    ],
    schemaType: 'Service',
    breadcrumb: 'Ecommerce Development',
    related: [
      { href: '/nextjs-development/', label: 'Next.js development' },
      { href: '/pricing/', label: 'All pricing' },
      { href: '/how-much-does-a-website-cost-australia/', label: 'What a website costs' },
    ],
    body: [
      { type: 'h2', text: 'What a custom store gets you that Shopify does not', oneline: "lower running costs, full ownership and checkout designed around your products." },
      { type: 'image', src: '/assets/imgs/page/services/x/store-story.png', fallback: '/assets/imgs/page/landing/ecommerce-development.webp', alt: 'A laptop showing an online store product page beside packed orders and a card payment terminal', caption: 'Your store, your checkout, your customer data.' },
      {
        type: 'p',
        html: 'The business outcome first: more of every sale in your account, a store that looks like your brand instead of a theme, and no subscription that keeps running whether you sell anything or not.',
      },
      {
        type: 'ul',
        items: [
          '<strong>No platform commission.</strong> Shopify and similar platforms take a percentage of every transaction on top of your monthly plan. A custom build has no platform in the middle — Stripe\'s processing fee is the only cut, and that goes to Stripe, not us.',
          '<strong>Your inventory, your rules.</strong> Products, variants, stock levels and pricing live in a database you control, not inside a third party\'s data model that you lose access to the day you stop paying.',
          '<strong>Checkout that matches your brand.</strong> Stripe handles the payment securely, but the page around it is built to your design — not a templated checkout flow that looks like every other store on the platform.',
          '<strong>An admin dashboard built for how you actually work.</strong> Add products, see orders, update stock — screens built around your catalogue, not a generic admin meant to fit every merchant on the platform.',
          '<strong>Order automation.</strong> Confirmation emails, stock updates and order handoffs wired together so nothing needs to be typed twice.',
        ],
      },
      { type: 'h2', text: 'Where Shopify is the right answer', oneline: "very large catalogues and apps you rely on can make Shopify the better choice." },
      {
        type: 'p',
        html: 'Said plainly, because most developers pitching a custom build will not. If you are validating a product idea with a handful of SKUs and no development budget, a $30-a-month Shopify plan gets you selling this week — a custom build cannot compete with that speed at the very beginning.',
      },
      {
        type: 'p',
        html: 'Custom development earns its cost once you have real product volume, a workflow the templates cannot express (we compare the platforms in <a href="/wix-vs-custom-website/" class="color-green-900">Wix vs a custom website</a> and <a href="/squarespace-vs-custom-website/" class="color-green-900">Squarespace vs custom</a>), or the transaction fees are large enough that removing them pays for the build within a year or two. If you are not there yet, we will tell you honestly and point you at the cheaper option.',
      },
      { type: 'h2', text: 'How pricing works', oneline: "a written estimate after a short call, with typical starting points on the pricing page." },
      {
        type: 'p',
        html: 'Every project is different, so we do not quote off a price list. Tell us what you need, we talk it through on a short call, and you get a written estimate, broken into phases if that suits your budget. Typical starting points are on our <a href="/pricing/" class="color-green-900">pricing page</a>.',
      },
      { type: 'p', html: 'After launch you pay Stripe’s processing fees and hosting directly. No platform subscription, because there is no platform.' },
      { type: 'h2', text: 'How we build it', oneline: "design first, then build, test and launch on a live link you can review." },
      {
        type: 'ul',
        items: [
          'Next.js 15 storefront with server-rendered product pages — fast, and indexed by Google without waiting on client-side JavaScript',
          'Stripe for payment processing — PCI compliance and card handling stay with Stripe, not with code we write',
          'A database built around your actual product structure, not a generic schema stretched to fit',
          'Admin screens for the day-to-day tasks your team actually does — adding stock, checking orders, issuing refunds',
          'Deployed to Vercel, repository in your name — you can hand it to another developer at any point',
        ],
      },
      { type: 'h2', text: 'Ecommerce builds we have shipped', oneline: "live stores you can open and test on your phone." },
      {
        type: 'p',
        html: '<a href="https://www.hsracegear.com" target="_blank" rel="noopener noreferrer" class="color-green-900">HS Race Gear</a> — a full custom store for an Australian racing gear brand, with a 3D product viewer, custom measurement forms, Stripe checkout and an admin dashboard built from scratch. <a href="https://mobilearmour.com.au" target="_blank" rel="noopener noreferrer" class="color-green-900">Mobile Armour</a> — an AI-enhanced accessories store with OpenAI-driven product recommendations and Stripe payments.',
      },
      { type: 'h2', text: 'Further reading' },
      {
        type: 'p',
        html: 'Related reading before you commit: <a href="/how-much-does-a-website-cost-australia/" class="color-green-900">what a website costs in Australia</a>, <a href="/pricing/" class="color-green-900">pricing</a>.',
      },
      { type: 'h2', text: 'Common questions' },
      {
        type: 'faq',
        q: 'How much does custom ecommerce development cost in Australia?',
        a: 'It depends on what you need: the number of pages, features such as bookings, payments or logins, and any integrations. After a short call we send a written estimate, broken into phases if that suits your budget. Typical starting points are on our <a href="/pricing/" class="color-green-900">pricing page</a>.',
      },
      {
        type: 'faq',
        q: 'Do I pay a transaction fee on every sale?',
        a: 'No platform fee. Stripe\'s own processing fee still applies to every card transaction — roughly 1.7–2.9% plus a fixed amount, depending on card type — but that goes to Stripe for handling the payment, not to us or to a platform sitting in between.',
      },
      {
        type: 'faq',
        q: 'Is a custom store better than Shopify?',
        a: 'It depends on where the business is. Shopify is faster and cheaper to start with a small catalogue and no development budget. A custom build earns its cost once you have real product volume, want a checkout and admin that fit your actual workflow, or the transaction fees you are paying would cover a build within a year or two.',
      },
      {
        type: 'faq',
        q: 'Can you migrate my existing Shopify or WooCommerce store?',
        a: 'Yes. Product data, images and order history can be exported and imported into the new store. We scope the migration alongside the build so nothing gets lost and the store can go live with your existing catalogue in place.',
      },
      {
        type: 'faq',
        q: 'Do I own the store you build?',
        a: 'Completely — source code, repository, database and hosting in your name. There is no platform subscription to cancel because there is no platform; you can move the code to any developer or hosting provider at any time.',
      },
    ],
  },
  {
    slug: 'nextjs-development',
    lastUpdated: "2026-12-26",
    answer: "Next.js is a React framework for building fast websites and web apps. For a business it means pages that load quickly, content Google can read straight away and no plugins to keep updating. It suits sites that need speed, custom features or room to grow. If several people publish content every day, WordPress can be more practical.",
    image: '/assets/imgs/page/landing/nextjs-development.webp',
    imageAlt: 'Modular Next.js page architecture delivering fast load performance',
    metaTitle: 'Next.js Development Australia',
    metaDescription: 'Next.js development for Australian businesses — faster sites, better rankings, no plugin tax.',
    eyebrow: 'Web Development',
    h1: 'Next.js development for Australian businesses',
    lead: 'The business case for Next.js is not the framework — it is what the framework does for you. Pages that load faster, rank better on Google, and never send you a plugin-update email at 2am. We build every site on it, including this one.',
    priceTiers: [
      'business',
      'unlimited',
      'custom-software',
    ],
    schemaType: 'Service',
    breadcrumb: 'Next.js Development',
    related: [
      { href: '/ecommerce-development/', label: 'Ecommerce development' },
      { href: '/ai-web-development/', label: 'AI web development' },
      { href: '/pricing/', label: 'All pricing' },
    ],
    body: [
      { type: 'h2', text: 'What Next.js actually changes for your business' },
      { type: 'p', html: 'Business outcome before framework name, always. Here is what each technical property of Next.js turns into once your site is live.' },
      {
        type: 'ul',
        items: [
          '<strong>Faster pages, fewer people leaving.</strong> Next.js renders pages on the server, so a visitor sees content immediately instead of waiting for JavaScript to build the page in their browser. Slow sites lose visitors before they read a word — Core Web Vitals measures exactly this, and it is a Google ranking factor.',
          '<strong>Better rankings without extra SEO work.</strong> Google indexes server-rendered HTML directly. WordPress and page-builder sites often need plugins bolted on to fix what Next.js does correctly out of the box.',
          '<strong>No plugin tax.</strong> WordPress sites accumulate a stack of paid plugins — SEO, forms, caching, security — each with its own subscription and its own way of breaking on the next update. A Next.js site has none of that because the functionality is built into the codebase, not bolted on top of it.',
          '<strong>Scales without a re-platform.</strong> The same codebase that handles ten visitors a day handles a product launch without you needing to migrate to different infrastructure.',
          '<strong>No lock-in.</strong> Next.js is open source. It deploys to Vercel, AWS, or your own server, and the code is yours — nothing about the framework ties you to us as the developer.',
        ],
      },
      { type: 'h2', text: 'Where Next.js is not the right call' },
      {
        type: 'p',
        html: 'Worth saying plainly. If your team needs to edit content daily without touching code — a busy blog, a large content-marketing operation with multiple non-technical writers — a headless CMS on top of Next.js or, in some cases, a well-run <a href="/wordpress-vs-custom-website/" class="color-green-900">WordPress</a> install can be the more practical choice. We will tell you if that is a better fit before we quote a build.',
      },
      { type: 'h2', text: 'How pricing works' },
      {
        type: 'p',
        html: 'Every project is different, so we do not quote off a price list. Tell us what you need, we talk it through on a short call, and you get a written estimate, broken into phases if that suits your budget. Typical starting points are on our <a href="/pricing/" class="color-green-900">pricing page</a>.',
      },
      {
        type: 'p',
        html: 'Already have a prototype from an AI builder? See <a href="/lovable-prototype-to-production/" class="color-green-900">turning a Lovable prototype into a real product</a>.',
      },
      {
        type: 'p',
        html: 'Hosting is free to low-cost for a business site: $0 on a free plan that allows business use, such as Cloudflare Pages, or about US$20 a month on Vercel Pro. No CMS licence, no plugin subscriptions, no page-builder fee.',
      },
      { type: 'h2', text: 'How we build it' },
      {
        type: 'ul',
        items: [
          'Next.js 15 App Router with server-rendered pages by default',
          'Automatic image optimisation, font loading and code splitting — Core Web Vitals handled by the framework, not bolted on after launch',
          'API routes and server actions for anything dynamic — forms, bookings, integrations — in the same codebase, no separate backend to maintain',
          'Structured data and semantic HTML built in at development time, not added afterwards',
          'Deployed to Vercel, repository in your name — you own the code from day one',
        ],
      },
      { type: 'h2', text: 'Next.js builds we have shipped' },
      {
        type: 'p',
        html: '<a href="https://www.hsracegear.com" target="_blank" rel="noopener noreferrer" class="color-green-900">HS Race Gear</a> — a full ecommerce build on Next.js 15 with a 3D product viewer and Stripe checkout. <a href="https://mobilearmour.com.au" target="_blank" rel="noopener noreferrer" class="color-green-900">Mobile Armour</a> — an AI-powered accessories store with OpenAI recommendations, also on Next.js.',
      },
      { type: 'h2', text: 'Further reading' },
      {
        type: 'p',
        html: 'Deciding between platforms: <a href="/wix-vs-custom-website/" class="color-green-900">Wix vs custom</a>, <a href="/squarespace-vs-custom-website/" class="color-green-900">Squarespace vs custom</a>, <a href="/how-much-does-a-website-cost-australia/" class="color-green-900">what a website costs</a>.',
      },
      { type: 'h2', text: 'Common questions' },
      {
        type: 'faq',
        q: 'How much does Next.js development cost in Australia?',
        a: 'It depends on what you need: the number of pages, features such as bookings, payments or logins, and any integrations. After a short call we send a written estimate, broken into phases if that suits your budget. Typical starting points are on our <a href="/pricing/" class="color-green-900">pricing page</a>.',
      },
      {
        type: 'faq',
        q: 'Is Next.js actually better for SEO than WordPress?',
        a: 'Next.js renders pages on the server, so Google indexes the full HTML immediately without relying on JavaScript execution, and Core Web Vitals scores are strong by default. WordPress can be made to perform well too, but usually needs several plugins layered on to get there — each one a maintenance cost and a possible failure point.',
      },
      {
        type: 'faq',
        q: 'Can you migrate my existing WordPress or Wix site to Next.js?',
        a: 'Yes. Content, images and page structure can be carried across, and URLs are kept the same or properly redirected so search rankings are not lost in the move. We scope the migration as part of the build.',
      },
      {
        type: 'faq',
        q: 'Will I be able to update content myself?',
        a: 'Yes — depending on the build, either through a connected headless CMS or through simple data files we set up for you, with a handover session showing you exactly how. You are not dependent on us for every text change.',
      },
      {
        type: 'faq',
        q: 'Do I own the code?',
        a: 'Completely — full source code and repository access in your name, deployed under your own Vercel account where possible. No proprietary platform, no lock-in.',
      },
    ],
  },
  {
    slug: 'tradie-website-design',
    lastUpdated: "2026-12-26",
    answer: "A good tradie website gets a phone visitor to call. It needs a tap-to-call number, the suburbs you cover, photos of your own jobs, licence details and a short quote form. A three to five page site takes five to seven business days. If you have no Google Business Profile yet, set that up first, because it is free.",
    image: '/assets/imgs/page/landing/tradie-website-design.webp',
    imageAlt: 'Mobile-first tradie website with click-to-call beside a suburb service map',
    metaTitle: "Tradie Website Design Australia | Sites That Win Jobs",
    metaDescription: 'Tradie websites for plumbers, electricians and builders: tap-to-call, quote forms and suburb service pages. You own the code.',
    eyebrow: 'Tradie',
    h1: "Tradie Website Design Australia: Built to Win You Jobs",
    lead: 'Most tradie websites are built to look nice. Yours needs to turn someone standing in a flooded laundry into a phone call. This page explains what actually works — and what a tradie website costs in Australia in 2026.',
    priceTiers: [
      'starter',
      'business',
      'unlimited',
    ],
    schemaType: 'Service',
    breadcrumb: 'Tradie Website Design',
    related: [
      { href: '/guides/seo-for-small-business-australia/', label: 'SEO for small business guide' },
      { href: '/blog/tradie-website-cost/', label: 'Tradie website cost guide' },
      { href: '/web-design-melbourne/', label: 'Web design Melbourne' },
      { href: '/real-estate-website-design/', label: 'Real estate website design' },
      { href: '/pricing/', label: 'All pricing' },
    ],
    body: [
      { type: 'h2', text: 'Why tradie websites are different from regular business sites' },
      {
        type: 'p',
        html: 'Over 70% of tradie searches in Australia happen on mobile, and a lot of them happen mid-emergency — someone with a burst pipe, a power fault, or a leak they found at 7am. That visitor is not browsing. They are about to call the first number that appears and works. Your website has about three seconds and one clear button to make that happen.',
      },
      {
        type: 'p',
        html: 'That means a tradie website is not a brochure. It is a phone call trigger. Every design decision should be evaluated against one question: does this make someone more likely to call?',
      },
      { type: 'h2', text: 'What most tradie websites get wrong' },
      {
        type: 'ul',
        items: [
          '<strong>The number is hard to find.</strong> Your visitor is on a phone, one-handed, in a hurry. If the phone number is not tappable and visible without scrolling, you have lost the job to whoever ranked below you.',
          '<strong>It is slow on mobile data.</strong> A site that takes six seconds on 4G loses roughly half its visitors before anything appears. Emergency trades lose more.',
          '<strong>No service area stated.</strong> "We cover Melbourne\'s northern suburbs — Preston, Reservoir, Coburg" beats a vague map graphic. People want to know you come to them before they call.',
          '<strong>Stock photos of someone else\'s van.</strong> Twelve real job photos from your phone out-convert professional stock every time. People are checking whether you do work like theirs.',
        ],
      },
      { type: 'h2', text: 'What we build into every tradie site' },
      {
        type: 'ul',
        items: [
          'Tap-to-call button fixed in the header on mobile',
          'Service-area pages for the suburbs you actually cover',
          'Quote form that asks job type, suburb, urgency and photos',
          'Before-and-after gallery from your own jobs',
          'Licence and insurance numbers displayed, not buried',
          'Google reviews pulled onto the page and linked so they verify',
          'Loads in under three seconds on 4G',
          'Google Business Profile setup, which for trades often out-earns the website itself',
        ],
      },
      { type: 'h2', text: 'Local SEO for tradies: suburb pages beat broad terms' },
      {
        type: 'p',
        html: 'Ranking for "electrician Melbourne" is nearly impossible for a small business — see <a href="/web-design-melbourne/" class="color-green-900">our Melbourne page</a> for that market. Ranking for "electrician Preston" or "electrician Reservoir" is very achievable — and those searches convert at a higher rate because the person typing them already knows where they want you to come from.',
      },
      {
        type: 'p',
        html: 'We build a service-area page for each suburb you actually cover — the full reasoning is in <a href="/blog/tradie-suburb-pages-seo/" class="color-green-900">why tradie websites need suburb pages</a>. Instead of one page fighting the biggest agencies for broad terms, you have ten pages ranking for specific suburbs with almost no competition. This is how small trades compete against franchise brands.',
      },
      {
        type: 'ul',
        items: [
          'One page per suburb you service — written specifically for that area',
          'Suburb name in the page title, H1 and URL',
          'Local landmarks and context so it reads as genuine, not templated',
          'Linked back to your main service page and Google Business Profile',
        ],
      },
      { type: 'h2', text: 'Tradie web design in Melbourne' },
      {
        type: 'p',
        html: 'Our Australian contact is in Melbourne\'s north, so a lot of our tradie conversations start in Preston, Reservoir, Coburg and the surrounding suburbs. Melbourne trades face a crowded search page for broad terms, which is exactly why suburb sections and a strong Google Business Profile matter more there than anywhere. If you are a Melbourne tradie, see <a href="/web-design-melbourne/" class="color-green-900">web design Melbourne</a> for local pricing and the suburbs we cover, or ask for a <a href="/free-homepage-design/" class="color-green-900">free homepage design</a> for your trade.',
      },
      { type: 'h2', text: 'What types of tradies we build for' },
      {
        type: 'p',
        html: 'Plumbers, electricians, builders, plasterers, painters, tilers, carpenters, roofers, HVAC technicians, pest controllers, cleaners and landscapers. The website structure is similar across trades — the service-area pages, the emergency CTA, the licence display — but the content is written for your specific trade, not repurposed from a template.',
      },
      { type: 'h2', text: 'When you probably do not need us yet' },
      {
        type: 'p',
        html: 'If you have just started and have no Google Business Profile, set that up first. It is free, it puts you on Maps, and for a lot of trades it generates more calls in month one than a website will. We would rather tell you that than sell you something you do not need yet. Come back when you are competing for jobs people compare before calling.',
      },
      { type: 'h2', text: 'How pricing works' },
      {
        type: 'p',
        html: 'Every project is different, so we do not quote off a price list. Tell us what you need, we talk it through on a short call, and you get a written estimate, broken into phases if that suits your budget. Typical starting points are on our <a href="/pricing/" class="color-green-900">pricing page</a>.',
      },
      { type: 'h2', text: 'Common questions' },
      {
        type: 'faq',
        q: 'How much does a tradie website cost?',
        a: 'It depends on what you need: the number of pages, features such as bookings, payments or logins, and any integrations. After a short call we send a written estimate, broken into phases if that suits your budget. Typical starting points are on our <a href="/pricing/" class="color-green-900">pricing page</a>.',
      },
      {
        type: 'faq',
        q: 'Do tradies need a website?',
        a: 'Not always, and not first. A free Google Business Profile should come before a website for a brand new sole trader. A website earns its keep once you are competing for jobs where people compare two or three tradies, or paying for ads that need somewhere better than a Facebook page to land.',
      },
      {
        type: 'faq',
        q: 'How long does a tradie website take?',
        a: 'Five to seven business days for a three to five page site, two to three weeks for a larger one. The usual delay is waiting on job photos and service descriptions, not development.',
      },
      {
        type: 'faq',
        q: 'Will it get me on the first page of Google?',
        a: 'A website alone will not. Ranking depends on your Google Business Profile, reviews and links, and takes months. Anyone guaranteeing page one is guessing. What we can do is remove the technical reasons Google might ignore you — speed, structure, schema and mobile usability are included in every build.',
      },
      {
        type: 'faq',
        q: 'Do I own the site?',
        a: 'Completely — source code, repository and hosting account in your name. Several Australian agencies build on their own systems you cannot leave without a rebuild. Ask any agency you approach whether you take the site with you if you go.',
      },
    ],
  },
  {
    slug: 'restaurant-website-design',
    lastUpdated: "2026-12-26",
    answer: "A restaurant or café website should show the menu as a normal web page rather than a PDF, take bookings directly, and make the hours, address and phone number easy to find on a phone. Direct bookings carry no per-cover fee. Most venues do best keeping the booking platforms for discovery and moving regulars to direct booking.",
    image: '/assets/imgs/page/landing/restaurant-website-design.webp',
    imageAlt: 'Restaurant website showing a digital menu and table booking on mobile',
    metaTitle: 'Restaurant Website Design Australia',
    metaDescription: 'Readable mobile menus, direct bookings that skip the commission, and you own the code.',
    eyebrow: 'Restaurant',
    h1: "Restaurant and Café Website Design Australia",
    lead: 'Every booking taken through your own website is a booking you did not pay commission on. That is the whole business case, and most venue websites are not set up to capture it.',
    priceTiers: [
      'starter',
      'business',
      'ecommerce',
    ],
    schemaType: 'Service',
    breadcrumb: 'Restaurant Website Design',
    related: [
      { href: '/web-design-melbourne/', label: 'Web design Melbourne' },
      { href: '/tradie-website-design/', label: 'Tradie website design' },
      { href: '/how-much-does-a-website-cost-australia/', label: 'What a website costs' },
      { href: '/pricing/', label: 'All pricing' },
    ],
    body: [
      { type: 'h2', text: 'What most café and restaurant sites get wrong' },
      {
        type: 'ul',
        items: [
          '<strong>The menu is a PDF.</strong> A PDF menu on a phone means pinching and zooming. People give up and check the platform listing instead — where a competitor is one tap away. Menus should be real web pages.',
          '<strong>Bookings go through a platform.</strong> Every booking through a third party carries a fee, and the customer relationship belongs to them. A direct booking on your own site costs nothing per cover.',
          '<strong>Opening hours are wrong or missing.</strong> The single most-searched thing about a venue. If Google and your site disagree, people arrive to a closed door and leave a review about it.',
          '<strong>No photos of the actual food.</strong> Stock imagery of generic plated food reads as dishonest. Real photos of your dishes, even from a phone, convert better.',
        ],
      },
      { type: 'h2', text: 'What we build into every venue site' },
      {
        type: 'ul',
        items: [
          'Menu as real web pages, readable on a phone without zooming',
          'Direct booking that skips per-cover commission',
          'Opening hours synced with your Google Business Profile',
          'Tap-to-call and one-tap directions',
          'Real photos of your food and room',
          'Function and event enquiry form',
          'Dietary and allergen information that is easy to find',
          'Schema markup so menus and hours appear in Google results',
        ],
      },
      { type: 'h2', text: 'Being straight about booking platforms' },
      {
        type: 'p',
        html: 'A direct booking system does not mean you should leave the platforms. They bring genuine discovery traffic, particularly for new venues. What it means is that regulars who already know you should be able to book on your own site rather than costing you a fee every visit. Most venues do best running both and gradually shifting repeat customers to direct.',
      },
      { type: 'h2', text: 'How pricing works' },
      {
        type: 'p',
        html: 'Every project is different, so we do not quote off a price list. Tell us what you need, we talk it through on a short call, and you get a written estimate, broken into phases if that suits your budget. Typical starting points are on our <a href="/pricing/" class="color-green-900">pricing page</a>.',
      },
      { type: 'h2', text: 'Further reading' },
      {
        type: 'p',
        html: 'Related reading for hospitality operators: <a href="/how-much-does-a-website-cost-australia/" class="color-green-900">what a website costs in Australia</a>, <a href="/how-long-does-it-take-to-build-a-website/" class="color-green-900">how long a build takes</a>, <a href="/small-business-website-checklist/" class="color-green-900">small business website checklist</a>.',
      },
      { type: 'h2', text: 'Common questions' },
      {
        type: 'faq',
        q: 'How much does a restaurant website cost in Australia?',
        a: 'It depends on what you need: the number of pages, features such as bookings, payments or logins, and any integrations. After a short call we send a written estimate, broken into phases if that suits your budget. Typical starting points are on our <a href="/pricing/" class="color-green-900">pricing page</a>.',
      },
      {
        type: 'faq',
        q: 'Can I take bookings without paying commission?',
        a: 'Yes. A direct booking system on your own site has no per-cover fee. Most venues keep the platforms for discovery and move repeat customers to direct booking, which is where the savings compound.',
      },
      {
        type: 'faq',
        q: 'Should my menu be a PDF?',
        a: 'No. PDF menus require pinching and zooming on a phone, are often unreadable by screen readers, and cannot show in Google results. Menus should be real web pages with proper markup so dishes and prices can be indexed.',
      },
      {
        type: 'faq',
        q: 'How long does a restaurant website take?',
        a: 'Five to seven business days for a simple café site, two to three weeks with booking integration. Food photography is the usual delay — if you already have photos it moves faster.',
      },
      {
        type: 'faq',
        q: 'Do I own the website?',
        a: 'Completely — source code, repository and hosting account in your name. You can move to another developer at any time and nothing breaks.',
      },
    ],
  },
  {
    slug: 'real-estate-website-design',
    lastUpdated: "2026-12-26",
    answer: "A real estate agent's website should win vendors, not buyers. The portals already bring the buyers. Your site needs recent sales, genuine suburb pages for the areas you work in, an appraisal form and clear agent profiles. A simple site takes five to seven business days, or two to three weeks with suburb pages and forms.",
    image: '/assets/imgs/page/landing/real-estate-website-design.webp',
    imageAlt: 'Real estate website showing property listings and a location map',
    metaTitle: 'Real Estate Website Design Australia',
    metaDescription: 'Property listings, agent profiles and appraisal forms that generate leads.',
    eyebrow: 'Real Estate',
    h1: "Real Estate Website Design for Agents and Agencies",
    lead: 'Your listings already appear on the major portals. Your website has a different job: convincing a vendor that you are the agent to hand the listing to in the first place.',
    priceTiers: [
      'starter',
      'business',
      'unlimited',
    ],
    schemaType: 'Service',
    breadcrumb: 'Real Estate Website Design',
    related: [
      { href: '/web-design-melbourne/', label: 'Web design Melbourne' },
      { href: '/restaurant-website-design/', label: 'Restaurant website design' },
      { href: '/how-much-does-a-website-cost-australia/', label: 'What a website costs' },
      { href: '/pricing/', label: 'All pricing' },
    ],
    body: [
      { type: 'h2', text: 'What most agent websites get wrong' },
      {
        type: 'ul',
        items: [
          '<strong>They compete with the portals.</strong> Trying to out-search realestate.com.au is a losing fight. Your site should win the vendor, not the buyer — buyers are already on the portals.',
          '<strong>No appraisal capture.</strong> The highest-value action on an agent website is a vendor requesting an appraisal. Most sites bury it or do not offer it at all.',
          '<strong>Franchise template with no local proof.</strong> If your site looks identical to every other office in the network, nothing tells a vendor why you specifically.',
          '<strong>Sold results not shown.</strong> Vendors want evidence you sell in their street. Recent sold listings with real numbers do more than any amount of copy.',
        ],
      },
      { type: 'h2', text: 'What we build into every agent site' },
      {
        type: 'ul',
        items: [
          'Appraisal request form as the primary action',
          'Recent sold results with suburb and outcome',
          'Agent profiles that read like people, not directory entries',
          'Suburb pages for the areas you genuinely work',
          'Property listings synced from your CRM where possible',
          'Testimonials from real vendors, verifiable',
          'Fast mobile pages — most property browsing is on a phone',
          'Schema markup for listings and agent profiles',
        ],
      },
      { type: 'h2', text: 'Where a website will not help' },
      {
        type: 'p',
        html: 'If your problem is buyer volume, a website is the wrong tool — the portals own that traffic and always will. A website earns its keep on the vendor side, where the decision is about trust rather than inventory. If you are winning plenty of listings and just need more buyers, spend the money on the portals instead. We would rather say that than take the project.',
      },
      { type: 'h2', text: 'How pricing works' },
      {
        type: 'p',
        html: 'Every project is different, so we do not quote off a price list. Tell us what you need, we talk it through on a short call, and you get a written estimate, broken into phases if that suits your budget. Typical starting points are on our <a href="/pricing/" class="color-green-900">pricing page</a>.',
      },
      { type: 'h2', text: 'Further reading' },
      {
        type: 'p',
        html: 'Related reading for agents: <a href="/web-design-sydney/" class="color-green-900">web design Sydney</a>, <a href="/how-much-does-a-website-cost-australia/" class="color-green-900">what a website costs in Australia</a>, <a href="/small-business-website-checklist/" class="color-green-900">website checklist</a>.',
      },
      { type: 'h2', text: 'Common questions' },
      {
        type: 'faq',
        q: 'How much does a real estate website cost in Australia?',
        a: 'It depends on what you need: the number of pages, features such as bookings, payments or logins, and any integrations. After a short call we send a written estimate, broken into phases if that suits your budget. Typical starting points are on our <a href="/pricing/" class="color-green-900">pricing page</a>.',
      },
      {
        type: 'faq',
        q: 'Can my listings sync automatically from my CRM?',
        a: 'Usually yes, depending on your CRM and whether it exposes an API or feed. This is quoted as a custom build because the work depends entirely on the system you already use. We will tell you upfront if your CRM makes it impractical.',
      },
      {
        type: 'faq',
        q: 'Should I build suburb pages for every area I cover?',
        a: 'Only for suburbs where you genuinely work and have sold. Thirty near-identical suburb pages is the scaled-content pattern Google penalises, and a site-wide demotion would take your good pages with it. Fewer, better pages win.',
      },
      {
        type: 'faq',
        q: 'How long does an agent website take?',
        a: 'Five to seven business days for a simple site, two to three weeks with suburb pages and forms. CRM integration adds time depending on the system.',
      },
      {
        type: 'faq',
        q: 'Do I own the website?',
        a: 'Completely — source code, repository and hosting account in your name, independent of your franchise or CRM provider.',
      },
    ],
  },
  {
    slug: 'web-design-melbourne',
    format: 'v2',
    heroImage: '/assets/imgs/page/landing/web-design-melbourne-hero.png',
    answer: "Web design in Melbourne typically costs $3,000 to $10,000 at an agency. We build custom websites for Melbourne businesses with local SEO included, you deal directly with the engineer who writes the code, and you own it on launch day with no retainer.",
    takeaways: ["Melbourne agency quotes vary widely because of <b>overheads and platforms</b>, not quality.", "Hire direct: <b>one accountable builder</b>, an Australian contact, no agency chain.", "Local SEO for your <b>suburb and services</b> is included in every build.", "See your homepage designed free before you commit."],
    inlineForm: true,
    image: '/assets/imgs/page/landing/web-design-melbourne.webp',
    imageAlt: "Illustration of the Melbourne skyline and a tram behind a laptop and phone showing a business website",
    metaTitle: 'Web Design & Web Developer Melbourne',
    metaDescription: 'Melbourne web design and web developer: custom sites, local SEO, and you own the code. Free homepage design first, then an estimate after a short call.',
    lastUpdated: '2026-11-04',
    eyebrow: 'MELBOURNE, VICTORIA',
    h1: 'Web Design Melbourne: a Web Developer With Published Prices',
    lead: 'Melbourne web design and development, built by the engineer who writes the code. Modern Next.js builds, local SEO included, and the source code is yours on launch day — no retainer, no lock-in.',
    priceTiers: [
      'starter',
      'business',
      'unlimited',
      'ecommerce',
      'application',
      'custom-software',
    ],
    schemaType: 'Service',
    breadcrumb: 'Web Design Melbourne',
    localBusiness: true,
    areaServed: {
      '@type': 'City',
      name: 'Melbourne',
      containedInPlace: { '@type': 'State', name: 'Victoria' },
    },
    geo: { region: 'AU-VIC', placename: 'Melbourne', latitude: -37.718, longitude: 145.002 },
    related: [
      { href: '/tradie-website-design/', label: 'Tradie websites' },
      { href: '/restaurant-website-design/', label: 'Restaurant websites' },
      { href: '/hire-website-builder/', label: 'Hire someone to build a website' },
      { href: '/free-homepage-design/', label: 'Free homepage design' },
      { href: '/pricing/', label: 'All pricing' },
    ],
    body: [
      { type: 'h2', text: 'Why Melbourne quotes vary so wildly', oneline: "agency overhead, page builders and retainers explain most of the spread." },
      {
        type: 'p',
        html: 'Ask five Melbourne agencies for a five-page business website and you will get quotes between $2,000 and $20,000 (<a href="/how-much-does-a-website-cost-australia/" class="color-green-900">why the range is that wide</a>) for work that is functionally identical. The spread is not about quality. It is about overheads — a Collins Street office, an account manager, a sales team and a project coordinator all sit inside that number before a single line of code is written.',
      },
      {
        type: 'ul',
        items: [
          '<strong>You are quoted, not told.</strong> Prices hidden behind a discovery call, so you cannot compare without spending three hours on Zoom. We publish every figure.',
          '<strong>The site is slow.</strong> Most Melbourne sites still run on WordPress with a page builder. About two thirds of your traffic is on a phone, and a five-second load loses most of it before anything appears.',
          '<strong>You cannot leave.</strong> Several Australian agencies build on their own CMS and hosting. Moving means rebuilding from scratch. It is almost never disclosed upfront.',
        ],
      },
      { type: 'h2', text: 'What we build for Melbourne businesses', oneline: "service sites, online stores, booking systems and apps." },
      {
        type: 'ul',
        items: [
          '<strong>Trades and home services.</strong> Click-to-call, quote forms and service-area pages for plumbers, electricians and builders across the Melbourne metro.',
          '<strong>Cafés, restaurants and hospitality.</strong> Menus that are actually readable on a phone, direct bookings that skip the commission, and Google Maps integration.',
          '<strong>Clinics and professional services.</strong> Booking systems, accessible builds and the compliance-aware structure that medical, legal and accounting practices need.',
          '<strong>Retail and e-commerce.</strong> Stripe checkout, real inventory and order management — without paying a platform commission on every sale you make.',
        ],
      },
      { type: 'h2', text: 'What a Melbourne website takes', oneline: "scope, timeline and what you need to prepare." },
      {
        type: 'p',
        html: 'Typical build times are below. Every project is different, so after a short call you get a written estimate, broken into phases if that suits your budget.',
      },
      {
        type: 'table',
        headers: [
          'What you need',
          'Delivery',
        ],
        rows: [
          [
            'Starter site, 3–5 pages',
            '5–7 days',
          ],
          [
            'Business site, up to 10 pages',
            '2–3 weeks',
          ],
          [
            'Growth site, 10+ pages',
            '3–4 weeks',
          ],
          [
            'Online store or web app',
            '4–8 weeks',
          ],
        ],
      },
      {
        type: 'p',
        html: 'Full package details are on the <a href="/pricing/" class="color-green-900">pricing page</a>, and <a href="/how-much-does-a-website-cost-australia/" class="color-green-900">what a website costs in Australia</a> explains why Melbourne quotes for the same scope range so widely.',
      },
      { type: 'h2', text: 'Web developer in Melbourne: hire direct, without the agency overhead', oneline: "talk to the builder, not an account manager." },
      {
        type: 'p',
        html: 'When you search for a web developer in Melbourne you mostly find agencies: a salesperson, an account manager and a project coordinator between you and whoever writes the code. Here you deal directly with the engineer who builds your site, and your day-to-day contact is in Melbourne for meetings and calls. No hand-offs and no office rent built into your quote.',
      },
      {
        type: 'ul',
        items: [
          '<strong>Web design and web development in one place.</strong> The same person designs the pages and builds them, so nothing gets lost between a designer\'s mock-up and a developer\'s interpretation.',
          '<strong>Modern build, not a page-builder theme.</strong> Next.js and React, which is why the sites load fast on a phone over 4G.',
          '<strong>More than brochure sites.</strong> Booking systems, customer portals, online stores and <a href="/services/ai-automation/" class="color-green-900">automations</a> that answer enquiries for you.',
        ],
      },
      { type: 'h2', text: 'Web design across Melbourne\'s suburbs', oneline: "local SEO for the suburbs you actually serve." },
      {
        type: 'p',
        html: 'Your contact is Melbourne-based, so a first meeting in person is easy anywhere in the metro area. After that, most projects run over calls and a live preview link. What changes from suburb to suburb is not the price but what your customers are searching for, so here is what we focus on in the areas we hear from most.',
      },
      { type: 'h3', text: 'St Kilda and Elwood' },
      {
        type: 'p',
        html: 'Hospitality, wellness and short-stay businesses dominate around Fitzroy Street and Acland Street, and most customers find them on a phone while already nearby. For St Kilda web design that means menus and service lists as real pages rather than PDFs, booking without platform commission, and a Google Business Profile that matches the site hour for hour.',
      },
      {
        type: 'p',
        html: 'Trade here swings with the weather, the beach and events on the foreshore, so the details that change most often (opening hours, specials, class timetables) should be editable by you in minutes, not via an email to an agency. Many visitors are tourists and backpackers searching "near me", which rewards clear location pages, map links and fast loading on patchy mobile data.',
      },
      { type: 'h3', text: 'South Yarra, Prahran and Toorak' },
      {
        type: 'p',
        html: 'Chapel Street and Toorak Road are full of salons, clinics, boutiques and studios competing on presentation. A South Yarra business website has to look as considered as the shopfront and take bookings or orders directly. Online stores here are usually worth building on your own checkout rather than paying a platform a cut of every sale.',
      },
      {
        type: 'p',
        html: 'For appointment-based businesses (hair, beauty, skin clinics, personal training), the website should push people to book, not to call: live availability, deposits for no-show protection where it makes sense, and reminders that cut empty slots. For clinics we also keep advertising compliance in mind, since health services cannot use testimonials the way a boutique can.',
      },
      { type: 'h3', text: 'Brunswick, Coburg and Northcote' },
      {
        type: 'p',
        html: 'Independent cafés, makers, studios and trades along Sydney Road, Lygon Street and High Street. These businesses often sell to locals and online at the same time, so we build sites that combine a simple shop or enquiry form with strong local search for the suburb name.',
      },
      { type: 'h3', text: 'Preston and Reservoir' },
      {
        type: 'p',
        html: 'Trades, home services, family businesses and the shops around High Street and the Preston Market. Here the job of the website is a phone call: tap-to-call on every screen, the suburbs you cover listed plainly, and a quote form that asks the right questions. Our Melbourne contact is based in this part of the north.',
      },
      { type: 'h3', text: 'Richmond, Fitzroy and Collingwood' },
      {
        type: 'p',
        html: 'Swan Street, Bridge Road, Brunswick Street and Smith Street mix hospitality, independent retail, creative studios and a growing number of small tech and design businesses. Brand matters here, so a Richmond or Fitzroy website should not look like a template. It also has to handle event bookings, gift cards or online orders without sending customers to a third-party page that looks nothing like the brand.',
      },
      { type: 'h3', text: 'Footscray and the inner west' },
      {
        type: 'p',
        html: 'Footscray, Yarraville, Seddon and Williamstown are full of family-run restaurants, grocers, trades and service businesses, many serving customers in more than one language. A Footscray business website often benefits from key pages in a second language, clear prices or menus, and a simple way to call or message straight from the page.',
      },
      { type: 'h3', text: 'Melbourne CBD, Southbank and Docklands' },
      {
        type: 'p',
        html: 'Professional services, consultants, accountants and law practices, plus hospitality aimed at office workers. CBD sites need to read as credible in the first few seconds and make booking a consultation simple. They also face the most competition in search, so the structure and page speed have to be right from launch.',
      },
      {
        type: 'p',
        html: 'We also work with businesses in Carlton, Hawthorn, Camberwell, Box Hill, Glen Waverley, Dandenong, Frankston and Geelong. Wherever you are, the price and the process are the same.',
      },
      { type: 'h2', text: 'Tradie web design in Melbourne', oneline: "fast, call-first sites for trades." },
      {
        type: 'p',
        html: 'A large share of the Melbourne businesses we hear from are trades: plumbers, electricians, builders and landscapers. Their sites need one thing above everything else, which is turning a search into a phone call. Tap-to-call fixed on mobile, service-area sections for the suburbs you actually cover, and a quote form that asks for job type, suburb and photos. The full approach is on our <a href="/tradie-website-design/" class="color-green-900">tradie website design</a> page.',
      },
      { type: 'h2', text: 'Sites we have actually shipped', oneline: "live client sites you can open, and labelled concept builds." },
      {
        type: 'p',
        html: 'Real client work on their own domains. Open any of them and run a speed test — we would rather you checked than took our word for it. <a href="https://www.hsracegear.com" target="_blank" rel="noopener noreferrer" class="color-green-900">HS Race Gear</a> — motorsport e-commerce, large product catalogue. <a href="https://mobilearmour.com.au" target="_blank" rel="noopener noreferrer" class="color-green-900">Mobile Armour</a> — Australian retail, speed and SEO rebuild. <a href="https://www.autozenlyai.com" target="_blank" rel="noopener noreferrer" class="color-green-900">Autozenly AI</a> — AI SaaS, admin dashboard and platform. <a href="https://planet.ltfinance.com" target="_blank" rel="noopener noreferrer" class="color-green-900">LT Finance</a> — enterprise fintech platform.',
      },
      { type: 'h2', text: 'Further reading' },
      {
        type: 'p',
        html: 'Also useful if you are comparing options: <a href="/pricing/" class="color-green-900">our pricing</a>, <a href="/tradie-website-design/" class="color-green-900">tradie websites</a>, <a href="/wordpress-vs-custom-website/" class="color-green-900">WordPress vs custom</a>.',
      },
      { type: 'h2', text: 'Melbourne web design questions' },
      {
        type: 'faq',
        q: 'How much does website design cost in Melbourne?',
        a: 'It depends on what you need: the number of pages, features such as bookings, payments or logins, and any integrations. After a short call we send a written estimate, broken into phases if that suits your budget. Typical starting points are on our <a href="/pricing/" class="color-green-900">pricing page</a>.',
      },
      {
        type: 'faq',
        q: 'How do I hire a web developer in Melbourne?',
        a: 'Send a short description of your business and what the site needs to do through the form on this page, or book a free call. Within one business day you get a written scope and estimate, and we design your homepage free before you commit. You work directly with the developer building the site, with a Melbourne-based contact for meetings.',
      },
      {
        type: 'faq',
        q: 'What is the difference between a web designer and a web developer?',
        a: 'A web designer decides how the site looks and how people move through it; a web developer builds it so it works, loads fast and can be found on Google. Many Melbourne agencies split the two between different people. Here the same person does both, which removes the hand-off where most projects lose time.',
      },
      {
        type: 'faq',
        q: 'Do you work with businesses in Preston, Brunswick, St Kilda, South Yarra, Richmond or Footscray?',
        a: 'Yes. We work with businesses right across Melbourne, including the inner north and inner south. The first meeting can be in person; after that most of the work runs over calls and a live preview link, so your suburb makes no difference to price or timing.',
      },
      {
        type: 'faq',
        q: 'Can you set up our Google Business Profile in Melbourne?',
        a: 'Yes. Google Business Profile setup is included with every build: categories, service areas, hours and the link back to your site. It is the single biggest factor for showing up in Google Maps results for your suburb.',
      },
      {
        type: 'faq',
        q: 'Do you meet clients in person in Melbourne?',
        a: 'Yes. Your contact is based in Melbourne and can meet anywhere across the metro area, or run the project over calls if that suits you better. Most clients prefer one meeting at the start and calls after that.',
      },
      {
        type: 'faq',
        q: 'How long does a Melbourne website take to build?',
        a: 'Five to seven business days for a three to five page site, two to three weeks for up to ten pages, and four to six weeks for e-commerce. The biggest variable is how quickly you supply content — builds that run long are almost always waiting on copy or photos.',
      },
      {
        type: 'faq',
        q: 'Will my Melbourne business rank on Google?',
        a: 'We build SEO into the site rather than selling it separately — semantic HTML, structured data, local schema and Google Business Profile setup are all included. We cannot promise a specific ranking, and anyone who does is guessing. What we can promise is that the technical foundation will not be what holds you back.',
      },
      {
        type: 'faq',
        q: 'Do I own the website?',
        a: 'Completely. You get the source code, the repository and the hosting account in your name. You can move to another developer at any time and nothing breaks. Several Australian agencies build on their own CMS and hosting, which means leaving them requires a rebuild — that is rarely disclosed upfront.',
      },
    ],
  },
  {
    slug: 'web-design-sydney',
    lastUpdated: "2026-12-26",
    answer: "Build First Site designs and builds websites for Sydney businesses remotely, with a day-to-day contact in Australia. You work directly with the engineer who writes the code, see your homepage designed free before you pay, and own the source code. A three to five page site takes five to seven business days.",
    image: '/assets/imgs/page/landing/web-design-sydney.webp',
    imageAlt: 'Sydney skyline behind a local business website built for the Sydney market',
    metaTitle: "Web Design Sydney | Web Developer for Small Business",
    metaDescription: 'Web design Sydney: modern Next.js websites, local SEO included, and you own the code. Written estimate after a short call.',
    eyebrow: 'SYDNEY, NSW',
    h1: "Web Design Sydney: Work Directly With Your Web Developer",
    lead: 'Web design for Sydney businesses, built by the engineer who writes the code. Modern Next.js builds, SEO included, and the code is yours.',
    priceTiers: [
      'starter',
      'business',
      'unlimited',
      'ecommerce',
      'application',
      'custom-software',
    ],
    schemaType: 'Service',
    breadcrumb: 'Web Design Sydney',
    areaServed: {
      '@type': 'City',
      name: 'Sydney',
      containedInPlace: { '@type': 'State', name: 'New South Wales' },
    },
    geo: { region: 'AU-NSW', placename: 'Sydney', latitude: -33.8688, longitude: 151.2093 },
    related: [
      { href: '/guides/freelance-web-developer-rates-australia/', label: 'Freelance web developer rates' },
      { href: '/web-design-melbourne/', label: 'Web design Melbourne' },
      { href: '/tradie-website-design/', label: 'Tradie websites' },
      { href: '/pricing/', label: 'All pricing' },
    ],
    body: [
      { type: 'h2', text: 'Why Sydney web design quotes are the highest in Australia' },
      {
        type: 'p',
        html: 'Sydney has the most expensive commercial rents in the country, and agency pricing reflects it. A five-page business website that costs $2,000 in Adelaide is routinely quoted at $8,000 to $15,000 in the Sydney CBD. The build is the same. What differs is the overhead sitting behind it — office space in Surry Hills or North Sydney, an account manager, a project coordinator and a sales team all get costed into your quote before anyone writes a line of code.',
      },
      {
        type: 'p',
        html: 'That overhead buys you a meeting room. It does not make the website faster, rank better or convert more visitors — the <a href="/freelancer-vs-web-design-agency/" class="color-green-900">freelancer vs agency comparison</a> breaks down where the money actually goes.',
      },
      {
        type: 'p',
        html: 'Sydney is also the most crowded market for web designers in Australia, which is good news for you: you can compare several quotes before committing. Ask every one of them for a written estimate, and ask whether you own the code.',
      },
      { type: 'h2', text: 'What we build for Sydney businesses' },
      {
        type: 'ul',
        items: [
          '<strong>Trades and home services.</strong> Plumbers, electricians and builders across Western Sydney and the Northern Beaches — click-to-call, quote forms and service-area pages.',
          '<strong>Professional services.</strong> Legal, accounting and consulting practices in the CBD and North Sydney that need credibility before a first meeting.',
          '<strong>Hospitality.</strong> Cafés and restaurants in Surry Hills, Newtown and Bondi — direct bookings that skip the commission.',
          '<strong>Retail and e-commerce.</strong> Stripe checkout with real inventory, without paying a platform commission on every sale.',
        ],
      },
      { type: 'h2', text: 'Working with Sydney businesses' },
      {
        type: 'p',
        html: 'We are based in Melbourne and work with Sydney businesses remotely. That is worth stating plainly rather than implying an office we do not have. In practice it changes very little: you get a live staging link from the first week, calls whenever you want them.',
      },
      {
        type: 'p',
        html: 'We work with businesses across <strong>Sydney CBD, Parramatta, North Sydney, Chatswood, Bondi, Surry Hills, Newtown, Manly, Liverpool, Penrith, Blacktown and Bankstown</strong> and the wider New South Wales metro area.',
      },
      { type: 'h2', text: 'Further reading' },
      {
        type: 'p',
        html: 'Also useful if you are comparing options: <a href="/pricing/" class="color-green-900">our pricing</a>, <a href="/web-design-melbourne/" class="color-green-900">web design Melbourne</a>, <a href="/how-much-does-a-website-cost-australia/" class="color-green-900">what a website costs</a>.',
      },
      { type: 'h2', text: 'Sydney web design questions' },
      {
        type: 'faq',
        q: 'How do I hire a web developer in Sydney?',
        a: 'Send a short description of your business and what the site needs to do through the form on this page, or book a free call. Within one business day you get a written scope and estimate, and we design your homepage free before you commit — so you are judging real work rather than a proposal.',
      },
      {
        type: 'faq',
        q: 'Can I speak directly to the developer building my Sydney website?',
        a: 'Yes. You deal with the engineer who writes your code, not an account manager or a sales team. The person who scopes the work is the person who builds it, and your day-to-day contact and meetings are handled from Australia.',
      },
      {
        type: 'faq',
        q: 'Can you build a website for my product or app, not just a brochure site?',
        a: 'Yes. Alongside marketing sites we build product sites, customer portals, booking systems, dashboards, e-commerce stores and the automations behind them, and connect them to the tools you already use. If your product needs a public face plus accounts, payments or a login, that is scoped as a custom build rather than a template.',
      },
      {
        type: 'faq',
        q: 'How much does a website cost in Sydney?',
        a: 'It depends on what you need: the number of pages, features such as bookings, payments or logins, and any integrations. After a short call we send a written estimate, broken into phases if that suits your budget. Typical starting points are on our <a href="/pricing/" class="color-green-900">pricing page</a>.',
      },
      {
        type: 'faq',
        q: 'Are you based in Sydney?',
        a: 'No. Build First Site is based in Melbourne and works with Sydney businesses remotely. We say that plainly rather than implying a local office. You get a live staging link from the first week and calls whenever you want them, and the price is lower than a local agency with premises to pay for.',
      },
      {
        type: 'faq',
        q: 'How long does a Sydney website take to build?',
        a: 'Five to seven business days for a three to five page site, two to three weeks for up to ten pages, and four to six weeks for e-commerce. The biggest variable is how quickly you supply content — builds that run long are almost always waiting on copy or images, not development.',
      },
      {
        type: 'faq',
        q: 'Will my Sydney business rank on Google?',
        a: 'We build SEO into the site rather than selling it separately — semantic HTML, structured data, local schema and Google Business Profile setup are all included. We cannot promise a specific ranking, and anyone who does is guessing. What we can promise is that the technical foundation will not be what holds you back.',
      },
      {
        type: 'faq',
        q: 'Do I own the website?',
        a: 'Completely. You get the source code, the repository and the hosting account in your name. You can move to another developer at any time and nothing breaks. Several Australian agencies build on their own CMS and hosting, which means leaving them requires a rebuild — that is rarely disclosed upfront.',
      },
    ],
  },
  {
    slug: 'web-design-brisbane',
    lastUpdated: "2026-12-26",
    answer: "Build First Site designs and builds websites for Brisbane and South East Queensland businesses remotely, with a day-to-day contact in Australia. You work directly with the engineer who writes the code, see your homepage designed free before you pay, and own the source code. A three to five page site takes five to seven business days.",
    image: '/assets/imgs/page/landing/web-design-brisbane.webp',
    imageAlt: 'Brisbane skyline behind a local business website built for the Brisbane market',
    metaTitle: "Web Design Brisbane | Web Developer for Small Business",
    metaDescription: 'Web design Brisbane: modern Next.js websites, local SEO included, and you own the code. Written estimate after a short call.',
    eyebrow: 'BRISBANE, QLD',
    h1: "Web Design Brisbane: Work Directly With Your Web Developer",
    lead: 'Web design for Brisbane businesses, built by the engineer who writes the code. Modern Next.js builds, local SEO included, and the source code is yours the day you launch.',
    priceTiers: [
      'starter',
      'business',
      'unlimited',
      'ecommerce',
      'application',
      'custom-software',
    ],
    schemaType: 'Service',
    breadcrumb: 'Web Design Brisbane',
    areaServed: {
      '@type': 'City',
      name: 'Brisbane',
      containedInPlace: { '@type': 'State', name: 'Queensland' },
    },
    geo: { region: 'AU-QLD', placename: 'Brisbane', latitude: -27.4698, longitude: 153.0251 },
    related: [
      { href: '/web-design-melbourne/', label: 'Web design Melbourne' },
      { href: '/restaurant-website-design/', label: 'Restaurant websites' },
      { href: '/pricing/', label: 'All pricing' },
    ],
    body: [
      { type: 'h2', text: 'Brisbane is growing, and your competitors are already online' },
      {
        type: 'p',
        html: 'Brisbane and South East Queensland are in a sustained growth phase, with major infrastructure work running through to the 2032 Olympics. More residents means more customers, but it also means more competitors — including newcomers from Sydney and Melbourne who arrive with a marketing budget already in place.',
      },
      {
        type: 'p',
        html: 'For an established Brisbane business, the risk is being outranked in your own suburb by a company that opened last year with a faster website. Local reputation does not transfer to Google automatically.',
      },
      {
        type: 'p',
        html: 'Brisbane agency pricing sits below <a href="/web-design-sydney/" class="color-green-900">Sydney</a> but above <a href="/web-design-adelaide/" class="color-green-900">Adelaide</a>, typically $4,000 to $10,000 for a business website.',
      },
      { type: 'h2', text: 'What we build for Brisbane businesses' },
      {
        type: 'ul',
        items: [
          '<strong>Trades and construction.</strong> With SEQ construction demand high, tradies competing for renovation and commercial work need more than a Facebook page.',
          '<strong>Hospitality and tourism.</strong> Restaurants and operators across the Valley, West End and out toward the Bay — bookings direct rather than through a platform.',
          '<strong>Health and allied health.</strong> Clinics needing accessible, compliant sites with online booking.',
          '<strong>Retail and e-commerce.</strong> Selling beyond Queensland with real inventory and order management.',
        ],
      },
      { type: 'h2', text: 'Working with Brisbane businesses' },
      {
        type: 'p',
        html: 'We are based in Melbourne and work with Brisbane businesses remotely. That is worth stating plainly rather than implying an office we do not have. In practice it changes very little: you get a live staging link from the first week, calls whenever you want them.',
      },
      {
        type: 'p',
        html: 'We work with businesses across <strong>Brisbane CBD, Fortitude Valley, South Brisbane, West End, Chermside, Toowong, Ipswich, Logan, Redcliffe, Carindale and Springfield</strong> and the wider Queensland metro area.',
      },
      { type: 'h2', text: 'Further reading' },
      {
        type: 'p',
        html: 'Also useful if you are comparing options: <a href="/pricing/" class="color-green-900">our pricing</a>, <a href="/tradie-website-design/" class="color-green-900">tradie websites</a>.',
      },
      { type: 'h2', text: 'Brisbane web design questions' },
      {
        type: 'faq',
        q: 'How do I hire a web developer in Brisbane?',
        a: 'Send a short description of your business and what the site needs to do through the form on this page, or book a free call. Within one business day you get a written scope and estimate, and we design your homepage free before you commit — so you are judging real work rather than a proposal.',
      },
      {
        type: 'faq',
        q: 'Can I speak directly to the developer building my Brisbane website?',
        a: 'Yes. You deal with the engineer who writes your code, not an account manager or a sales team. The person who scopes the work is the person who builds it, and your day-to-day contact and meetings are handled from Australia.',
      },
      {
        type: 'faq',
        q: 'Can you build a website for my product or app, not just a brochure site?',
        a: 'Yes. Alongside marketing sites we build product sites, customer portals, booking systems, dashboards, e-commerce stores and the automations behind them, and connect them to the tools you already use. If your product needs a public face plus accounts, payments or a login, that is scoped as a custom build rather than a template.',
      },
      {
        type: 'faq',
        q: 'How much does a website cost in Brisbane?',
        a: 'It depends on what you need: the number of pages, features such as bookings, payments or logins, and any integrations. After a short call we send a written estimate, broken into phases if that suits your budget. Typical starting points are on our <a href="/pricing/" class="color-green-900">pricing page</a>.',
      },
      {
        type: 'faq',
        q: 'Are you based in Brisbane?',
        a: 'No. Build First Site is based in Melbourne and works with Brisbane businesses remotely. We say that plainly rather than implying a local office. You get a live staging link from the first week and calls whenever you want them, and the price is lower than a local agency with premises to pay for.',
      },
      {
        type: 'faq',
        q: 'How long does a Brisbane website take to build?',
        a: 'Five to seven business days for a three to five page site, two to three weeks for up to ten pages, and four to six weeks for e-commerce. The biggest variable is how quickly you supply content — builds that run long are almost always waiting on copy or images, not development.',
      },
      {
        type: 'faq',
        q: 'Will my Brisbane business rank on Google?',
        a: 'We build SEO into the site rather than selling it separately — semantic HTML, structured data, local schema and Google Business Profile setup are all included. We cannot promise a specific ranking, and anyone who does is guessing. What we can promise is that the technical foundation will not be what holds you back.',
      },
      {
        type: 'faq',
        q: 'Do I own the website?',
        a: 'Completely. You get the source code, the repository and the hosting account in your name. You can move to another developer at any time and nothing breaks. Several Australian agencies build on their own CMS and hosting, which means leaving them requires a rebuild — that is rarely disclosed upfront.',
      },
    ],
  },
  {
    slug: 'web-design-perth',
    lastUpdated: "2026-12-26",
    answer: "Build First Site designs and builds websites for Perth and WA businesses remotely, with a day-to-day contact in Australia. You work directly with the engineer who writes the code, see your homepage designed free before you pay, and own the source code. A three to five page site takes five to seven business days.",
    image: '/assets/imgs/page/landing/web-design-perth.webp',
    imageAlt: 'Perth skyline behind a local business website built for the Perth market',
    metaTitle: "Web Design Perth | Web Development for WA Business",
    metaDescription: 'Web design Perth WA: modern Next.js websites, local SEO included, and you own the code. Written estimate after a short call.',
    eyebrow: 'PERTH, WA',
    h1: "Web Design & Web Development Perth, WA",
    lead: 'Web design for Perth and WA businesses, built by the engineer who writes the code. Modern Next.js builds, local SEO included, and the source code is yours on the day you launch.',
    priceTiers: [
      'starter',
      'business',
      'unlimited',
      'ecommerce',
      'application',
      'custom-software',
    ],
    schemaType: 'Service',
    breadcrumb: 'Web Design Perth',
    areaServed: {
      '@type': 'City',
      name: 'Perth',
      containedInPlace: { '@type': 'State', name: 'Western Australia' },
    },
    geo: { region: 'AU-WA', placename: 'Perth', latitude: -31.9523, longitude: 115.8613 },
    related: [
      { href: '/web-design-melbourne/', label: 'Web design Melbourne' },
      { href: '/tradie-website-design/', label: 'Tradie websites' },
      { href: '/pricing/', label: 'All pricing' },
    ],
    body: [
      { type: 'h2', text: 'Perth website design prices in 2026' },
      {
        type: 'p',
        html: 'Perth web design pricing is less competitive than the east coast because the market is smaller — with fewer studios bidding on each project, quotes are less disciplined. Local agency rates typically run $3,000 to $8,000 for a business website.',
      },
      { type: 'p', html: 'Every estimate is in writing before work starts.' },
      {
        type: 'p',
        html: 'Perth is also the most isolated capital city in the world, which has an SEO upside: less competition for local search terms. A well-built Perth website with proper local schema and suburb pages can rank significantly faster than the same site would in Sydney or Melbourne.',
      },
      {
        type: 'p',
        html: 'Every project is different, so we do not quote off a price list. Tell us what you need, we talk it through on a short call, and you get a written estimate, broken into phases if that suits your budget. Typical starting points are on our <a href="/pricing/" class="color-green-900">pricing page</a>.',
      },
      { type: 'h2', text: 'Perth industries we build for' },
      {
        type: 'ul',
        items: [
          '<strong>Mining services and resources.</strong> Perth is the commercial hub of Australia\'s resources sector. Contractors, METS companies and professional services firms need websites that read as credible to procurement teams at major miners — not consumer-grade templates.',
          '<strong>Construction and trades.</strong> Perth trades compete across one of the most sprawling metro areas in the world. Service-area pages for Joondalup, Rockingham, Mandurah and Midland are not optional — they are how you appear in suburb-specific searches.',
          '<strong>FIFO and fly-in businesses.</strong> Suppliers and services catering to FIFO workers have a unique audience. We build sites that convert from mobile during roster changeovers.',
          '<strong>Hospitality and tourism.</strong> Fremantle, Northbridge and the Swan Valley visitor economy, booking direct without commission.',
          '<strong>Health and allied health.</strong> Perth\'s growing northern suburbs (Joondalup, Wanneroo, Alkimos) have significant demand for accessible, bookable clinic websites.',
        ],
      },
      { type: 'h2', text: 'Why Perth websites rank differently' },
      {
        type: 'p',
        html: 'The keyword "web designers perth wa" alone receives 5,000 searches per month — and competition is classified as Low by Google. Compare that to Sydney or Melbourne where competition is Medium to High for the equivalent term. This means a properly built Perth website with correct local SEO can reach page one faster and stay there with less effort than in the eastern capitals.',
      },
      {
        type: 'p',
        html: 'We include Google Business Profile setup and local schema markup in every Perth project — the same groundwork covered in our <a href="/small-business-website-checklist/" class="color-green-900">small business website checklist</a> — the two elements that have the largest impact on appearing in the Google Maps pack for WA searches.',
      },
      { type: 'h2', text: 'Perth suburbs and regions we work across' },
      {
        type: 'p',
        html: 'We work with businesses across <strong>Perth CBD, Fremantle, Joondalup, Subiaco, Cannington, Midland, Rockingham, Mandurah, Osborne Park, Cockburn, Wanneroo, Stirling, Armadale, Kalamunda and the Swan Valley</strong> and the wider Western Australia metro and regional area.',
      },
      {
        type: 'p',
        html: 'Remote delivery means your location within WA makes no difference to what we build or what we charge — <a href="/about/" class="color-green-900">who we are</a> is on the record, and you can <a href="/contact/" class="color-green-900">ask for an estimate</a> after a short call. We have worked with Perth-based businesses from Broome to Bunbury and everything in between.',
      },
      { type: 'h2', text: 'The timezone question' },
      {
        type: 'p',
        html: 'Perth runs two to three hours behind Melbourne depending on daylight saving. In practice: we are working while Perth is starting the day, so questions sent in the Perth morning are answered before your lunch. We schedule calls for the Perth morning specifically.',
      },
      { type: 'h2', text: 'Further reading' },
      {
        type: 'p',
        html: 'Also useful if you are comparing options: <a href="/pricing/" class="color-green-900">our pricing</a>, <a href="/web-design-adelaide/" class="color-green-900">web design Adelaide</a>, <a href="/tradie-website-design/" class="color-green-900">tradie websites</a>.',
      },
      { type: 'h2', text: 'Perth web design questions' },
      {
        type: 'faq',
        q: 'How do I hire a web developer in Perth?',
        a: 'Send a short description of your business and what the site needs to do through the form on this page, or book a free call. Within one business day you get a written scope and estimate, and we design your homepage free before you commit — so you are judging real work rather than a proposal.',
      },
      {
        type: 'faq',
        q: 'Can I speak directly to the developer building my Perth website?',
        a: 'Yes. You deal with the engineer who writes your code, not an account manager or a sales team. The person who scopes the work is the person who builds it, and your day-to-day contact and meetings are handled from Australia.',
      },
      {
        type: 'faq',
        q: 'Can you build a website for my product or app, not just a brochure site?',
        a: 'Yes. Alongside marketing sites we build product sites, customer portals, booking systems, dashboards, e-commerce stores and the automations behind them, and connect them to the tools you already use. If your product needs a public face plus accounts, payments or a login, that is scoped as a custom build rather than a template.',
      },
      {
        type: 'faq',
        q: 'How much does a website cost in Perth?',
        a: 'It depends on what you need: the number of pages, features such as bookings, payments or logins, and any integrations. After a short call we send a written estimate, broken into phases if that suits your budget. Typical starting points are on our <a href="/pricing/" class="color-green-900">pricing page</a>.',
      },
      {
        type: 'faq',
        q: 'Are you based in Perth?',
        a: 'No. Build First Site is based in Melbourne and works with Perth businesses remotely. We say that plainly rather than implying a local office. You get a live staging link from the first week and calls scheduled for the Perth morning, and the price is lower than a local agency with premises to pay for.',
      },
      {
        type: 'faq',
        q: 'How long does a Perth website take to build?',
        a: 'Five to seven business days for a three to five page site, two to three weeks for up to ten pages, and four to six weeks for e-commerce. The biggest variable is how quickly you supply content — builds that run long are almost always waiting on copy or images, not development.',
      },
      {
        type: 'faq',
        q: 'Will my Perth business rank on Google?',
        a: 'We build SEO into the site rather than selling it separately — semantic HTML, structured data, local schema and Google Business Profile setup are all included. We cannot promise a specific ranking, and anyone who does is guessing. What we can promise is that the technical foundation will not be what holds you back.',
      },
      {
        type: 'faq',
        q: 'Do I own the website?',
        a: 'Completely. You get the source code, the repository and the hosting account in your name. You can move to another developer at any time and nothing breaks. Several Australian agencies build on their own CMS and hosting, which means leaving them requires a rebuild — that is rarely disclosed upfront.',
      },
    ],
  },
  {
    slug: 'web-design-adelaide',
    answer: "Build First Site designs and builds websites for Adelaide and South Australian businesses remotely, with a day-to-day contact in Australia. You work directly with the engineer who writes the code, see your homepage designed free before you pay, and own the source code. A three to five page site takes five to seven business days.",
    image: '/assets/imgs/page/landing/web-design-adelaide.webp',
    imageAlt: 'Adelaide skyline behind a local business website built for the Adelaide market',
    metaTitle: "Web Design Adelaide | Web Developer for SA Business",
    metaDescription: 'Web design Adelaide: modern Next.js websites, local SEO included, and you own the code. Written estimate after a short call.',
    eyebrow: 'ADELAIDE, SA',
    h1: "Web Design & Web Development Adelaide",
    lead: 'Web design for Adelaide businesses, built by the engineer who writes the code. Modern Next.js builds, local SEO included, and you own the source code outright.',
    priceTiers: [
      'starter',
      'business',
      'unlimited',
      'ecommerce',
      'application',
      'custom-software',
    ],
    schemaType: 'Service',
    breadcrumb: 'Web Design Adelaide',
    areaServed: {
      '@type': 'City',
      name: 'Adelaide',
      containedInPlace: { '@type': 'State', name: 'South Australia' },
    },
    geo: { region: 'AU-SA', placename: 'Adelaide', latitude: -34.9285, longitude: 138.6007 },
    related: [
      { href: '/web-design-melbourne/', label: 'Web design Melbourne' },
      { href: '/restaurant-website-design/', label: 'Restaurant websites' },
      { href: '/pricing/', label: 'All pricing' },
    ],
    body: [
      { type: 'h2', text: 'What a website costs in Adelaide in 2026' },
      {
        type: 'p',
        html: 'Adelaide agency pricing typically runs $2,500 to $6,000 for a business website — below the eastern capitals, but still variable depending on what is actually inside the quote. The cheaper end is usually a template with your logo dropped in, hosting you do not control, and SEO sold separately as a monthly retainer.',
      },
      { type: 'p', html: 'Every estimate is in writing before work starts. No surprises at handover.' },
      {
        type: 'p',
        html: 'A cheap website that nobody finds is not cheap — it is a smaller amount of money that produces nothing. We set out the real numbers in <a href="/how-much-does-a-website-cost-australia/" class="color-green-900">what a website costs in Australia</a>. The measure is not what you spend, it is what you get back.',
      },
      {
        type: 'p',
        html: 'Every project is different, so we do not quote off a price list. Tell us what you need, we talk it through on a short call, and you get a written estimate, broken into phases if that suits your budget. Typical starting points are on our <a href="/pricing/" class="color-green-900">pricing page</a>.',
      },
      { type: 'h2', text: 'Adelaide industries we build for' },
      {
        type: 'ul',
        items: [
          '<strong>Defence and AUKUS supply chain.</strong> Adelaide is home to the most significant defence shipbuilding program in Australian history. Suppliers and contractors need websites that read as professional to procurement teams, with credentials clearly visible.',
          '<strong>Health and allied health.</strong> Clinics, physiotherapy, psychology, dental and specialist practices needing accessible, bookable websites that comply with accessibility standards.',
          '<strong>Wine, food and agribusiness.</strong> Barossa Valley, McLaren Vale and Eden Valley producers selling cellar door, direct-to-consumer and export. Photography-forward builds with direct checkout.',
          '<strong>Trades and home services.</strong> Builders, plumbers, electricians and landscapers competing across the metro area from Salisbury to Marion to Glenelg.',
          '<strong>Professional services.</strong> Legal, accounting and consulting firms needing credibility with mid-market clients.',
        ],
      },
      { type: 'h2', text: 'Why Adelaide websites rank differently' },
      {
        type: 'p',
        html: 'Adelaide has less online competition than Sydney or Melbourne for most local search terms. Our <a href="/pricing/" class="color-green-900">published pricing</a> and <a href="/about/" class="color-green-900">how we work</a> are both stated plainly before you talk to anyone. A well-built site with proper local SEO — correct Google Business Profile, suburb-specific service pages, structured data — can rank on the first page within three to six months in most Adelaide business categories. The same effort in Sydney takes longer because you are competing against more established players.',
      },
      { type: 'p', html: 'The keyword "web design adelaide" alone receives 5,000 searches per month in Australia.' },
      { type: 'h2', text: 'Adelaide suburbs we work across' },
      {
        type: 'p',
        html: 'We work with businesses across <strong>Adelaide CBD, North Adelaide, Glenelg, Norwood, Prospect, Marion, Salisbury, Port Adelaide, Unley, Modbury, Mawson Lakes, Burnside, Tea Tree Gully, Morphett Vale and Mount Barker</strong> and the wider South Australia metro area. Remote delivery means your location within SA does not change what we can build or the price we charge.',
      },
      { type: 'h2', text: 'How we work with Adelaide businesses' },
      {
        type: 'p',
        html: 'We are based in Melbourne and work with Adelaide businesses remotely — we say that plainly rather than implying an Adelaide office. In practice it changes very little: you get a live staging link from the first week, calls whenever you want them.',
      },
      {
        type: 'p',
        html: 'Every project starts with a written scope. You approve the estimate, we build, you review on a live staging environment, and we launch. Post-launch support is included for the period stated in your estimate.',
      },
      { type: 'h2', text: 'Further reading' },
      {
        type: 'p',
        html: 'Also useful if you are comparing options: <a href="/pricing/" class="color-green-900">our pricing</a>, <a href="/web-design-perth/" class="color-green-900">web design Perth</a>, <a href="/small-business-website-checklist/" class="color-green-900">website checklist</a>.',
      },
      { type: 'h2', text: 'Adelaide web design questions' },
      {
        type: 'faq',
        q: 'How much does a website cost in Adelaide?',
        a: 'It depends on what you need: the number of pages, features such as bookings, payments or logins, and any integrations. After a short call we send a written estimate, broken into phases if that suits your budget. Typical starting points are on our <a href="/pricing/" class="color-green-900">pricing page</a>.',
      },
      {
        type: 'faq',
        q: 'Are you based in Adelaide?',
        a: 'No. Build First Site is based in Melbourne and works with Adelaide businesses remotely. We say that plainly rather than implying a local office. You get a live staging link from the first week and calls whenever you want them, and the price is lower than a local agency with premises to pay for.',
      },
      {
        type: 'faq',
        q: 'How long does an Adelaide website take to build?',
        a: 'Five to seven business days for a three to five page site, two to three weeks for up to ten pages, and four to six weeks for e-commerce. The biggest variable is how quickly you supply content — builds that run long are almost always waiting on copy or images, not development.',
      },
      {
        type: 'faq',
        q: 'Will my Adelaide business rank on Google?',
        a: 'We build SEO into the site rather than selling it separately — semantic HTML, structured data, local schema and Google Business Profile setup are all included. We cannot promise a specific ranking, and anyone who does is guessing. What we can promise is that the technical foundation will not be what holds you back.',
      },
      {
        type: 'faq',
        q: 'Do I own the website?',
        a: 'Completely. You get the source code, the repository and the hosting account in your name. You can move to another developer at any time and nothing breaks. Several Australian agencies build on their own CMS and hosting, which means leaving them requires a rebuild — that is rarely disclosed upfront.',
      },
    ],
  },
  {
    // MERGED 17 Oct 2026. This is now the single page for "how much does a
    // website cost (Australia)". /how-much-does-a-website-cost-australia/ and
    // /how-much-does-a-website-cost-australia/ were folded in and
    // 301 to here (next.config.mjs). GSC on 17 Oct: the topic had ~2,000
    // impressions split across 6 URLs, all at positions 73–90.
    // Market figures first, our own prices last (docs/COST-PAGE-DEEP-DIVE §5:
    // every page-one result reads like an independent market guide).
    // Our prices come from pricing.js via TIER — never type a figure here.
    slug: 'how-much-does-a-website-cost-australia',
    format: 'v2',
    heroImage: '/assets/imgs/page/landing/how-much-does-a-website-cost-australia-hero.png',
    answer: "A professional small business website in Australia usually costs $3,000 to $10,000 AUD from an agency, $500 to $3,000 from a freelancer, and $17 to $62 a month on a DIY builder. The fairest comparison is the five-year total: build price plus hosting, plans and changes.",
    takeaways: ["Quotes for the same brief range from about <b>$500 to $50,000</b>; who builds it moves the price most.", "Compare the <b>five-year total</b>, not the sticker price. Monthly fees often exceed the build cost.", "Hosting runs from <b>$0 to about $65 a month</b> depending on the platform.", "Check a quote for ownership, scope, SEO basics and support after launch before comparing numbers."],
    image: '/assets/imgs/page/landing/how-much-does-a-website-cost-australia.webp',
    imageAlt: "Illustration of a calculator, coins, a website on a laptop and a five-year cost chart",
    metaTitle: 'How Much Does a Website Cost in Australia? (2026 Guide)',
    metaDescription: 'What a website really costs in Australia in 2026: AUD ranges by provider and business type, the five-year total, hidden costs and quote red flags.',
    eyebrow: 'Australia · 2026 cost guide',
    h1: 'How much does a website cost in Australia?',
    lead: 'Short answer: most Australian cost guides put a professional small business website at $3,000 to $10,000 AUD, but real quotes for the same brief run from about $500 to $50,000. Who builds it moves the price more than the website itself does. Below are the ranges by provider and business type, what it costs over five years, and how to compare quotes fairly.',
    priceTiers: [],
    datePublished: '2026-08-08',
    lastUpdated: "2026-12-26",
    schemaType: 'Article',
    breadcrumb: 'How Much Does a Website Cost in Australia?',
    related: [
      { href: '/small-business-website-checklist/', label: 'Small business website checklist' },
      { href: '/website-hosting-cost-australia/', label: 'Website hosting costs' },
      { href: '/hire-website-builder/', label: 'Hire a website builder' },
      { href: '/pricing/', label: 'Our starting prices' },
    ],
    body: [
      { type: 'h2', text: 'Website cost in Australia at a glance (2026)', oneline: "the market ranges in one table, so you know where any quote sits." },
      {
        type: 'p',
        html: 'The biggest variable is not the website. It is who builds it. Here is the 2026 Australian market by provider type, in AUD.',
      },
      {
        type: 'table',
        headers: ['Who builds it', 'Typical AUD cost', 'What you usually get'],
        rows: [
          ['DIY platform (Wix, Squarespace)', `$0–$500 to set up, then $${PLATFORM_PRICES.wix.min}–$${PLATFORM_PRICES.wix.max} a month`, 'You do the work. The monthly fee never stops.'],
          ['Freelancer', '$500–$2,000 for a basic site', 'One person, quality varies. Up to $10,000 for complex builds.'],
          ['Small studio', '$3,000–$7,000+', 'Custom build, direct contact with the builder, less overhead.'],
          ['Full agency', '$10,000–$50,000+', 'Account management, formal process, a strategy layer.'],
        ],
      },
      { type: 'h2', text: 'Website cost by type of site', oneline: "a brochure site, an online store and a web app are priced very differently." },
      {
        type: 'table',
        headers: ['Type of site', 'Typical AUD cost', 'Typical timeline'],
        rows: [
          ['One-page site or landing page', '$500–$2,000', '1–2 weeks'],
          ['Small business website (5–10 pages)', '$3,000–$10,000', '2–4 weeks'],
          ['Online store (custom)', '$5,000–$20,000', '4–8 weeks'],
          ['Web app, portal or booking system', '$8,000+', '6–12 weeks'],
        ],
      },
      {
        type: 'p',
        html: 'These are market ranges from freelancers, studios and agencies, not our prices. Ours are further down, under <a href="#where-we-sit" class="color-green-900">where we sit</a>.',
      },
      { type: 'h2', text: 'What a website costs by business type', oneline: "typical ranges for tradies, clinics, cafes and other common businesses." },
      {
        type: 'table',
        headers: ['Business type', 'Typical AUD cost', 'What drives it'],
        rows: [
          ['Tradie (plumber, electrician, builder)', '$1,500–$4,000', 'Local SEO, quote form, service-area pages, click-to-call. See <a href="/tradie-website-design/" class="color-green-900">tradie website design</a>.'],
          ['Café or restaurant', '$2,500–$6,000', 'Menu, bookings, photos, opening hours'],
          ['Professional services (accountant, lawyer, consultant)', '$3,000–$7,000', 'Several service pages, trust signals, lead forms'],
          ['Health clinic or dental practice', '$3,000–$8,000', 'Online booking, accessibility, advertising rules. See <a href="/dental-website-design/" class="color-green-900">dental website design</a>.'],
          ['Real estate', '$5,000–$12,000', 'Listings, search and filters, CRM integration'],
          ['Retail and e-commerce', '$5,000–$15,000', 'Cart, checkout, inventory, shipping, admin'],
          ['Startup or SaaS web app', '$8,000+', 'Accounts, billing, dashboards, custom features'],
        ],
      },
      {
        type: 'p',
        html: 'A tradie who mainly needs to be found on Google and take quote requests sits at the lower end. A retailer selling 200 products with live stock levels sits much higher, because there is more to build and test.',
      },
      { type: 'h2', text: 'Why the same brief gets quotes ten times apart', oneline: "overheads, platform and process explain most of the gap, not quality." },
      {
        type: 'p',
        html: 'Send an identical five-page brief to six Australian providers and you will get numbers between roughly $900 and $12,000. That is not because five of them are lying. "A website" describes an outcome, not a scope of work. Four things drive the difference.',
      },
      { type: 'h3', text: '1. Who is doing the building' },
      {
        type: 'p',
        html: 'This is the largest single factor, and it has little to do with the code. A $12,000 agency quote is not twelve thousand dollars of development. As an illustration, it often breaks down something like this:',
      },
      {
        type: 'table',
        headers: ['Line item (illustrative)', 'Roughly', 'Do you benefit?'],
        rows: [
          ['Design and development', '$2,000–$3,000', 'Yes, this is the website'],
          ['Account and project management', '$2,000–$3,000', 'Sometimes, on complex projects'],
          ['Sales, proposal and discovery time', '$1,500–$2,500', 'No, it pays for the pitch'],
          ['Office, tools and overhead', '$2,000–$3,000', 'No'],
          ['Margin', '$1,500–$2,500', 'No'],
        ],
      },
      {
        type: 'p',
        html: 'None of that is dishonest. An agency with a city office and salaried staff has those costs and has to recover them. But when you compare a $12,000 quote with a $3,000 one, you are often comparing similar amounts of actual building.',
      },
      { type: 'h3', text: '2. Custom design or a template' },
      {
        type: 'p',
        html: 'A template build is a theme with your logo and colours dropped in. It is quick and cheap, and it looks like thousands of other businesses on the same theme. A custom design is drawn for your business. The gap is usually $1,000 to $3,000, and many quotes do not say which one you are getting. Ask.',
      },
      { type: 'h3', text: '3. Page count and features' },
      {
        type: 'p',
        html: 'More pages is more work. Features are where quotes grow: online booking, a customer login, payments or a CRM connection each add real engineering. A five-page brochure site and a five-page site with online booking are different projects.',
      },
      { type: 'h3', text: '4. Whether SEO is included' },
      {
        type: 'p',
        html: 'A site built without clean structure, structured data, sensible URLs and fast loading has to be fixed later, and fixing is dearer than building it right. Some quotes include this. Many do not, then sell it back to you as a monthly retainer.',
      },
      { type: 'h2', text: 'The number nobody quotes: the five-year total', oneline: "add hosting, plans and changes to the build price to compare fairly." },
      {
        type: 'p',
        html: 'Comparing build prices is comparing the deposit, not the mortgage. Here is what the same small business site costs over five years on each route.',
      },
      {
        type: 'table',
        headers: ['Route', 'Build', 'Ongoing over 5 years', 'Five-year total'],
        rows: [
          ['Wix or Squarespace, self-built', '$0–$500', `$${(PLATFORM_PRICES.wix.min * 60).toLocaleString('en-AU')}–$${(PLATFORM_PRICES.wix.max * 60).toLocaleString('en-AU')} platform fees`, `$${(PLATFORM_PRICES.wix.min * 60).toLocaleString('en-AU')}–$${(PLATFORM_PRICES.wix.max * 60 + 500).toLocaleString('en-AU')}`],
          ['Freelancer, template build', '$500–$2,000', '$1,200–$4,000 hosting and fixes', '$1,700–$6,000'],
          ['WordPress agency build', '$2,000–$4,000', '$4,700–$14,100 hosting, plugins, maintenance', '$6,700–$18,100'],
          ['Full agency, custom', '$10,000–$50,000', '$6,000–$30,000 retainer', '$16,000–$80,000'],
          ['Small studio, custom, you own the code', '$3,000–$7,000', '$100–$15,000 domain, hosting, optional care', '$3,100–$22,000'],
        ],
      },
      {
        type: 'p',
        html: 'Two things stand out. The DIY route is cheapest in cash, but you own nothing at the end and the fee never stops. And WordPress, often chosen because it seems economical, is frequently the second most expensive route over five years once plugin licences and security maintenance are counted. <a href="/wordpress-vs-custom-website/" class="color-green-900">WordPress vs a custom website</a> goes through that in detail.',
      },
      { type: 'h2', text: 'Website hosting costs in Australia: $0 to about $65 a month', oneline: "what each hosting option costs and which plans allow business use." },
      {
        type: 'p',
        html: 'Hosting is the ongoing cost of keeping the site live, and it depends mostly on what the site is built with.',
      },
      {
        type: 'table',
        headers: ['If your site is…', 'Monthly (AUD)'],
        rows: [
          ['A static or Next.js build on a free plan that allows business use', '$0'],
          ['The same build on a paid plan (for example Vercel Pro)', 'about $30 (US$20)'],
          ['WordPress on Australian hosting', `$${PLATFORM_PRICES.ventraip.min}–$${PLATFORM_PRICES.siteground.max}`],
          ['On Wix, Squarespace or Shopify', `$${PLATFORM_PRICES.squarespace.min}–$${PLATFORM_PRICES.shopify.max}`],
        ],
      },
      {
        type: 'p',
        html: 'One catch worth knowing: free plans are not all equal. Vercel\'s free Hobby plan is for personal, non-commercial projects, so a business site on Vercel needs the Pro plan. Cloudflare Pages is a common free option for static business sites. Also watch introductory hosting rates that renew at several times the price. <a href="/website-hosting-cost-australia/" class="color-green-900">What website hosting actually costs</a> has the platform-by-platform figures and renewal prices.',
      },
      { type: 'h2', text: 'The costs most guides leave out', oneline: "domain, copywriting, photos, integrations and your own time." },
      {
        type: 'ul',
        items: [
          '<strong>Domain name.</strong> About $15–$30 a year for a .com.au.',
          '<strong>Copywriting and photos.</strong> If you supply them, you save. If the provider writes them, you pay for it.',
          '<strong>Business email.</strong> Google Workspace or Microsoft 365, charged per person per month.',
          '<strong>Paid plugins and apps.</strong> Common on WordPress and Shopify, often billed yearly.',
          '<strong>Changes after launch.</strong> Ask what a small edit costs before you sign, and whether you can make it yourself.',
        ],
      },
      { type: 'h2', text: 'What you should be paying for at any price', oneline: "the minimum every quote should include, whatever it costs." },
      {
        type: 'p',
        html: 'These are not extras. If a quote treats them as add-ons, that tells you something about the quote.',
      },
      {
        type: 'ul',
        items: [
          '<strong>Mobile-first build.</strong> Most Australian visits are on phones. A desktop design squashed down later is built for the minority of your visitors.',
          '<strong>Technical SEO.</strong> Clean structure, structured data, titles, sitemap. Built in, not bolted on.',
          '<strong>Fast loading.</strong> Ask for a PageSpeed score on a site they have already built.',
          '<strong>A way to edit your own content.</strong> Paying a developer to change a phone number is a bad deal for everyone.',
          '<strong>Analytics and Search Console set up.</strong> Otherwise you cannot tell whether any of it worked.',
          '<strong>Ownership of the code and accounts.</strong> Repository, domain and hosting in your name.',
        ],
      },
      { type: 'h2', text: 'One-off payment or monthly plan?', oneline: "paying once usually costs less over five years; monthly spreads the cash." },
      {
        type: 'p',
        html: '<strong>One-off (best for most businesses).</strong> You pay for the build, own the site outright, and only pay small ongoing costs for a domain and hosting. You are never trapped.',
      },
      {
        type: 'p',
        html: '<strong>Monthly website plans ($50–$200 a month).</strong> Low upfront cost and someone maintains it for you, but often you never own the site. Over three years, $100 a month is $3,600, which is often more than a custom build would have cost. Always ask: <em>"If I stop paying, do I keep my website and my domain?"</em>',
      },
      { type: 'h2', text: 'Red flags when comparing website quotes', oneline: "warning signs that a cheap quote will cost more later." },
      {
        type: 'ul',
        items: [
          '<strong>No written scope.</strong> If the quote does not list pages, features and what is excluded, you cannot compare it with anything.',
          '<strong>Hourly billing with no cap.</strong> You carry all the risk of their estimate being wrong.',
          '<strong>Nothing about who owns the code.</strong> Ask directly. If the answer is vague, assume you do not.',
          '<strong>A monthly fee that is required, not optional.</strong> Check what happens to the site if you stop paying. Some go offline.',
          '<strong>No mention of mobile, speed or SEO.</strong> If it is not in the quote, it is not being done.',
          '<strong>No preview until the end.</strong> You should be able to see progress on a staging link.',
        ],
      },
      { type: 'h2', text: 'How to compare quotes fairly', oneline: "put every quote on the same scope and the same five-year horizon." },
      {
        type: 'p',
        html: 'Send every provider the same brief and ask each one these five questions. The answers make a $3,000 quote and a $12,000 quote comparable.',
      },
      {
        type: 'ol',
        items: [
          'Is the design custom or based on a template?',
          'What are the total costs in year one and year two, including hosting?',
          'Who owns the code, the domain and the hosting account at the end?',
          'What exactly is included for SEO?',
          'Who actually writes the code, and where are they based?',
        ],
      },
      {
        type: 'p',
        html: 'The last one matters more than people expect. Plenty of quotes that present as local are built offshore. That can work well. The problem is when it is not disclosed and you pay a local premium for it. Our <a href="/freelancer-vs-web-design-agency/" class="color-green-900">freelancer vs agency comparison</a> goes further, and the <a href="/small-business-website-checklist/" class="color-green-900">small business website checklist</a> is a neutral way to check any provider, including us.',
      },
      { type: 'h2', text: 'So what should a small business spend?', oneline: "a practical budget by stage of business." },
      {
        type: 'table',
        headers: ['Situation', 'Sensible AUD range'],
        rows: [
          ['Brand new, testing whether the business works', '$500–$1,500'],
          ['Established, the website is a real lead source', '$1,900–$6,000'],
          ['Several locations or services', '$3,500–$10,000'],
          ['Selling online', '$4,500–$20,000'],
          ['Booking, portal or customer login needed', '$4,500–$25,000'],
        ],
      },
      {
        type: 'p',
        html: 'Spending $15,000 on a site for a business turning over $200,000 is hard to justify. So is spending $500 on a site that is meant to be your main sales channel. Match the spend to what the site has to do.',
      },
      { type: 'h2', text: 'Where we sit, disclosed', oneline: "our own starting prices, so you can compare them with the market." },
      {
        type: 'p',
        html: `Since this is our site, here are our own starting points, in AUD: <strong>${TIER.starter.priceLabel}</strong> for ${TIER.starter.includes[0]}, <strong>${TIER.business.priceLabel}</strong> for ${TIER.business.includes[0].toLowerCase()}, <strong>${TIER.unlimited.priceLabel}</strong> for ${TIER.unlimited.includes[0].replace(', no cap', '')}, and from <strong>${TIER.ecommerce.priceLabel}</strong> for an online store or web app. Most projects land in the ${TYPICAL_RANGE.label} range. Starter and up can be paid in ${TIER.starter.payments} instalments.`,
      },
      {
        type: 'p',
        html: `We do not quote off a price list. Tell us what you need, we talk it through on a short call, and you get a written estimate, broken into phases if that suits your budget. Care is optional at ${CARE_PLAN.priceLabel} a month, or ${RETAINER.priceLabel} a month with ongoing SEO. You own the code from day one. You deal directly with the engineer who writes it, who is based in India, and your day-to-day contact is in Australia. All packages side by side are on the <a href="/pricing/" class="color-green-900">pricing page</a>.`,
      },
      { type: 'h2', text: 'Common questions about website costs in Australia' },
      {
        type: 'faq',
        q: 'How much does a website cost in Australia in 2026?',
        a: 'Most Australian guides put a professional small business website at $3,000 to $10,000 AUD. The full range runs from about $500 for a DIY or basic freelancer site to $50,000 or more from a full agency. A one-page site is usually $500 to $2,000, and a custom online store $5,000 to $20,000.',
      },
      {
        type: 'faq',
        q: 'What is the average cost of website design for a small business in Australia?',
        a: 'For a 5 to 10 page professional site, $5,000 to $15,000 is the usual band from an Australian agency, and $3,000 to $7,000 from a small studio. Who builds it moves the number more than the website does, because agency quotes include account management, sales time, office costs and margin.',
      },
      {
        type: 'faq',
        q: 'How much is a landing page in Australia?',
        a: 'A single landing page typically costs $500 to $2,000 AUD from a freelancer or small studio, and more from an agency. The price depends on whether the design is custom, whether copywriting is included, and what the page connects to, such as a booking system or CRM.',
      },
      {
        type: 'faq',
        q: 'How much does an e-commerce website cost in Australia?',
        a: `A custom online store usually costs $5,000 to $20,000 AUD depending on the number of products, payment options and integrations. Shopify plans run about $${PLATFORM_PRICES.shopify.min} to $${PLATFORM_PRICES.shopify.max} AUD a month, with transaction fees on top unless you use Shopify Payments. A custom store you own has no platform fee beyond hosting.`,
      },
      {
        type: 'faq',
        q: 'How much does it cost to host a website in Australia?',
        a: 'From $0 to about $65 AUD a month. A static or Next.js business site can run on a free plan that allows commercial use, such as Cloudflare Pages. Vercel\'s free plan is for non-commercial projects, so a business site there needs Pro at US$20 a month. WordPress hosting is roughly $9 to $65 a month, and platforms like Wix and Shopify include hosting in their monthly fee.',
      },
      {
        type: 'faq',
        q: 'Why are website quotes so different for the same brief?',
        a: 'Mostly overhead rather than work. A large agency quote includes account management, sales and discovery time, office costs and margin, which together often exceed the design and development. Custom versus template design, features such as booking or payments, and whether SEO is included explain most of the rest.',
      },
      {
        type: 'faq',
        q: 'Is it cheaper to use Wix or hire a web developer?',
        a: `Wix is cheaper upfront, at about $${PLATFORM_PRICES.wix.min} to $${PLATFORM_PRICES.wix.max} AUD a month, but the fee never stops and you never own the site. Over five years that is $${(PLATFORM_PRICES.wix.min * 60).toLocaleString('en-AU')} to $${(PLATFORM_PRICES.wix.max * 60).toLocaleString('en-AU')} in fees alone. A custom site costs more upfront, you own it, and it usually performs better in search, so the five-year cost is often comparable.`,
      },
      {
        type: 'faq',
        q: 'Do I need to pay monthly for a website?',
        a: 'No, though many arrangements are set up that way. A custom build with code you own can run on low-cost or free hosting with no platform fee. Wix and Squarespace charge every month and the site stops working if you stop paying. Always check what happens to the site when payments end.',
      },
      {
        type: 'faq',
        q: 'How much does Build First Site charge?',
        a: `Our starting points are ${TIER.starter.priceLabel} for 3 to 5 pages, ${TIER.business.priceLabel} for up to 10 pages, ${TIER.unlimited.priceLabel} for 10 or more, and from ${TIER.ecommerce.priceLabel} for an online store or web app. Every project is different, so we give a written estimate after a short call, broken into phases if that helps. Full details are on our pricing page.`,
      },
    ],
    showPrices: true,
  },
  {
    slug: 'wix-vs-custom-website',
    answer: "Use Wix if you are testing an idea on a small budget and do not need Google traffic yet. Choose a custom website if your business depends on ranking and enquiries. Wix costs about $20–30 AUD a month, or $1,200–$1,800 over five years; a custom Business site is a one-off from $1,500, and you own the code.",
    image: '/assets/imgs/page/landing/wix-vs-custom-website.webp',
    imageAlt: 'Wix locked template compared with an open custom website build',
    metaTitle: 'Wix vs Custom Website Australia | 5-Year Cost',
    metaDescription: 'Wix vs custom website Australia 2026 — real AUD cost over 5 years, SEO comparison, speed, and code ownership. No platform bias, no upsell.',
    eyebrow: 'Guide · Australia · 2026',
    h1: 'Wix vs Custom Website Australia (2026) — The Honest Comparison',
    lead: 'The honest answer is: it depends on your stage. This guide breaks down the real AUD cost over five years, SEO performance, and long-term trade-offs of Wix vs a custom-built website — so you can decide without a sales pitch.',
    priceTiers: [],
    lastUpdated: '2026-12-08',
    schemaType: 'Article',
    breadcrumb: 'Wix vs Custom Website',
    related: [
      { href: '/how-much-does-a-website-cost-australia/', label: 'Website cost guide' },
      { href: '/how-long-does-it-take-to-build-a-website/', label: 'How long a website takes' },
      { href: '/hire-website-builder/', label: 'Hire a website builder' },
    ],
    body: [
      { type: 'h2', text: 'The short answer' },
      {
        type: 'p',
        html: '<strong>Use Wix if:</strong> you are testing an idea with no confirmed customers yet, your site is purely informational with no SEO goals, you genuinely enjoy building and maintaining it yourself, or you have under $499 to spend on anything digital right now.',
      },
      {
        type: 'p',
        html: '<strong>Use a custom website if:</strong> you want to rank on Google and get organic traffic, you are running a business that depends on your website, you want to own your code rather than rent a platform, or you have been on Wix for 6+ months and it has not grown.',
      },
      { type: 'h2', text: 'The real cost over 5 years' },
      { type: 'p', html: 'Wix looks cheap until you do the maths. Here is a straight comparison.' },
      {
        type: 'table',
        headers: [
          '',
          'Wix Business Plan',
          'Squarespace Business',
          'Custom (Build First Site)',
        ],
        rows: [
          [
            'Upfront cost',
            '$0',
            '$0',
            '$1,500 AUD',
          ],
          [
            'Monthly fee',
            '~$28 AUD/mo',
            '~$35 AUD/mo',
            '$0/mo (free hosting plan)',
          ],
          [
            'Cost at 1 year',
            '$336',
            '$420',
            '$1,500',
          ],
          [
            'Cost at 3 years',
            '$1,008',
            '$1,260',
            '$1,500',
          ],
          [
            'Cost at 5 years',
            '$1,680',
            '$2,100',
            '$1,500 ← cheaper than both',
          ],
          [
            'E-commerce transaction fee',
            'Up to 2.9% + $0.30',
            'Up to 3% platform fee',
            'Stripe only: ~1.7% + $0.30',
          ],
          [
            'Code ownership',
            'None — Wix owns it',
            'None — Squarespace owns it',
            'Full GitHub repo',
          ],
        ],
      },
      {
        type: 'p',
        html: '<strong>The bottom line:</strong> a custom business website from $1,500 AUD breaks even with <a href="/squarespace-vs-custom-website/" class="color-green-900">Squarespace</a> in year 4 and with Wix in year 5. A smaller Starter site from $499 AUD is cheaper than Wix within 2 years — and you own the code. If you are on Wix right now and you have been paying for 18+ months, you have probably already spent enough to have a better custom site.',
      },
      { type: 'h2', text: 'SEO: where Wix really falls behind' },
      { type: 'p', html: 'Page speed is a confirmed Google ranking factor. Here is how the platforms compare on real speed tests.' },
      {
        type: 'table',
        headers: [
          '',
          'Wix',
          'Squarespace',
          'Custom (Next.js)',
        ],
        rows: [
          [
            'Mobile speed score',
            '40–65',
            '55–70',
            '90–100',
          ],
          [
            'JavaScript rendering',
            'Client-side only — Google struggles',
            'Mixed',
            'Server-side rendered — Google indexes it directly',
          ],
          [
            'Schema markup',
            'Limited, no custom JSON-LD',
            'Limited',
            'Full custom schema — FAQPage, LocalBusiness, Article etc.',
          ],
          [
            'Sitemap control',
            'Auto-generated, limited control',
            'Auto-generated',
            'Full control',
          ],
          [
            'URL structure',
            'Often messy — hard to customise',
            'Decent',
            'Fully controlled',
          ],
        ],
      },
      {
        type: 'p',
        html: 'Google confirmed in 2021 that page speed is a ranking factor (<a href="/blog/wordpress-vs-nextjs-speed-australia/" class="color-green-900">Core Web Vitals</a>). A site scoring 40 on mobile is penalised in rankings compared to a site scoring 95. Wix has improved over the years, but it is still significantly behind well-built custom sites.',
      },
      { type: 'h2', text: 'When Wix actually makes sense' },
      { type: 'p', html: 'Wix is not always the wrong choice. Here is when it genuinely works.' },
      {
        type: 'ul',
        items: [
          '<strong>You are validating a business idea.</strong> If you have not confirmed anyone will pay you yet, spend $0 on Wix\'s free tier and test your idea. Don\'t invest in a custom site until you have customers. Once you do — upgrade.',
          '<strong>You need something live in 48 hours.</strong> Custom websites take 2–6 weeks. If you need something before an event or media appearance and you are comfortable maintaining it, Wix is fine short-term. Plan the migration to custom within 3–6 months.',
          '<strong>You are a hobbyist or personal project.</strong> For personal portfolios, hobby blogs, and non-commercial projects where SEO doesn\'t matter much, Wix or Squarespace are totally fine. Custom websites are built for businesses that depend on their site to get clients.',
        ],
      },
      { type: 'h2', text: 'Design, flexibility and features' },
      {
        type: 'table',
        headers: [
          '',
          'Wix / Squarespace',
          'Custom website',
        ],
        rows: [
          [
            'Design',
            'Template-based. You can modify within limits.',
            'Fully custom — built for your brand, not a template',
          ],
          [
            'Custom features',
            'Limited to what the platform offers (or expensive apps)',
            'Anything — AI features, custom databases, integrations',
          ],
          [
            'Third-party integrations',
            'App marketplace — but some cost extra monthly',
            'Direct API integrations — Stripe, OpenAI, Zapier, CRMs',
          ],
          [
            'Scalability',
            'Hit the ceiling fast — you will outgrow it',
            'Grows with your business — add features anytime',
          ],
          [
            'If you leave the platform',
            'Start over — no export, no code',
            'Take your code anywhere — no rebuild needed',
          ],
        ],
      },
      { type: 'h2', text: 'The real question to ask yourself' },
      { type: 'p', html: 'Not "Wix or custom?" — but this: <strong>what is my website supposed to do for my business?</strong>' },
      {
        type: 'p',
        html: 'If the answer is "rank on Google and get me customers" — a custom website will do this significantly better than Wix. If the answer is "I just need something so people can look me up" — Wix is fine.',
      },
      {
        type: 'p',
        html: 'Most businesses that have been on Wix for 12+ months have a website that ranks for nothing, converts few visitors, and costs them more per year than a Build First Site landing page. The honest move is to switch — and we can do it from $499 AUD.',
      },
      { type: 'h2', text: 'Further reading' },
      {
        type: 'p',
        html: 'The other platform comparisons: <a href="/wordpress-vs-custom-website/" class="color-green-900">WordPress vs custom</a>, <a href="/webflow-vs-custom-website/" class="color-green-900">Webflow vs custom</a>.',
      },
      { type: 'h2', text: 'Common questions' },
      {
        type: 'faq',
        q: 'Is Wix good enough for a small business website?',
        a: 'For a new business testing an idea? Possibly. For an established business that wants Google traffic and customers from their website? No — Wix\'s slow speed and limited SEO control will hold you back. A custom website built with Next.js will outrank a Wix site on the same keywords almost every time.',
      },
      {
        type: 'faq',
        q: 'Is Wix cheaper than a custom website?',
        a: 'Short term, yes. Wix starts at around $20–30 AUD/month. But over 5 years, that is $1,200–$1,800 — plus the cost of any apps or upgrades. A custom website from Build First Site starts at $499 AUD (a 3–5 page Starter site) or $1,500 AUD (a Business site of up to 10 pages) with zero ongoing monthly fees. After 2–3 years, a custom site is typically cheaper.',
      },
      {
        type: 'faq',
        q: 'Does Wix rank on Google as well as a custom website?',
        a: 'No. Wix sites typically score 40–65 on Google\'s mobile speed test (PageSpeed Insights). A custom-built Next.js website typically scores 90–100. Page speed is a confirmed Google ranking factor. Wix has also historically had issues with JavaScript rendering that makes pages harder for Google to index fully.',
      },
      {
        type: 'faq',
        q: 'Is Squarespace better than Wix for SEO?',
        a: 'Squarespace has slightly better mobile speed scores than Wix, but both trail well-built custom websites significantly. Neither gives you full control over schema markup, URL structure, or server-side rendering — all of which matter for ranking.',
      },
      {
        type: 'faq',
        q: 'Can I switch from Wix to a custom website later?',
        a: 'Yes, but you can\'t export your Wix content easily — Wix locks your content to their platform. You\'ll need to rebuild the pages from scratch. The sooner you move, the less content there is to migrate. We help businesses migrate from Wix to custom websites regularly.',
      },
    ],
    showPrices: true,
  },
  {
    slug: 'small-business-website-checklist',
    format: 'v2',
    heroImage: '/assets/imgs/page/landing/small-business-website-checklist-hero.png',
    answer: "Before a small business website goes live, check seven areas: domain and hosting, the must-have pages, mobile design, SEO basics, speed, legal pages and analytics. This 27-point checklist covers each one, with what to check and why it matters.",
    takeaways: ["Seven areas, <b>27 checks</b>: domain, pages, design, SEO, speed, legal and analytics.", "Most launch problems are <b>missing basics</b>: page titles, a privacy policy, analytics, or slow mobile pages.", "Test everything <b>on a phone</b>; that is where most Australian visitors are.", "Tick it off yourself, or have us build a site that passes every item."],
    image: '/assets/imgs/page/landing/small-business-website-checklist.webp',
    imageAlt: "Illustration of a checklist with ticked boxes beside a website, with icons for domain, security, speed, SEO and analytics",
    metaTitle: 'Small Business Website Checklist (Australia 2026)',
    metaDescription: 'The complete small business website checklist for 2026 — 27 things every business site needs before launch, from domain to analytics.',
    eyebrow: 'Free Guide · Australia 2026',
    h1: 'Small business website checklist (27 things)',
    lead: 'Everything your small business website needs before it goes live — from domain and hosting through to SEO, speed, legal pages, and analytics. Work through each section and you will have a site that actually works for your business.',
    priceTiers: [],
    lastUpdated: '2026-12-08',
    schemaType: 'Article',
    breadcrumb: 'Small Business Website Checklist',
    related: [
      { href: '/guides/seo-for-small-business-australia/', label: 'SEO for small business guide' },
      { href: '/how-much-does-a-website-cost-australia/', label: 'Website cost guide' },
      { href: '/hire-website-builder/', label: 'Hire a website builder' },
      { href: '/pricing/', label: 'All pricing' },
    ],
    body: [
      { type: 'h2', text: 'What a small business website needs to do', oneline: "get found on Google, answer buyers' questions, and turn visits into calls or enquiries." },
      { type: 'p', html: 'A small business website has three jobs: show up when local customers search for what you do, answer the questions they have before they buy, and make it easy to call, book or send an enquiry. Everything on the checklist below supports one of those jobs. If you are still deciding what to spend, start with our <a href="/how-much-does-a-website-cost-australia/" class="color-green-900">website cost guide</a>; if you already have a site that is not working, see <a href="/small-business-website-redesign/" class="color-green-900">small business website redesign</a>.' },
      { type: 'h2', text: '1. Domain & hosting', oneline: "own your domain, use HTTPS, and pick hosting that allows business use." },
      { type: 'p', html: 'Your foundation. Get these right before anything else.' },
      { type: 'h3', text: 'Custom domain name registered' },
      {
        type: 'p',
        html: 'Buy <code>.com.au</code> for Australian businesses (signals local trust to Google), plus the <code>.com</code> version. Costs $15–30/year from Namecheap, GoDaddy, or VentraIP. Avoid free subdomains like <code>yourbusiness.wixsite.com</code> — they look unprofessional and hurt SEO.',
      },
      { type: 'h3', text: 'Hosting chosen and configured' },
      {
        type: 'p',
        html: 'For custom-built sites: Vercel is free and fast (recommended). For <a href="/wordpress-vs-custom-website/" class="color-green-900">WordPress</a>: Siteground or Kinsta. For e-commerce: hosting is usually bundled in your build. See our <a href="/how-much-does-a-website-cost-australia/" class="color-green-900">hosting costs guide</a> for full pricing.',
      },
      { type: 'h3', text: 'SSL certificate active (HTTPS padlock)' },
      {
        type: 'p',
        html: 'Google marks HTTP sites as "Not Secure" and ranks them lower. Vercel, Netlify, and most modern hosts provide free SSL automatically. Check that your site loads without warnings.',
      },
      { type: 'h3', text: 'Professional email address set up' },
      {
        type: 'p',
        html: '<code>hello@yourbusiness.com.au</code> looks far more credible than <code>yourbusiness@gmail.com</code>. Google Workspace costs around $9/month. Zoho Mail is free for one domain.',
      },
      { type: 'h2', text: '2. Must-have pages', oneline: "home, services, about, contact and the pages that answer buyer questions." },
      { type: 'p', html: 'Every small business website needs these pages — missing any of them costs you leads.' },
      { type: 'h3', text: 'Homepage with a clear value proposition' },
      {
        type: 'p',
        html: 'Your homepage should answer three questions within 3 seconds: What do you do? Who is it for? How do they get started? If a visitor has to scroll to find out what your business does, you will lose them.',
      },
      { type: 'h3', text: 'About page (builds trust)' },
      {
        type: 'p',
        html: 'The About page is often the second most-visited page on small business sites. Include who you are, how long you have been in business, why clients choose you, and a photo. Faceless businesses convert poorly.',
      },
      { type: 'h3', text: 'Services or products page with pricing' },
      {
        type: 'p',
        html: 'List what you offer clearly. Even a "prices from $X" range helps — hiding prices makes visitors bounce to find a competitor who shows them. Each service should have its own section (or page) for SEO.',
      },
      { type: 'h3', text: 'Contact page with multiple contact methods' },
      {
        type: 'p',
        html: 'Phone, email, contact form, and address (even if service-area only). Include your operating hours. A Google Maps embed helps for local SEO. Make your Contact page easy to find — in the main nav and footer.',
      },
      { type: 'h3', text: 'Testimonials or case studies' },
      {
        type: 'p',
        html: 'Social proof is one of the highest-converting elements on any website. 3–5 genuine client quotes with names and business names outperform generic reviews.',
      },
      { type: 'h3', text: 'FAQ page' },
      {
        type: 'p',
        html: 'Answers common objections before the visitor has to ask. Also earns a "People Also Ask" rich result in Google when properly marked up with FAQPage schema — free real estate in search results.',
      },
      { type: 'h2', text: '3. Design & mobile', oneline: "readable, fast and easy to tap on a phone." },
      { type: 'p', html: 'Over 60% of Australian small business web traffic is mobile. If your site breaks on a phone, you are losing more than half your visitors.' },
      { type: 'h3', text: 'Fully mobile-responsive design' },
      {
        type: 'p',
        html: 'Test on iPhone and Android. Buttons need to be at least 44px tall. Text must be readable without zooming. Navigation should collapse into a hamburger menu on small screens.',
      },
      { type: 'h3', text: 'Clear call-to-action on every page' },
      {
        type: 'p',
        html: 'Every page should tell visitors what to do next: "Book a Call", "Get a Quote", "Shop Now". One primary CTA per page. Don\'t make visitors guess what the next step is.',
      },
      { type: 'h3', text: 'Working contact form (and it sends emails)' },
      {
        type: 'p',
        html: 'Test your contact form from a different email address. Check that submissions arrive in your inbox and not spam. Many sites have broken forms and their owners have no idea.',
      },
      { type: 'h3', text: 'High-quality images (optimised for web)' },
      {
        type: 'p',
        html: 'Images over 500KB slow your site down. Use WebP format. Compress images with Squoosh or TinyPNG before uploading. Every image needs descriptive alt text for SEO and accessibility.',
      },
      { type: 'h2', text: '4. SEO basics', oneline: "titles, descriptions, headings, structured data and a sitemap." },
      { type: 'p', html: 'You don\'t need to be an SEO expert. These basics ensure Google can find and understand your site.' },
      { type: 'h3', text: 'Unique title tags on every page' },
      {
        type: 'p',
        html: 'Each page needs a unique title tag (50–60 characters) that includes your target keyword. Example: "Plumber in Parramatta | 24h Emergency Service | Sydney Pipes Co".',
      },
      { type: 'h3', text: 'Meta descriptions written for every page' },
      {
        type: 'p',
        html: '150–160 characters. Include the primary keyword and a clear reason to click. Google doesn\'t always use your meta description, but when it does, it\'s what drives CTR from search results.',
      },
      { type: 'h3', text: 'One H1 heading per page' },
      {
        type: 'p',
        html: 'Each page should have exactly one H1 — the main heading. It should include your primary keyword naturally. Use H2s for subheadings and H3s for sub-subheadings.',
      },
      { type: 'h3', text: 'XML sitemap submitted to Google Search Console' },
      {
        type: 'p',
        html: 'A sitemap tells Google every page on your site. Submit it in Google Search Console under Sitemaps. Without this, Google might take weeks to find new pages.',
      },
      { type: 'h3', text: 'Google Business Profile set up' },
      {
        type: 'p',
        html: 'Free from Google. Even service-area businesses (no shopfront) should have one. It\'s what makes you appear in Google Maps and the local 3-pack in search results. Get 5+ reviews and your visibility jumps significantly.',
      },
      { type: 'h3', text: 'robots.txt and canonical tags correct' },
      {
        type: 'p',
        html: 'Make sure robots.txt isn\'t accidentally blocking Google. Every page should have a self-referencing canonical tag to prevent duplicate content issues.',
      },
      { type: 'h2', text: '5. Speed & performance', oneline: "pass Core Web Vitals; slow pages lose visitors and rankings." },
      { type: 'p', html: 'Google uses page speed as a ranking signal. A 1-second delay in load time reduces conversions by around 7%.' },
      { type: 'h3', text: 'Google PageSpeed score above 80 on mobile' },
      {
        type: 'p',
        html: 'Test at pagespeed.web.dev. Mobile score matters more than desktop. The biggest wins: compress images, remove unused CSS/JS, enable text compression.',
      },
      { type: 'h3', text: 'Core Web Vitals passing (LCP, CLS, INP)' },
      {
        type: 'p',
        html: 'Google\'s official performance metrics. LCP (largest content loads fast), CLS (no layout shifts), INP (responsive to user input). Check in Google Search Console under Experience → <a href="/blog/wordpress-vs-nextjs-speed-australia/" class="color-green-900">Core Web Vitals</a>.',
      },
      { type: 'h3', text: 'All images use a modern format (WebP) and have dimensions set' },
      {
        type: 'p',
        html: 'WebP images are 25–35% smaller than JPEGs at the same quality. Setting explicit width/height on images prevents layout shifts (improves CLS score).',
      },
      { type: 'h2', text: '6. Legal pages', oneline: "a privacy policy and terms, so customers know how you handle their details." },
      { type: 'p', html: 'Whether the law requires them depends on your business, but every site that collects enquiries, sign-ups or orders should have them.' },
      { type: 'h3', text: 'Privacy Policy page' },
      {
        type: 'p',
        html: 'The Privacy Act 1988 applies to businesses with annual turnover over $3 million, and to some smaller ones regardless of size, including health service providers and businesses that trade in personal information. Most small businesses are exempt, but a clear privacy policy still builds trust with anyone filling in your forms. Check the OAIC small business privacy checklist if you are unsure, and link the policy in your footer.',
      },
      { type: 'h3', text: 'Terms & Conditions (if selling products or services)' },
      {
        type: 'p',
        html: 'Protects you legally. Outlines what you deliver, payment terms, refund policy, and limitations of liability. Use a lawyer or a reputable generator specific to Australian law.',
      },
      { type: 'h3', text: 'ABN displayed (for Australian businesses)' },
      {
        type: 'p',
        html: 'Displaying your ABN in your footer builds trust and is expected by Australian B2B clients. For e-commerce, it\'s often legally required on invoices and receipts.',
      },
      { type: 'h2', text: '7. Analytics & tracking', oneline: "measure visits and enquiries so you know what works." },
      { type: 'p', html: 'You can\'t improve what you don\'t measure. These take 30 minutes to set up and pay dividends forever.' },
      { type: 'h3', text: 'Google Analytics 4 installed' },
      {
        type: 'p',
        html: 'Free from Google. Shows you how many people visit, where they come from, what pages they view, and how long they stay. Set up key events: contact form submission, phone link click, calendar booking.',
      },
      { type: 'h3', text: 'Google Search Console verified' },
      {
        type: 'p',
        html: 'Free from Google. Shows you exactly which Google searches are bringing people to your site. Submit your sitemap here. Essential for monitoring indexing issues.',
      },
      { type: 'h3', text: 'Bing Webmaster Tools set up' },
      {
        type: 'p',
        html: 'Bing powers Microsoft Copilot and other AI web search. Import from Google Search Console in one click. Takes 5 minutes, gives you another traffic source.',
      },
      { type: 'h2', text: 'Don\'t want to do this yourself?', oneline: "we build sites that pass every item on this list." },
      {
        type: 'p',
        html: 'Build First Site builds small business websites with every item on this checklist handled — domain setup, SEO, speed optimisation, legal pages, Google Analytics, and Google Search Console. <a href="/hire-website-builder/" class="color-green-900">See how we build websites →</a>',
      },
      { type: 'h2', text: 'Common questions' },
      {
        type: 'faq',
        q: 'What makes a good small business website in Australia?',
        a: 'A good small business website loads fast on a phone, shows up in Google for the services and suburbs you cover, and makes the next step obvious: a click-to-call button, a quote form or online booking. It also explains, in a privacy policy, how you handle the details people send through your forms. The 27 checks on this page cover each of these.',
      },
      {
        type: 'faq',
        q: 'What does a small business website need?',
        a: 'A small business website needs: a custom domain name, reliable hosting, a mobile-responsive design, a clear homepage with your value proposition, an About page, a Services or Products page, a Contact page, an SSL certificate (HTTPS), Google Analytics, Google Search Console, basic SEO (title tags, meta descriptions, sitemap), fast page load speed, and a privacy policy.',
      },
      {
        type: 'faq',
        q: 'How much does it cost to set up a small business website in Australia?',
        a: 'A DIY website using Wix or Squarespace costs $20–50/month. A domain name costs $15–30/year. Hosting can be free on a plan that allows business use, such as Cloudflare Pages. Our own estimate depends on your project; typical starting points are on our <a href="/pricing/" class="color-green-900">pricing page</a>.',
      },
      {
        type: 'faq',
        q: 'What pages does a small business website need?',
        a: 'Every small business website should have at minimum: a Homepage, About page, Services/Products page, Contact page, and Privacy Policy. Most benefit from adding a FAQ page, Testimonials/Reviews section, and a Blog or Resources section for SEO.',
      },
    ],
  },
  {
    slug: 'hire-website-builder',
    format: 'v2',
    inlineForm: true,
    image: '/assets/imgs/page/landing/hire-website-builder.webp',
    heroImage: '/assets/imgs/page/landing/hire-website-builder-hero.png',
    imageAlt: 'Illustration of a small-business homepage on a laptop and phone, beside a written estimate and a key for code ownership',
    metaTitle: 'Hire a Website Developer in Australia | Small Business',
    metaDescription: 'Need someone to build your website? Hire a website developer in Australia without agency overhead. Free homepage design first, and you own the code.',
    lastUpdated: '2026-11-30',
    eyebrow: 'Website developers for small business · Australia',
    h1: 'Hire someone to build your website',
    lead: 'Work directly with the website developer who writes your code, with your day-to-day contact in Australia and no web design agency overhead. We design your homepage free before you commit.',
    answer: 'To hire a website developer in Australia without agency overhead, send a two-line brief (what your business does and what visitors should do), review a custom homepage design first (delivered free in about two business days), and confirm a written phase-by-phase estimate. Before paying a deposit to any developer or agency, verify in writing that you will own 100% of the source code, domain, and hosting on launch day.',
    takeaways: [
      'There are <b>four ways to hire</b>: freelance marketplaces, task platforms, platform partners (Wix, Squarespace) and a developer or small studio directly.',
      'A good quote is <b>written</b>, lists pages and features, and says who supports the site after launch.',
      '<b>Ownership matters</b>: if the code and hosting are not in your name, you are renting the site.',
      'With us you <b>see your homepage designed first</b>, in about two business days, before paying anything.',
    ],
    schemaType: 'Service',
    breadcrumb: 'Hire a Website Builder',
    related: [
      { href: '/guides/freelance-web-developer-rates-australia/', label: 'Freelance web developer rates' },
      { href: '/how-much-does-a-website-cost-australia/', label: 'Website cost guide' },
      { href: '/freelancer-vs-web-design-agency/', label: 'Freelancer vs agency' },
      { href: '/work/', label: 'Live sites we have built' },
    ],
    body: [
      { type: 'h2', text: 'Who you actually deal with', oneline: 'one accountable builder from the first call to launch, and after it.' },
      { type: 'p', html: 'Most small businesses do not need an agency. They need a developer who returns calls, gives a clear written estimate and hands over the code at the end. When you search for website developers in Australia you mostly find agencies, where a salesperson takes the brief and the build is passed along a chain. With us there is no chain.' },
      { type: 'cards', items: [
        { icon: '👨‍💻', title: 'Direct access to the builder', text: 'You talk to the engineer who writes your code. No account managers, no hand-offs.' },
        { icon: '📞', title: 'Australian contact', text: 'Your day-to-day contact for calls and paperwork is in Australia, in your timezone.' },
        { icon: '🔑', title: 'You own everything', text: 'Code, domain and hosting are in your name on launch day. No lock-in, no platform fee.' },
      ]},
      { type: 'callout', tone: 'note', title: 'Proof you can check', html: 'Open the <a href="/work/">live sites we have built</a> on your phone. Concept builds are labelled as concepts; client sites are on their own domains.' },

      { type: 'h2', text: 'Need someone to make you a website? Here is how it works', toc: 'How it works', oneline: 'four steps, and you see the design before you pay anything.' },
      { type: 'image', src: '/assets/imgs/page/landing/hire-website-builder-process.png', fallback: '/assets/imgs/page/landing/hire-website-builder.webp', alt: 'Four-step journey: send a brief, see a free homepage design, get a written estimate, launch', caption: 'Brief → free homepage design → written estimate → launch.' },
      { type: 'timeline', items: [
        { when: 'Day 1 · Send a two-line brief', text: 'What the business does and what the site should get people to do: call, book, buy or enquire. Use the free homepage design form or contact us.' },
        { when: 'About 2 business days · See your homepage', text: 'Designed with your real business name and services, before you pay anything.' },
        { when: 'After a short call · Written estimate', text: 'Pages, features and timeline listed, phase by phase if that suits your budget.' },
        { when: 'Launch · Review on a live link', text: 'Approve, go live, and receive the code, domain and hosting in your name.' },
      ]},
      { type: 'cta', title: 'Want to see your homepage first?', text: 'Send two lines about your business. We design it free, so you judge the work, not the pitch.', button: 'Get a free homepage design →', href: '/free-homepage-design/' },

      { type: 'h2', text: 'Where can you hire someone to build a website?', toc: 'Where to hire', oneline: 'four realistic routes in Australia, each with a different main risk.' },
      { type: 'table', headers: ['Where', 'What you are actually getting', 'Main risk'], rows: [
        ['Freelance marketplace (Upwork, Fiverr, Freelancer)', 'A bidding pool. You screen and manage the person yourself.', 'Quality varies enormously and the platform takes a cut. Vetting is on you.'],
        ['Local task platform (Airtasker)', 'Someone nearby who does websites among other things.', 'Rarely a specialist. Ongoing support after launch is unlikely.'],
        ['Platform partner (Wix, Squarespace)', 'A certified builder, for that platform only.', 'Locked to the platform, and the monthly fee never stops.'],
        ['Direct with a developer or small studio', 'One person accountable end to end.', 'You have to find a good one. Harder to compare on price alone.'],
      ]},
      { type: 'p', html: 'We are the fourth. If you need a logo tweaked or one page changed, a marketplace is the right tool. The case for hiring directly is a business website you intend to keep for years, where somebody still needs to be there in month eight when you want a new page.' },

      { type: 'h2', text: 'Hire a builder or do it yourself?', toc: 'Hire vs DIY', oneline: 'DIY tools are cheap to start and costly to keep; a built site costs once and is yours.' },
      { type: 'image', src: '/assets/imgs/page/landing/hire-website-builder-ownership.png', fallback: '/assets/imgs/page/landing/hire-website-builder.webp', alt: 'Comparison: a website locked inside a platform with a recurring monthly fee, versus a website you own with the key and the code', caption: 'Renting a site on a platform vs owning the code.' },
      { type: 'compare',
        bad: { title: 'DIY builder (Wix, Squarespace)', items: ['A template that looks like thousands of others', 'Often 40–60 mobile speed score', '$17–62 a month for as long as you keep it', 'The platform owns the site', '40–100 hours of your time'] },
        good: { title: 'Hire Build First Site', items: ['Designed for your business and customers', '90–100 Lighthouse target on mobile', 'No platform fee; free hosting plans such as Cloudflare Pages suit most business sites', 'Full code repository on launch day', 'A brief and a couple of review sessions'] } },
      { type: 'p', html: 'If you have the time and a simple need, a DIY tool is a reasonable start; our <a href="/wix-vs-custom-website/">Wix vs custom comparison</a> is honest about when it is enough.' },

      { type: 'h2', text: 'How much does it cost to hire someone to build a website?', toc: 'What it costs', oneline: 'it depends on pages and features; you get a written estimate after a short call.' },
      { type: 'p', html: `Most sites we build are ${TYPICAL_RANGE.label} depending on pages and features. Typical starting points are on the <a href="/pricing/">pricing page</a>, and <a href="/how-much-does-a-website-cost-australia/">what a website costs in Australia</a> covers the wider market, including what agencies charge.` },
      { type: 'callout', tone: 'warn', title: 'Two costs people forget', html: 'The monthly fee on a platform build, which over five years usually exceeds the build price, and the exit cost: if you do not own the code, moving developers means building again. See the <a href="/affordable-website-design-small-business/">five-year cost comparison</a>.' },

      { type: 'h2', text: 'What your quote should include', toc: 'Check your quote', oneline: 'tick these off before you pay a deposit to anyone, including us.' },
      { type: 'checklist', title: 'Before you pay a deposit', doneText: 'All five covered. That quote is worth taking seriously.', items: [
        { t: 'A written scope and estimate', w: 'Pages, features, rounds of changes. An hourly rate with no cap is not a quote.' },
        { t: 'Design that is yours', w: 'See the homepage before paying the bulk of the fee. We design yours free first.' },
        { t: 'The basics of being found', w: 'Page titles, structured data, sitemap, mobile speed, Google Business Profile setup.' },
        { t: 'Code, domain and hosting in your name', w: 'Get it in writing. Otherwise you are renting.' },
        { t: 'Support after launch', w: 'Who fixes a broken form in month three, and what it costs.' },
      ]},

      { type: 'h2', text: 'What to have ready before you hire anyone', toc: 'What to prepare', oneline: 'half an hour on these five saves weeks of back and forth.' },
      { type: 'cards', cols: 2, items: [
        { icon: '🎯', title: 'What the site must do', text: 'Get enquiries, take bookings, sell, or be somewhere credible to send people. Each leads to a different build.' },
        { icon: '📄', title: 'Your page list', text: 'Home, About, Services, Contact is four. Every service on its own page is more. Page count drives most estimates.' },
        { icon: '✍️', title: 'Who writes the words', text: 'Builds most often stall waiting on content. Decide up front whether that is you or the developer.' },
        { icon: '🔌', title: 'What it connects to', text: 'Booking system, payments, CRM, accounting software. These change the estimate and are costly to bolt on later.' },
      ]},

      { type: 'h2', text: 'What we build', oneline: 'from a few pages for a sole trader to custom software.' },
      { type: 'stats', items: [
        { value: '5–7 days', label: 'Starter site, 3–5 pages' },
        { value: '2–3 weeks', label: 'Business site, up to 10 pages' },
        { value: '4–6 weeks', label: 'Online store with Stripe checkout' },
      ]},
      { type: 'p', html: 'Web and AI applications, portals and automation are scoped per project. See <a href="/ecommerce-development/">e-commerce development</a> and <a href="/services/ai-automation/">AI and automation</a>.' },

      { type: 'h2', text: 'Common questions' },
      { type: 'faq', open: true, q: 'I need someone to build a website for me. Where do I start?', a: 'Write two lines: what your business does, and what you want visitors to do (call, book, buy or enquire). Send that through our free homepage design form. You see your homepage designed in about two business days, then get a written estimate for the whole site. There is nothing to pay until you approve the estimate.' },
      { type: 'faq', q: 'How do I find good website developers for my small business in Australia?', a: 'Open two or three of their live sites on your phone, ask who owns the code at the end, ask for a written estimate with a clear scope rather than open-ended hourly billing, and ask who fixes things after launch. A good developer answers all four in writing.' },
      { type: 'faq', q: 'How much does it cost to hire someone to build a website?', a: 'It depends on the number of pages, features such as bookings, payments or logins, and integrations. After a short call we send a written estimate, phase by phase if that suits your budget. Typical starting points are on our pricing page.' },
      { type: 'faq', q: 'Is it worth paying someone to build a website?', a: 'For a business, usually yes once you count your own time. A DIY builder costs roughly $17 to $62 a month for as long as you keep the site, plus 40 to 100 hours to learn and build, and you own nothing at the end. If you are just testing an idea, a DIY tool is fine to start with.' },
      { type: 'faq', q: 'Will I own the website after it is built?', a: 'Yes. You receive the full code repository on launch day, and the domain and hosting are in your name. Host it on Cloudflare Pages, Vercel Pro, AWS or your own server, with no ongoing fees to us.' },
      { type: 'faq', q: 'Where can I hire someone to build a website near me?', a: 'For most small business sites, proximity matters less than a contact in your timezone. The work is reviewed on a live link either way. Your day-to-day contact with us is in Australia, and we build for businesses across the country, including Melbourne, Sydney, Brisbane, Perth, Adelaide and Canberra.' },
      { type: 'faq', q: 'Can ChatGPT build me a website?', a: 'It can produce a working page, which is useful for a prototype. It does not decide what your business needs the site to say, handle hosting and domains, set up technical SEO, or take responsibility when a form stops delivering enquiries. AI is part of how we build; it is a tool, not a replacement for someone accountable.' },
    ],
  },
  {
    slug: 'how-long-does-it-take-to-build-a-website',
    answer: "Most small business websites take two to three weeks. A three to five page site takes five to seven business days, an e-commerce store four to six weeks, and a custom web app six to twelve weeks or more. Projects that run long are usually waiting on copy or images, not code.",
    image: '/assets/imgs/page/landing/how-long-does-it-take-to-build-a-website.webp',
    imageAlt: 'Website build timeline from initial brief through to launch',
    metaTitle: 'How Long Does It Take to Build a Website? (2026)',
    metaDescription: 'Real website build timelines for 2026 — landing pages, business sites, e-commerce stores, and web apps. What actually delays a project, and how to avoid it.',
    eyebrow: 'Guide · 2026',
    h1: 'How long does it take to build a website?',
    lead: 'The honest answer: 2–3 weeks for most business websites, 4–6 weeks for e-commerce, and longer for complex web apps. Here is what those timelines actually look like — and what makes projects run long.',
    priceTiers: [],
    lastUpdated: '2026-12-08',
    schemaType: 'Article',
    breadcrumb: 'How Long Does It Take to Build a Website?',
    related: [
      { href: '/guides/freelance-web-developer-rates-australia/', label: 'Freelance web developer rates' },
      { href: '/how-much-does-a-website-cost-australia/', label: 'Website cost guide' },
      { href: '/wix-vs-custom-website/', label: 'Wix vs custom website' },
      { href: '/hire-website-builder/', label: 'Hire a website builder' },
    ],
    body: [
      { type: 'h2', text: 'At a glance' },
      {
        type: 'table',
        headers: [
          'Website type',
          'Build time',
        ],
        rows: [
          [
            'Landing page',
            '1–2 weeks',
          ],
          [
            'Business website (multi-page)',
            '2–3 weeks',
          ],
          [
            'E-commerce store',
            '4–6 weeks',
          ],
          [
            'AI / SaaS web application',
            '6–12 weeks',
          ],
        ],
      },
      { type: 'h2', text: 'Timeline by website type' },
      { type: 'h3', text: 'Landing page — 1–2 weeks' },
      {
        type: 'p',
        html: 'A landing page is a single-page website. It covers one topic — a service, a product, a promotion — and drives visitors to one action (call, book, buy). It is the fastest type of professional website to build.',
      },
      {
        type: 'p',
        html: '<strong>Typical 2-week timeline:</strong> Days 1–2 — brief, scope and design direction agreed. Days 3–7 — design and build in <a href="/nextjs-development/" class="color-green-900">Next.js</a> and Tailwind. Days 8–10 — client review on a staging link, revisions. Days 11–14 — final checks, domain setup, launch.',
      },
      { type: 'p', html: 'Best for: tradies, service businesses, Google Ads campaigns, product launches, event pages.' },
      { type: 'h3', text: 'Business website (multi-page) — 2–3 weeks' },
      {
        type: 'p',
        html: 'The most common type of website for established businesses. Usually 5–10 pages: Home, About, Services (sometimes one page per service), Portfolio/Gallery, and Contact. Built for SEO and long-term growth.',
      },
      {
        type: 'p',
        html: '<strong>Typical 3-week timeline:</strong> Week 1 — discovery, sitemap agreed, content collected from client, design started. Week 2 — full build in Next.js, all pages coded, mobile-tested, SEO setup. Week 3 — client reviews staging site, revisions, domain connected, launch.',
      },
      { type: 'p', html: 'Best for: restaurants, real estate agents, tradies with multiple services, professional firms, small agencies.' },
      { type: 'h3', text: 'E-commerce store — 4–6 weeks' },
      {
        type: 'p',
        html: 'An online store has many moving parts: product catalogue, cart, checkout, payment processing, order confirmation emails, inventory tracking, and usually an admin dashboard. 4–6 weeks is realistic for a clean, functional e-commerce build.',
      },
      {
        type: 'p',
        html: '<strong>What adds time in e-commerce:</strong> number of products (10 vs 500 is a big difference), variants (sizes, colours, custom options), shipping rules (flat rate vs weight-based vs location-based), product photos (must be provided before the build can finish), and third-party integrations (accounting software, shipping labels, review apps).',
      },
      { type: 'p', html: 'Best for: retail brands, fashion, motorsport, specialty goods, anything you sell online.' },
      { type: 'h3', text: 'Web application / SaaS — 6–12 weeks' },
      {
        type: 'p',
        html: 'Web apps — SaaS products, AI tools, booking systems, dashboards, member portals — are significantly more complex. They involve user authentication, databases, APIs, and custom logic. Six weeks is the minimum for a simple app; complex products can take longer.',
      },
      {
        type: 'p',
        html: '<strong>Rough app timeline:</strong> Weeks 1–2 — product scoping, database design, architecture decisions. Weeks 3–5 — core feature build (auth, data model, main workflows). Weeks 6–8 — front-end polish, mobile, edge case handling. Weeks 9–12 — testing, billing setup, deployment, soft launch.',
      },
      { type: 'p', html: 'Best for: SaaS products, AI-powered tools, booking platforms, internal tools, marketplaces.' },
      { type: 'h2', text: 'What actually delays a website build' },
      { type: 'p', html: 'In our experience, the website build itself rarely causes delays. Almost every overrun comes from one of these five things.' },
      {
        type: 'ul',
        items: [
          '<strong>Waiting for content.</strong> The #1 cause of delays. A website can\'t launch without text, photos, and a logo. The client provides these, not the developer. If you haven\'t written your "About" page or taken photos of your work, the build stalls. Gather all your content before you sign a proposal.',
          '<strong>Scope changes mid-build.</strong> "Can we also add a booking system?" mid-build adds weeks. This is why scope is locked in a written proposal before starting. Changes after sign-off are quoted separately and extend the timeline.',
          '<strong>Slow client feedback.</strong> We send a staging link. If it takes two weeks to review, the project is two weeks longer. We ask clients to give feedback within a few business days, and build that expectation into the proposal timeline.',
          '<strong>Third-party integrations.</strong> Connecting to your CRM, booking system, or inventory software adds time. Sometimes the third-party API is slow to approve, or their documentation is unclear. We flag all integrations upfront and add buffer time to account for this.',
          '<strong>Domain and DNS access.</strong> Connecting your domain is the final step — but if you\'ve forgotten your registrar login or your domain is still with an old web developer, this can delay launch by days. Locate your domain access early.',
        ],
      },
      { type: 'h2', text: 'How to get your website built faster' },
      { type: 'p', html: 'Three things you can do before signing a proposal that will cut your build time by one to two weeks.' },
      {
        type: 'ol',
        items: [
          '<strong>Write your content first.</strong> Services, about, contact details, any testimonials you have. It doesn\'t have to be perfect — we refine it. But having a first draft means we can start building immediately after sign-off.',
          '<strong>Get your photos ready.</strong> For a tradie: photos of your work. For a restaurant: food photos. For a service business: a headshot and any relevant visuals. Good phone photos are fine. This alone removes the #1 source of delays.',
          '<strong>Know your domain login.</strong> Log into your domain registrar (GoDaddy, Cloudflare, Namecheap, etc.) before we start. If you\'ve lost access, get it back now — not the day before launch.',
        ],
      },
      { type: 'h2', text: 'Common questions' },
      {
        type: 'faq',
        q: 'How long does it take to build a website?',
        a: 'It depends on the type of site. A landing page takes 1–2 weeks. A business website (multi-page) takes 2–3 weeks. An e-commerce store takes 4–6 weeks. A custom web application takes 6–12 weeks or more. These are realistic timelines for a professional website builder — DIY tools like Wix can be faster but produce a very different result.',
      },
      {
        type: 'faq',
        q: 'How long to build a website?',
        a: 'Five to seven business days for three to five pages, two to three weeks for up to ten, four to six weeks for e-commerce, and six to twelve weeks for a custom web app. Those are working days from the point content is supplied, not calendar estimates with padding in them.',
      },
      {
        type: 'faq',
        q: 'How long does it take to develop a website?',
        a: 'Development itself is usually the shorter half. A ten-page business site takes roughly one week of build time; the two to three week timeline covers design approval, content, revisions and testing. Projects that run long are almost always waiting on copy or images rather than on code.',
      },
      {
        type: 'faq',
        q: 'How many hours does it take to design a website?',
        a: 'For a three to five page site, roughly 15 to 25 hours of design and 20 to 30 hours of build. Up to ten pages runs closer to 40 to 60 hours total. We estimate per project rather than billing hourly, so the hours are ours to manage — but that is the honest shape of the work if you are comparing against an hourly quote.',
      },
      {
        type: 'faq',
        q: 'How long does it take to build a local business website?',
        a: 'A local business site — tradie, cafe, clinic, agent — is typically three to five pages plus suburb or service pages, so five to seven business days at the small end and two to three weeks with local SEO pages included. Google Business Profile setup happens alongside the build rather than after it.',
      },
      {
        type: 'faq',
        q: 'What causes a website to take longer to build?',
        a: 'The biggest delays are: waiting for content from the client (text, photos, logos), unclear scope or changing requirements, slow feedback on designs, and complex custom features like booking systems or CRM integrations. Providing all your content upfront is the single biggest thing a client can do to speed up their website build.',
      },
      {
        type: 'faq',
        q: 'How long does it take to build an e-commerce website?',
        a: 'A custom e-commerce website typically takes 4–6 weeks. This includes product catalogue setup, Stripe payment integration, cart and checkout, mobile-optimised design, and an admin dashboard. Shopify stores can be set up in days, but come with ongoing monthly fees and platform limitations.',
      },
      {
        type: 'faq',
        q: 'How quickly can I get a website built?',
        a: 'The fastest we can deliver is around 1 week for a simple landing page, assuming you provide all content upfront (text, logo, photos). For business websites, the minimum realistic timeline is 2 weeks. Rush delivery is possible with a surcharge for projects with a firm deadline.',
      },
    ],
  },
  {
    slug: 'squarespace-vs-custom-website',
    answer: "Choose Squarespace if you need a simple site this week, want to edit it yourself and are happy with a monthly fee. Choose a custom website if the site will still matter in three years, has to do something such as bookings or quoting, or you want to own it. The costs cross over at around year three: about $2,940 over five years for Squarespace against $1,500 once for our ten-page package.",
    lastUpdated: "2026-12-26",
    image: '/assets/imgs/page/landing/squarespace-vs-custom-website.webp',
    imageAlt: 'Squarespace fixed template compared with a flexible custom build',
    metaTitle: 'Squarespace vs Custom Website Australia (2026)',
    metaDescription: 'Squarespace or a custom-built website? Real AUD costs over five years, where Squarespace genuinely wins, and the ownership question that decides it.',
    eyebrow: 'Comparison',
    h1: 'Squarespace vs a Custom Website in Australia (2026)',
    lead: 'Squarespace looks cheap until you do the five-year maths. For some Australian businesses it genuinely is the right call. This page works out whether yours is one of them — with real AUD numbers, a plain feature comparison, and no sales pitch in either direction.',
    priceTiers: [
      'starter',
      'business',
      'unlimited',
    ],
    schemaType: 'Service',
    breadcrumb: 'Squarespace vs Custom',
    related: [
      { href: '/wix-vs-custom-website/', label: 'Wix vs custom' },
      { href: '/how-much-does-a-website-cost-australia/', label: 'What a website costs' },
      { href: '/pricing/', label: 'All pricing' },
    ],
    body: [
      { type: 'h2', text: 'The five-year cost, in real numbers' },
      {
        type: 'p',
        html: 'Website comparisons usually stop at the sticker price. That is the least useful number, because one option is a subscription and the other is a one-off. Here is the same decision over five years.',
      },
      {
        type: 'table',
        headers: [
          '',
          'Squarespace Business',
          'Custom (Build First Site)',
        ],
        rows: [
          [
            'Upfront',
            '$0',
            '$1,500',
          ],
          [
            'Monthly',
            '~$49 AUD',
            '$0, or from $79 with Care',
          ],
          [
            'Year 1',
            '~$588',
            '$1,500',
          ],
          [
            'Year 3',
            '~$1,764',
            '$1,500',
          ],
          [
            'Year 5',
            '~$2,940',
            '$1,500',
          ],
          [
            'Transaction fee (commerce)',
            'Up to 3% on lower plans',
            '$0 beyond Stripe\'s own rate',
          ],
          [
            'If you stop paying',
            'Site goes offline',
            'Site stays online',
          ],
        ],
      },
      {
        type: 'p',
        html: 'The crossover lands somewhere around year three — the same pattern holds in <a href="/wix-vs-custom-website/" class="color-green-900">Wix vs custom</a> and <a href="/webflow-vs-custom-website/" class="color-green-900">Webflow vs custom</a>. Before that Squarespace is cheaper. After that it is not, and the gap keeps widening because a subscription never stops.',
      },
      {
        type: 'p',
        html: 'Squarespace pricing changes and varies by plan and billing cycle — check their current AUD pricing rather than taking these figures as fixed. The shape of the curve is the point, not the exact cent.',
      },
      { type: 'h2', text: 'Where Squarespace genuinely wins' },
      { type: 'p', html: 'We build custom websites, so treat this section as the one where we argue against ourselves. Squarespace is the better choice when:' },
      {
        type: 'ul',
        items: [
          '<strong>You need it live this week and the budget is near zero.</strong> A weekend of your own time and $49 a month beats waiting for anyone.',
          '<strong>It is a portfolio, a personal brand, or a simple brochure site</strong> that will not grow much. Squarespace\'s templates are genuinely well designed and you will get a better-looking result than a cheap custom job.',
          '<strong>You want to change things yourself, constantly, with no developer involved.</strong> Their editor is the best in the category. Nothing we build makes design changes as easy as dragging a block.',
          '<strong>You are testing an idea.</strong> Do not spend $1,500 validating whether a business works. Spend $49 a month, find out, then build properly.',
        ],
      },
      { type: 'p', html: 'If two or more of those describe you, use Squarespace. We would rather tell you that than take a project you will regret.' },
      { type: 'h2', text: 'Where it starts to hurt' },
      { type: 'p', html: 'The problems show up later, which is why people rarely see them coming.' },
      {
        type: 'ul',
        items: [
          '<strong>Speed.</strong> Squarespace sites carry a lot of JavaScript you did not ask for. On a mid-range Android over 4G, that is the difference between a page appearing in two seconds and five. Core Web Vitals is a ranking factor and about two thirds of Australian traffic is mobile.',
          '<strong>SEO ceiling.</strong> The basics are fine — titles, descriptions, sitemaps. What you cannot do is control page structure, add arbitrary schema, or fix a Core Web Vitals problem that originates in their platform code.',
          '<strong>You cannot leave with the site.</strong> This is the big one. Your content is exportable in a limited way. The design, the layout and the functionality are not. Moving means rebuilding.',
          '<strong>Custom functionality hits a wall.</strong> A booking flow that talks to your CRM, a quoting calculator, an inventory sync — these are either impossible or bolted on through a third-party embed that slows the site further.',
          '<strong>The subscription never ends.</strong> Stop paying and the site disappears. You are renting your business\'s front door.',
        ],
      },
      { type: 'h2', text: 'What a custom build actually gets you' },
      {
        type: 'p',
        html: 'Business outcomes first. The technology is only interesting because of what it produces — more detail on the stack is on our <a href="/nextjs-development/" class="color-green-900">Next.js development page</a>.',
      },
      {
        type: 'ul',
        items: [
          '<strong>A faster site,</strong> which ranks better and converts better. Built on Next.js and served from an edge network rather than a shared platform.',
          '<strong>No ceiling on SEO.</strong> Page structure, schema, internal linking and performance are all ours to control, so the platform is never the reason you cannot rank.',
          '<strong>You own it.</strong> Source code, repository and hosting account in your name. Move to any developer at any time and nothing breaks.',
          '<strong>Functionality without limits.</strong> If it can be built, it can be built into your site rather than embedded from someone else\'s.',
          '<strong>No per-sale commission.</strong> On ecommerce you pay Stripe\'s processing rate and nothing else.',
        ],
      },
      { type: 'h2', text: 'How to actually decide' },
      { type: 'p', html: 'Two questions settle it for most people.' },
      {
        type: 'p',
        html: '<strong>Will this website still matter to your business in three years?</strong> If yes, the cost curve and the ownership question both favour building. If you are not sure, that is a legitimate reason to start on Squarespace and move later.',
      },
      {
        type: 'p',
        html: '<strong>Does the website need to do anything, or just say something?</strong> Saying something — who you are, what you do, how to reach you — is exactly what Squarespace is for. Doing something — booking, quoting, syncing, calculating — is where it runs out of room.',
      },
      { type: 'h2', text: 'At a glance: Squarespace vs custom, compared' },
      {
        type: 'table',
        headers: [
          'Feature',
          'Squarespace',
          'Custom (Build First Site)',
        ],
        rows: [
          [
            'Setup time',
            'Days (DIY)',
            '5–14 business days',
          ],
          [
            'Upfront cost (AUD)',
            '$0',
            'From $499',
          ],
          [
            'Ongoing cost (AUD)',
            '~$49/month forever',
            '$0, or from $79/mo with Care',
          ],
          [
            '5-year total (AUD)',
            '~$2,940+',
            'From $499 (one-off)',
          ],
          [
            'SEO control',
            'Good basics only',
            'Full — schema, CWV, structure',
          ],
          [
            'Speed (Core Web Vitals)',
            'Platform-limited',
            'Green on every build',
          ],
          [
            'Customisation',
            'Template ceiling',
            'No ceiling',
          ],
          [
            'You own the site',
            'No — platform owns it',
            'Yes — source code is yours',
          ],
          [
            'Can take it elsewhere',
            'No — must rebuild',
            'Yes — any developer',
          ],
          [
            'eCommerce transaction fee',
            'Up to 3%',
            '$0 (Stripe rate only)',
          ],
          [
            'Works without internet',
            'No — goes offline if you stop paying',
            'Yes — hosted in your name',
          ],
        ],
      },
      { type: 'h2', text: 'Which is right for your business right now?' },
      { type: 'p', html: 'The right platform changes depending on where your business is. Here is the honest breakdown.' },
      {
        type: 'ul',
        items: [
          '<strong>Use Squarespace if you are just starting out.</strong> Under $49/month, live in days, no developer needed. Perfect for testing whether the business idea works before committing to a proper build.',
          '<strong>Use a custom website if your site is a primary source of enquiries.</strong> If organic Google traffic matters, if you need any integration beyond the basics, or if you have been in business more than two years — you have outgrown templates.',
          '<strong>Not sure?</strong> Ask yourself one question: will this website still matter to your business in three years? If yes, build. The cost curve and the ownership argument both point the same way.',
        ],
      },
      { type: 'h2', text: 'Common questions' },
      { type: 'faq', q: "Is Squarespace good for small business in Australia?", a: "Yes, for a simple brochure site or portfolio that you want to run yourself. It is quick to launch and the templates look good. It suits you less when you need custom booking, quoting or CRM features, or when you want to own the site and move it to another host." },
      { type: 'faq', q: "Can I move my Squarespace site to a custom website later?", a: "Yes, but it is a rebuild. Text and images can be carried across. The design and layout cannot be exported in a form another platform can use. Keep the same page URLs, or redirect the old ones, so your Google rankings move with you." },
      {
        type: 'faq',
        q: 'Is Squarespace cheaper than a custom website?',
        a: 'For roughly the first three years, yes. Squarespace Business is around AU$49 a month with no upfront cost, so year one is about $588 against $1,500 for a custom Business site. By year three the subscription has cost about $1,764, so the custom site is already cheaper, and the gap keeps growing because a subscription never stops. If the website matters to your business beyond three years, building is the cheaper option.',
      },
      {
        type: 'faq',
        q: 'Can I move my Squarespace site to a custom website later?',
        a: 'You can move the content, but not the site. Squarespace lets you export pages and blog posts in a limited format. The design, layout and any functionality stay behind, so a move is effectively a rebuild. That is worth knowing before you invest years of content into it, not after.',
      },
      {
        type: 'faq',
        q: 'Is Squarespace bad for SEO?',
        a: 'No, but it has a ceiling. The fundamentals are handled — titles, meta descriptions, sitemaps, clean URLs. What you cannot control is page structure, arbitrary schema markup, or performance problems originating in Squarespace\'s own code. For most small brochure sites that ceiling is high enough. For a business competing on organic search it becomes the limiting factor.',
      },
      {
        type: 'faq',
        q: 'When should I choose Squarespace over a custom build?',
        a: 'Choose Squarespace if you need something live this week on a near-zero budget, if it is a portfolio or simple brochure site that will not grow much, if you want to make design changes yourself constantly without a developer, or if you are still testing whether the business idea works. Do not spend $1,500 validating an idea — spend $49 a month, find out, then build properly.',
      },
      {
        type: 'faq',
        q: 'What about WordPress — where does that fit?',
        a: 'WordPress sits between Squarespace and a fully custom build. It is free and flexible, but you manage hosting, security updates and plugin compatibility yourself — or pay someone to. A WordPress build typically costs AU $3,000–$8,500 with ongoing hosting and maintenance on top. A custom Next.js build from us costs from $499, includes hosting setup, and has no platform dependency to maintain. For most Australian small businesses, the choice is Squarespace (quick and cheap) or custom (own it and rank with it) — WordPress makes the most sense when you need a specific plugin ecosystem.',
      },
    ],
    showPrices: true,
  },
  {
    slug: 'ndis-website-design',
    lastUpdated: "2026-12-26",
    format: 'v2',
    heroImage: '/assets/imgs/page/landing/ndis-website-design-hero.png',
    answer: "An NDIS provider website should meet WCAG 2.1 AA accessibility, explain each support in plain English, show service areas and make referrals easy for participants, families and support coordinators. We build accessible, fast NDIS websites with local SEO included, and you own the code.",
    takeaways: ["<b>WCAG 2.1 AA</b> is the accessibility standard NDIS provider sites should meet.", "Write for <b>two audiences</b>: coordinators checking credibility, families checking fit.", "A <b>page per service</b> and a simple referral form drive enquiries.", "We have no NDIS clients yet; accessibility is a capability we can show and test."],
    image: '/assets/imgs/page/landing/ndis-website-design.webp',
    imageAlt: "Illustration of an accessible website with large text, an accessibility icon, keyboard navigation and a referral form",
    metaTitle: "NDIS Website Design Australia | Accessible Provider Sites",
    metaDescription: "NDIS website design for Australian providers: built to WCAG 2.1 AA, plain English, a page per support and an easy referral form. You own the code.",
    eyebrow: 'NDIS & Disability Services',
    h1: "NDIS Website Design for Australian Providers",
    lead: "Your website has to work for participants, families and support coordinators, including people who use a screen reader or a keyboard. We build NDIS provider websites to WCAG 2.1 AA that load fast on a phone and make it easy to refer or enquire.",
    priceTiers: [
      'business',
      'unlimited',
    ],
    schemaType: 'Service',
    breadcrumb: 'NDIS Website Design',
    related: [
      { href: '/blog/best-ndis-website-designers/', label: 'NDIS website designers compared' },
      { href: '/web-design-brisbane/', label: 'Web design Brisbane' },
      { href: '/web-design-sydney/', label: 'Web design Sydney' },
      { href: '/dental-website-design/', label: 'Dental website design' },
      { href: '/blog/ndis-website-cost/', label: 'NDIS website cost guide' },
      { href: '/blog/ndis-website-accessibility-checklist/', label: 'WCAG 2.1 AA checklist' },
    ],
    body: [
      { type: 'h2', text: 'What makes an NDIS website different', oneline: "accessibility, plain language and two audiences with different needs." },
      {
        type: 'p',
        html: 'NDIS providers serve participants who may have physical, cognitive, sensory, or communication disabilities. A website that works fine for an able-bodied user can be completely inaccessible to your actual audience — small font, low colour contrast, keyboard-only navigation that breaks, or video without captions.',
      },
      {
        type: 'p',
        html: 'Beyond your participants, the Disability Discrimination Act 1992 creates a legal obligation for service providers to make digital services accessible. <a href="/blog/wcag-audit-process-ndis-websites/" class="color-green-900">WCAG 2.1 AA</a> is the benchmark the Australian Human Rights Commission refers to. A non-compliant website is a liability, not just a missed opportunity.',
      },
      { type: 'h2', text: 'What WCAG 2.1 AA compliance means in practice', oneline: "contrast, keyboard use, alt text, headings and readable text." },
      {
        type: 'ul',
        items: [
          '<strong>Colour contrast ratio of 4.5:1 minimum</strong> for body text — critical for participants with low vision.',
          '<strong>Full keyboard navigability</strong> — every page can be used without a mouse, meaning screen reader users are not blocked.',
          '<strong>Alt text on every image</strong> — descriptive, not just filenames. "A support worker helping a participant with daily living tasks" not "img-hero.jpg".',
          '<strong>Captions on video</strong> — any video content needs accurate captions. Auto-generated YouTube captions do not meet WCAG.',
          '<strong>Clear, plain-language content</strong> — NDIS documentation is already complex; your website should be the opposite.',
          '<strong>Resizable text without breaking layout</strong> — pages must work at 200% zoom.',
          '<strong>No content that flashes more than 3 times per second</strong> — seizure safety.',
        ],
      },
      { type: 'h2', text: 'What NDIS provider websites need to convert', oneline: "clear services, service areas and an easy referral path." },
      {
        type: 'p',
        html: 'Accessibility is table stakes. Conversion is the other half of the job. The participants and coordinators visiting your site are making a real decision about support services — trust signals matter more here than on a typical business website.',
      },
      {
        type: 'ul',
        items: [
          '<strong>Service pages, not a services list.</strong> One page per support category — Supported Independent Living, Community Participation, Daily Activities, etc. Each page targets the search terms participants and coordinators actually use.',
          '<strong>NDIS registration number visible.</strong> If you are a Registered Provider, display your number. Unregistered providers should state that clearly too — coordinator referrals depend on knowing this.',
          '<strong>Intake process explained step by step.</strong> What happens after someone contacts you? How long does onboarding take? Uncertainty is the biggest drop-off point on NDIS provider websites.',
          '<strong>Service area map or suburb list.</strong> Google indexes suburb-specific pages and coordinators search by location.',
          '<strong>Testimonials from participants or families</strong> (with permission). Third-party trust is critical in this sector.',
        ],
      },
      { type: 'h2', text: 'What every NDIS build includes', oneline: "accessibility testing, plain-English structure and local SEO." },
      {
        type: 'p',
        html: 'We include WCAG 2.1 AA compliance, Google Business Profile setup, local schema markup, structured data for each service, and a Lighthouse mobile score above 90 in every NDIS build.',
      },
      { type: 'h2', text: 'SEO for NDIS providers', oneline: "local search, service pages and accessibility all help rankings." },
      {
        type: 'p',
        html: 'NDIS provider SEO is different from general local SEO. Participants and coordinators search by service type and location: "SIL providers Melbourne", "community participation NDIS Parramatta", "speech therapy NDIS Canberra". These are high-intent searches with low competition because most NDIS providers still rely on the NDIS provider finder and word of mouth.',
      },
      {
        type: 'p',
        html: 'We build NDIS websites with the right page structure from day one — one URL per service, suburb-specific content where relevant, FAQPage schema for participant questions, and internal links between related services. Our guide on <a href="/blog/seo-for-ndis-providers/">SEO for NDIS providers</a> covers the full strategy.',
      },
      { type: 'h2', text: 'Further reading' },
      {
        type: 'p',
        html: 'Related reading for NDIS providers: <a href="/blog/ndis-website-cost/" class="color-green-900">NDIS website cost guide</a>, <a href="/dental-website-design/" class="color-green-900">dental website design</a>.',
      },
      { type: 'h2', text: 'NDIS website design questions' },
      { type: 'faq', q: "What should an NDIS provider website include?", a: "At minimum: a page for each support you deliver, the areas you service, your registration status, a referral form for support coordinators, a plain-English explanation of what happens after someone contacts you, and a phone number that is easy to find. It should also meet WCAG 2.1 AA so people using assistive technology can use all of it." },
      { type: 'faq', q: "Do you design NDIS websites in Brisbane, Queensland and other states?", a: "Yes. We work remotely with providers anywhere in Australia, including Brisbane, Ipswich, the Gold Coast, Townsville, Sydney, Melbourne, Adelaide and Perth. We do not have an office in each city and we say so. Your day-to-day contact is in Australia." },
      { type: 'faq', q: "Have you built NDIS websites before?", a: "Not yet for an NDIS provider, and we would rather tell you now. What we can show is accessible, fast client work in other sectors. Before you hire anyone, us included, ask for a WCAG 2.1 AA audit of a site they built." },
      {
        type: 'faq',
        q: 'Does my NDIS website legally have to be accessible?',
        a: 'WCAG 2.1 AA is not a legal mandate written explicitly into Australian law, but the Disability Discrimination Act 1992 prohibits discriminating against people with disabilities in the provision of services — and a non-accessible website does exactly that. The Australian Human Rights Commission has investigated digital accessibility complaints. NDIS providers who receive Commonwealth funding have additional obligations. The safe answer: build to WCAG 2.1 AA from the start.',
      },
      {
        type: 'faq',
        q: 'How much does an NDIS website cost?',
        a: 'It depends on what you need: the number of pages, features such as bookings, payments or logins, and any integrations. After a short call we send a written estimate, broken into phases if that suits your budget. Typical starting points are on our <a href="/pricing/" class="color-green-900">pricing page</a>.',
      },
      {
        type: 'faq',
        q: 'Can you help me rank for NDIS-related searches?',
        a: 'Yes. We build NDIS websites with the page structure, local schema, and service-specific content that search engines reward. We also have a full guide to SEO for NDIS providers on our blog covering the specific keywords and page types that generate participant enquiries.',
      },
      {
        type: 'faq',
        q: 'Do I need to be a Registered Provider to get a website from you?',
        a: 'No. We work with both Registered and unregistered NDIS providers. We will mark your registration status accurately on the site — this is important information for participants and coordinators making referrals.',
      },
      {
        type: 'faq',
        q: 'How long does it take to build an NDIS provider website?',
        a: 'Typically two to four weeks for a Business package site, depending on how quickly you can provide content and photos. We start with a staging URL so you can review and request changes before the site goes live.',
      },
    ],
  },
  {
    slug: 'dental-website-design',
    lastUpdated: '2026-12-08',
    format: 'v2',
    heroImage: '/assets/imgs/page/landing/dental-website-design-hero.png',
    answer: "A dental practice website should turn local searches into booked appointments: online booking, clear treatment pages, fast mobile loading, local SEO and copy that follows Ahpra advertising rules (no testimonials about clinical care, no guaranteed outcomes). We build these without a template or a monthly platform fee, and you own the code.",
    takeaways: ["The job of a dental site is <b>booked appointments</b>, mostly from phones.", "<b>Ahpra rules</b> apply to dental advertising: no testimonials about clinical care, no misleading claims, no guaranteed results.", "A page per treatment and a complete Google Business Profile drive <b>local search</b>.", "We have no dental clients yet; we describe our approach and show a labelled concept build."],
    image: '/assets/imgs/page/landing/dental-website-design.webp',
    imageAlt: "Illustration of a dental clinic website on a phone and laptop with an online booking calendar and a map pin",
    metaTitle: 'Dental Website Design Australia 2026',
    metaDescription: 'Dental practice website design Australia — appointment booking integrations, copy written to Ahpra advertising rules, fast mobile pages.',
    eyebrow: 'Healthcare · Dental',
    h1: 'Dental Website Design Australia — Built to Book More Patients',
    lead: 'A dental practice website has one job: convert searchers into booked appointments. We build fast dental websites with appointment booking integrations, local SEO, copy written to Ahpra advertising rules, and a Lighthouse score above 90 — so your practice appears in local search and converts when it does.',
    priceTiers: [
      'business',
      'unlimited',
    ],
    schemaType: 'Service',
    breadcrumb: 'Dental Website Design',
    related: [
      { href: '/web-design-melbourne/', label: 'Web design Melbourne' },
      { href: '/web-design-sydney/', label: 'Web design Sydney' },
      { href: '/ndis-website-design/', label: 'NDIS website design' },
      { href: '/pricing/', label: 'View all pricing' },
    ],
    body: [
      { type: 'h2', text: 'What a dental website needs to do in 2026', oneline: "convert searchers into booked appointments, on a phone, in seconds." },
      {
        type: 'p',
        html: 'Most dental practice websites fall into one of two categories: a 2018-era <a href="/wordpress-vs-custom-website/" class="color-green-900">WordPress</a> theme that loads slowly and looks dated, or a website built by a dental marketing agency that locks you into a proprietary system and a monthly retainer you can never leave.',
      },
      {
        type: 'p',
        html: 'Neither serves your patients well. A patient searching for a dentist on their phone at 9pm needs a fast page, an obvious phone number, and a booking link — not a slow-loading slider and a generic stock photo of someone smiling. That is what we build.',
      },
      { type: 'h2', text: 'What you get', oneline: "everything included in a dental build, with no platform lock-in." },
      {
        type: 'p',
        html: 'You own the source code. Hosting can be free on a plan that allows business use. No ongoing platform fee, no proprietary CMS, no lock-in. The $0 hosting situation means you will be ahead on total cost within 12 months of a typical dental agency quote.',
      },
      { type: 'h2', text: 'AHPRA compliance on dental websites', oneline: "what the advertising rules mean for your copy, images and reviews." },
      {
        type: 'p',
        html: 'Ahpra prohibits testimonials in health advertising, and it defines a testimonial as a positive statement about the <em>clinical</em> aspects of a service: symptoms, treatment, outcome or the practitioner\'s skill. Reviews about non-clinical things, such as friendly staff, easy parking or short waiting times, are allowed. A reviews widget that pulls in every Google review can show clinical comments on your own site, so we only display reviews you have checked. Ahpra\'s <a href="https://www.ahpra.gov.au/Resources/Advertising-hub/Resources-for-advertisers/Testimonial-tool.aspx" rel="noopener" class="color-green-900">testimonial tool</a> is the reference we work from.',
      },
      {
        type: 'p',
        html: 'We do not write clinical claims we cannot substantiate. Any copy about treatments includes appropriate caveats ("results may vary"), and we do not use before/after treatment photos without appropriate context. AHPRA audits practices for digital advertising — we make sure your website is not the thing that triggers one.',
      },
      { type: 'h2', text: 'Features every dental website should have', oneline: "booking, treatment pages, health-fund info, maps and fast loading." },
      {
        type: 'ul',
        items: [
          '<strong>Online appointment booking.</strong> HotDoc, Cliniko, or any booking system you already use. We integrate it so patients can book without calling — the single biggest conversion improvement for most dental sites.',
          '<strong>Individual treatment pages.</strong> One page per treatment — general dentistry, cosmetic, orthodontics, implants, emergency. Each page targets the specific search term patients use and provides the depth Google rewards.',
          '<strong>Google Business Profile integration.</strong> A link to your Google profile, and on-site reviews only where you have checked they do not mention clinical care.',
          '<strong>DentalMark or practice accreditation badges.</strong> Third-party trust signals that patients recognise.',
          '<strong>Team pages with photos and qualifications.</strong> Patients choose dentists based on who they will be treated by. A real photo and a list of qualifications converts better than a stock photo.',
          '<strong>Clear fee guides.</strong> Dental pricing anxiety is real. Practices that publish fee guides or Medicare/Child Dental Benefits Schedule information on the page reduce enquiry friction.',
          '<strong>Emergency dental landing page.</strong> "Emergency dentist [suburb]" is one of the highest-intent searches in dental. A dedicated emergency page targeting your suburb captures this traffic.',
        ],
      },
      { type: 'h2', text: 'Local SEO for dental practices', oneline: "how patients nearby find you, and what moves rankings." },
      {
        type: 'p',
        html: '"Dentist near me" and "[suburb] dentist" are the two highest-volume dental searches in Australia. Ranking in the Google Maps pack for those terms is determined primarily by Google Business Profile completeness, distance from the searcher, and website authority.',
      },
      {
        type: 'p',
        html: 'We set up Google Business Profile correctly for every dental project — service area, practice hours, treatment categories, photo uploads. We also build suburb-specific content into the site architecture where appropriate (a clinic in Parramatta should rank for "dentist Parramatta", "dentist North Parramatta", and "dentist Westmead").',
      },
      { type: 'h2', text: 'Further reading' },
      {
        type: 'p',
        html: 'Related reading for healthcare practices: <a href="/hire-website-builder/" class="color-green-900">hire a website developer in Australia</a>, <a href="/ndis-website-design/" class="color-green-900">NDIS website design</a>, <a href="/how-much-does-a-website-cost-australia/" class="color-green-900">what a website costs</a>, <a href="/pricing/" class="color-green-900">pricing</a>.',
      },
      { type: 'h2', text: 'Dental website design questions' },
      {
        type: 'faq',
        q: 'How much does a dental website cost in Australia?',
        a: 'Dental marketing agencies typically charge $3,000–$8,000 plus a monthly retainer. Our estimate depends on the pages, booking integration and features your practice needs; after a short call we send it in writing, phase by phase. Typical starting points are on our <a href="/pricing/" class="color-green-900">pricing page</a>.',
      },
      {
        type: 'faq',
        q: 'Can you integrate online booking into our dental website?',
        a: 'Yes. We integrate with HotDoc, Cliniko, Dental4Windows, and any booking system that provides an embed code or API. Online booking is the single biggest conversion improvement for most dental websites — patients who cannot book immediately often do not call back.',
      },
      {
        type: 'faq',
        q: 'Are patient testimonials allowed on dental websites under AHPRA guidelines?',
        a: 'Only if they are not about clinical care. Ahpra prohibits testimonials in advertising, and a testimonial means a positive statement about the clinical aspects of a service, such as symptoms, treatment, outcome or the dentist\'s skill. Reviews about non-clinical things like friendly staff or easy booking are allowed. Your website counts as advertising, so every review shown on it needs checking. Ahpra\'s testimonial tool explains the rules; for a specific case, check with your professional indemnity insurer or Ahpra.',
      },
      {
        type: 'faq',
        q: 'How long does it take to build a dental website?',
        a: 'Typically two to four weeks for a Business package site. We start with a private staging link so you can review, request edits, and sign off before going live. The most common delay is waiting for professional team photos — we recommend organising these early in the project.',
      },
      {
        type: 'faq',
        q: 'Do you build websites for specialist dental practices?',
        a: 'Yes — we work with general practices, specialists (orthodontists, periodontists, oral surgeons, endodontists), and multi-location group practices. Specialist websites have different keyword strategies and referral-network trust signals; we tailor the content and structure accordingly.',
      },
    ],
  },
  {
    slug: 'wordpress-vs-custom-website',
    answer: "WordPress is the better choice when several non-technical people publish content often or you depend on a specific plugin. A custom website is the better choice when speed, low maintenance and code ownership matter more. The build price is often similar. The difference over five years is mostly plugin, hosting and maintenance cost.",
    lastUpdated: "2026-12-26",
    image: '/assets/imgs/page/landing/wordpress-vs-custom-website.webp',
    imageAlt: 'WordPress plugin overhead compared with a fast custom Next.js build',
    metaTitle: 'WordPress vs Custom Website Australia | 5-Year Cost',
    metaDescription: 'WordPress vs a custom website in Australia. Real 5-year AUD costs, PageSpeed data, plugin and maintenance risk, and who each option actually suits.',
    eyebrow: 'Comparison',
    h1: 'WordPress vs a Custom Website in Australia',
    lead: 'WordPress powers around 43% of the web, so the question is fair: why build custom? This page gives the honest answer, including the cases where WordPress is genuinely the better choice for you.',
    priceTiers: [
      'starter',
      'business',
      'unlimited',
    ],
    schemaType: 'Service',
    breadcrumb: 'WordPress vs Custom',
    related: [
      { href: '/wix-vs-custom-website/', label: 'Wix vs custom website' },
      { href: '/squarespace-vs-custom-website/', label: 'Squarespace vs custom' },
      { href: '/webflow-vs-custom-website/', label: 'Webflow vs custom' },
      { href: '/how-much-does-a-website-cost-australia/', label: 'What a website costs in Australia' },
      { href: '/blog/wordpress-vs-nextjs-speed-australia/', label: 'WordPress vs Next.js speed data' },
    ],
    body: [
      { type: 'h2', text: 'The short version' },
      {
        type: 'p',
        html: 'WordPress is a content management system built in 2003 for blogging. It is enormously capable and enormously popular. It is also, in its typical small-business configuration — a page builder plus twenty plugins on shared hosting — slow, fragile, and expensive to keep running. A custom build on <a href="/nextjs-development/" class="color-green-900">Next.js</a> costs about the same up front and materially less over five years.',
      },
      { type: 'p', html: 'We will say plainly where WordPress wins, because it does win in some cases. Skip to the last section if that is what you are here for.' },
      { type: 'h2', text: 'Side by side' },
      {
        type: 'table',
        headers: [
          '',
          'WordPress (typical SMB setup)',
          'Custom (Next.js)',
        ],
        rows: [
          [
            'Mobile PageSpeed',
            '40–70',
            '88–98',
          ],
          [
            'Time to first byte',
            '400–800ms (shared hosting)',
            'Under 100ms (edge)',
          ],
          [
            'Ongoing plugin updates',
            'Weekly, breakage risk',
            'None — no plugins',
          ],
          [
            'Security surface',
            'Core + every plugin',
            'Static pages, minimal surface',
          ],
          [
            'Hosting cost',
            '$15–60/month',
            '$0 on a free hosting plan',
          ],
          [
            'Content editing',
            'Excellent — built for it',
            'Needs a CMS layer added',
          ],
          [
            'Who owns the code',
            'You (open source)',
            'You (full repo access)',
          ],
          [
            'Developer availability',
            'Very high',
            'High and growing',
          ],
        ],
      },
      { type: 'h2', text: 'The five-year cost, in AUD' },
      {
        type: 'p',
        html: 'Up-front price is the number everyone compares. It is the wrong number. Here is what each option actually costs over five years for a typical ten-page Australian small business site.',
      },
      {
        type: 'table',
        headers: [
          'Cost',
          'WordPress',
          'Custom (our Business package)',
        ],
        rows: [
          [
            'Initial build',
            '$2,000–4,000',
            '$1,500',
          ],
          [
            'Hosting (5 yrs)',
            '$1,200–3,600',
            '$0 (free hosting plan)',
          ],
          [
            'Premium plugins (5 yrs)',
            '$500–1,500',
            '$0',
          ],
          [
            'Maintenance (5 yrs)',
            '$3,000–9,000',
            '$0–4,740 (optional Care plan)',
          ],
          [
            'Five-year total',
            '$6,700–18,100',
            '$1,500–6,240',
          ],
        ],
      },
      {
        type: 'p',
        html: 'The maintenance line is the one that surprises people. WordPress maintenance is not optional — an unpatched plugin is how most small-business sites get compromised. A static custom build has no plugin layer to patch, so maintenance is a choice rather than a requirement.',
      },
      { type: 'h2', text: 'Why the speed gap exists' },
      {
        type: 'ul',
        items: [
          '<strong>Page builder CSS.</strong> Elementor and Divi load their full stylesheet on every page, including styles for elements that page never uses.',
          '<strong>Plugin JavaScript.</strong> The average WordPress site runs 20+ plugins, many adding render-blocking scripts.',
          '<strong>Server-side rendering on every request.</strong> WordPress executes PHP and queries a database for each visitor. A static build sends finished HTML.',
          '<strong>Shared hosting latency.</strong> Most SMB WordPress sites sit on shared hosting several hundred milliseconds away from the visitor.',
        ],
      },
      {
        type: 'p',
        html: 'We measured this rather than assuming it — see <a href="/blog/wordpress-vs-nextjs-speed-australia/" class="color-green-900">our PageSpeed comparison of real Australian sites</a>. Since <a href="/blog/wordpress-vs-nextjs-speed-australia/" class="color-green-900">Core Web Vitals</a> became a ranking factor in 2021, that gap is a ranking gap too.',
      },
      { type: 'h2', text: 'When WordPress is the better choice' },
      {
        type: 'p',
        html: 'Honestly: if several non-technical people need to publish content daily, WordPress is hard to beat. Its editing experience has had twenty years of refinement. If you are running a serious content-marketing operation with multiple writers, or you need a specific plugin ecosystem (complex membership tiers, LMS, certain booking systems), WordPress is the pragmatic answer.',
      },
      {
        type: 'p',
        html: 'We will tell you that before quoting, rather than after. If a headless CMS on top of a custom build is overkill for your situation, we say so.',
      },
      { type: 'h2', text: 'When custom is the better choice' },
      {
        type: 'ul',
        items: [
          'Your site is largely stable — services, pricing, contact, a handful of landing pages.',
          'Speed and search ranking matter to your lead flow.',
          'You are tired of plugin updates breaking your site.',
          'You want predictable costs with no platform fees.',
          'You want to own and move the code without asking anyone.',
        ],
      },
      {
        type: 'p',
        html: 'Typical starting prices for a custom build are on the <a href="/pricing/" class="color-green-900">pricing page</a>, and the wider market context is in <a href="/how-much-does-a-website-cost-australia/" class="color-green-900">what a website actually costs in Australia</a>.',
      },
      { type: 'h2', text: 'Common questions' },
      {
        type: 'faq',
        q: 'Is WordPress bad?',
        a: 'No. WordPress is excellent software and powers a large share of the web. The problem is the typical small-business configuration — a page builder plus many plugins on shared hosting — which is slow and needs constant maintenance. A well-run, lightweight WordPress install can perform well; it just takes deliberate effort that most SMB builds never receive.',
      },
      {
        type: 'faq',
        q: 'Can I edit a custom website myself?',
        a: 'Yes, if we add a CMS layer. For a site where content changes occasionally we usually recommend sending edits to us, which is included in the maintenance retainer. If you need daily self-service publishing we will add a headless CMS or recommend WordPress — whichever genuinely fits.',
      },
      {
        type: 'faq',
        q: 'Can you migrate my existing WordPress site?',
        a: 'Yes. We keep your URLs so existing search rankings carry over, set up redirects for anything that changes, and preserve your content. Migration is quoted as part of the build rather than as a separate surprise cost.',
      },
      {
        type: 'faq',
        q: 'What happens to my site if I stop working with you?',
        a: 'Nothing. You have full source code and repository access in your name, deployed to your own Vercel account where possible. Any developer can pick it up. There is no proprietary platform to be locked into.',
      },
      {
        type: 'faq',
        q: 'How much does a WordPress website cost in Australia?',
        a: 'A typical small business WordPress build runs $2,000 to $4,000 up front, plus $15 to $60 a month hosting, $500 to $1,500 in premium plugins over five years, and $50 to $150 a month maintenance if you want it kept patched. That lands between $6,700 and $18,100 across five years. A custom build from us starts at $1,500 for the same page count with free hosting available (for example Cloudflare Pages) and no plugin fees.',
      },
      {
        type: 'faq',
        q: 'Is WordPress cheaper than a custom website?',
        a: 'Cheaper up front sometimes, more expensive over five years almost always. Hosting, premium plugins and mandatory maintenance add up, while a static custom build has no plugin fees and can host free on a plan that allows business use. The five-year table above shows the difference.',
      },
    ],
    showPrices: true,
  },
  {
    slug: 'webflow-vs-custom-website',
    answer: "Webflow is the better choice if you want to edit the design visually and accept a monthly fee. A custom website is better if you want no platform fee, full code ownership or features such as logins and custom integrations. Over five years we estimate $3,380 to $7,940 for Webflow, including the build, against $1,500 for our ten-page custom package.",
    lastUpdated: "2026-12-26",
    image: '/assets/imgs/page/landing/webflow-vs-custom-website.webp',
    imageAlt: 'Webflow visual builder compared with a hand-built custom codebase',
    metaTitle: 'Webflow vs Custom Website Australia | 5-Year Cost',
    metaDescription: 'Webflow vs a custom website in Australia. Real 5-year AUD costs, platform fees, code ownership and export limits explained honestly.',
    eyebrow: 'Comparison',
    h1: 'Webflow vs a Custom Website in Australia',
    lead: 'Webflow is the best visual website builder available, and it produces genuinely good output. The trade-off is a monthly fee that never stops and a ceiling you eventually hit. This page explains where that ceiling sits.',
    priceTiers: [
      'starter',
      'business',
      'unlimited',
    ],
    schemaType: 'Service',
    breadcrumb: 'Webflow vs Custom',
    related: [
      { href: '/wix-vs-custom-website/', label: 'Wix vs custom website' },
      { href: '/squarespace-vs-custom-website/', label: 'Squarespace vs custom' },
      { href: '/wordpress-vs-custom-website/', label: 'WordPress vs custom' },
      { href: '/how-much-does-a-website-cost-australia/', label: 'What a website costs in Australia' },
      { href: '/nextjs-development/', label: 'Next.js development' },
    ],
    body: [
      { type: 'h2', text: 'Credit where it is due' },
      {
        type: 'p',
        html: 'Webflow is a serious tool. It outputs clean semantic HTML, its hosting is fast, and a skilled Webflow designer can build something that performs well and looks excellent. Compared with <a href="/wix-vs-custom-website/" class="color-green-900">Wix</a>, it is a different class of product. If someone tells you Webflow is a toy, they have not used it.',
      },
      {
        type: 'p',
        html: 'So the comparison here is not about quality. It is about cost structure, ownership, and what happens when you need something Webflow does not do.',
      },
      { type: 'h2', text: 'Side by side' },
      {
        type: 'table',
        headers: [
          '',
          'Webflow',
          'Custom (Next.js)',
        ],
        rows: [
          [
            'Mobile PageSpeed',
            '75–90',
            '88–98',
          ],
          [
            'Monthly platform fee',
            '$23–49 AUD, forever',
            '$0',
          ],
          [
            'Hosting',
            'Bundled, required',
            'Free on a business-friendly plan (e.g. Cloudflare Pages)',
          ],
          [
            'Code export',
            'Partial — no CMS or logic',
            'Full repository, yours',
          ],
          [
            'Custom backend logic',
            'Very limited',
            'Unlimited',
          ],
          [
            'Visual editing',
            'Excellent',
            'Needs a CMS layer added',
          ],
          [
            'Third-party integrations',
            'Good, within their ecosystem',
            'Anything with an API',
          ],
          [
            'Leaving the platform',
            'Rebuild required',
            'Move the repo, done',
          ],
        ],
      },
      { type: 'h2', text: 'The five-year cost, in AUD' },
      {
        type: 'table',
        headers: [
          'Cost',
          'Webflow',
          'Custom (our Business package)',
        ],
        rows: [
          [
            'Initial build',
            '$2,000–5,000',
            '$1,500',
          ],
          [
            'Platform fees (5 yrs)',
            '$1,380–2,940',
            '$0',
          ],
          [
            'Hosting (5 yrs)',
            'Included above',
            '$0 (free hosting plan)',
          ],
          [
            'Five-year total',
            '$3,380–7,940',
            '$1,500',
          ],
        ],
      },
      {
        type: 'p',
        html: 'The platform fee is the whole argument. It is modest monthly and substantial over five years, and it buys you nothing permanent — stop paying and the site goes offline.',
      },
      { type: 'h2', text: 'The export limitation people discover late' },
      {
        type: 'p',
        html: 'Webflow lets you export your code, which sounds like it solves the ownership problem. It does not, quite. The export gives you static HTML and CSS. It does not include the CMS, form handling, memberships, ecommerce, or any dynamic functionality. If your site uses Webflow CMS collections — and most do — an export leaves you with a shell.',
      },
      { type: 'p', html: 'This matters at exactly the moment it is most inconvenient: when you have outgrown the platform and want to move.' },
      { type: 'h2', text: 'Where Webflow hits its ceiling' },
      {
        type: 'ul',
        items: [
          '<strong>Custom backend logic.</strong> Anything requiring server-side processing, complex calculations, or a real database beyond CMS collections.',
          '<strong>Integrations outside the ecosystem.</strong> Connecting to an industry-specific booking system, an ERP, or a bespoke API usually means workarounds.',
          '<strong>Ecommerce at scale.</strong> Webflow Ecommerce is capable but limited on product variants, tax logic and fulfilment integrations.',
          '<strong>User accounts and dashboards.</strong> Memberships exist but are shallow. Anything resembling a real application belongs elsewhere.',
        ],
      },
      {
        type: 'p',
        html: 'If your website will only ever be a website, none of that matters. If it is heading toward being a <a href="/ecommerce-development/" class="color-green-900">store</a> or an <a href="/ai-web-development/" class="color-green-900">application</a>, the ceiling arrives sooner than expected.',
      },
      { type: 'h2', text: 'When Webflow is the right call' },
      {
        type: 'p',
        html: 'If you want to edit your own site visually, your needs are presentational rather than functional, and a monthly fee is acceptable to you — Webflow is a good choice and we will say so. Design-led businesses that redesign often get real value from it.',
      },
      { type: 'h2', text: 'When custom is the right call' },
      {
        type: 'p',
        html: 'If you want the fees to stop, you want the actual code, or you can see functionality on the horizon that a visual builder will not reach — build custom. Typical starting prices are on the <a href="/pricing/" class="color-green-900">pricing page</a>.',
      },
      { type: 'h2', text: 'Common questions' },
      { type: 'faq', q: "How much does it cost to have a Webflow website built?", a: "For a typical small business site in Australia, allow roughly $2,000 to $5,000 for the build, then about $23 to $49 a month for the site plan. Over five years that comes to about $3,380 to $7,940. These are our estimates, so check Webflow's current pricing before you decide." },
      { type: 'faq', q: "Is Webflow customisable?", a: "Yes, for design. You can control layout and styling closely and add custom code. The limits show up with server-side logic, large databases, user accounts and integrations outside Webflow's ecosystem, where a custom build is a better fit." },
      {
        type: 'faq',
        q: 'Is Webflow good for SEO?',
        a: 'Yes — genuinely. Webflow outputs clean semantic HTML, lets you control meta tags and canonical URLs, and generates a sitemap. It is one of the better builders for SEO. A custom build gives you more control over structured data and page-level performance, but Webflow is not an SEO problem the way some builders are.',
      },
      {
        type: 'faq',
        q: 'Can I export my Webflow site and host it elsewhere?',
        a: 'Partially. You can export static HTML and CSS, but the export excludes CMS collections, forms, memberships and ecommerce. For a purely static brochure site the export is usable. For anything using Webflow CMS, you are effectively rebuilding.',
      },
      {
        type: 'faq',
        q: 'How much does Webflow cost in Australia?',
        a: 'Site plans run roughly $23–49 AUD per month depending on tier, with ecommerce plans higher. Over five years that is approximately $1,380–2,940 in platform fees on top of whatever the initial build cost, and the fee never ends.',
      },
      {
        type: 'faq',
        q: 'Can you migrate a Webflow site to a custom build?',
        a: 'Yes. We rebuild the design faithfully, keep your URL structure so rankings carry over, set up redirects for anything that changes, and hand you the full repository. Most migrations take two to four weeks.',
      },
    ],
    showPrices: true,
  },
  {
    slug: 'freelancer-vs-web-design-agency',
    lastUpdated: "2026-12-26",
    answer: "Hire a freelancer for a small, simple site you can manage yourself: roughly $1,500 to $4,000 for ten pages in Australia. Hire an agency when you have many stakeholders and need formal project management: roughly $5,000 to $15,000. A small studio sits between the two, with direct access to the builder. Whichever you choose, keep the code and hosting in your own name.",
    image: '/assets/imgs/page/landing/freelancer-vs-web-design-agency.webp',
    imageAlt: 'Solo freelancer compared with a small web design studio team',
    metaTitle: 'Freelancer vs Web Design Agency Australia 2026',
    metaDescription: 'Freelancer vs agency for your Australian website. Real AUD rates, the risks of each, and how to tell which one your project actually needs.',
    eyebrow: 'Comparison',
    h1: 'Freelancer vs Web Design Agency in Australia',
    lead: 'A freelancer costs less and disappears more often. An agency costs more and you may never meet the person building your site. Here is the honest version of both, including where we sit.',
    priceTiers: [
      'starter',
      'business',
      'unlimited',
    ],
    schemaType: 'Service',
    breadcrumb: 'Freelancer vs Agency',
    related: [
      { href: '/guides/freelance-web-developer-rates-australia/', label: 'Freelance web developer rates' },
      { href: '/hire-website-builder/', label: 'Hire a website builder' },
      { href: '/how-much-does-a-website-cost-australia/', label: 'What a website costs in Australia' },
      { href: '/wordpress-vs-custom-website/', label: 'WordPress vs custom' },
      { href: '/pricing/', label: 'All pricing' },
    ],
    body: [
      { type: 'h2', text: 'What each actually costs in Australia' },
      {
        type: 'table',
        headers: [
          '',
          'Freelancer',
          'Agency',
          'Small studio',
        ],
        rows: [
          [
            'Hourly rate (AUD)',
            '$50–120',
            '$120–250',
            '$60–140',
          ],
          [
            'Typical 10-page site',
            '$1,500–4,000',
            '$5,000–15,000',
            '$1,500–3,500',
          ],
          [
            'Who you talk to',
            'The builder',
            'An account manager',
            'The builder',
          ],
          [
            'Who builds it',
            'The person you hired',
            'Often a junior developer or a subcontractor you never meet',
            'The person you hired',
          ],
          [
            'Availability after launch',
            'Variable',
            'Contracted',
            'Depends on the studio',
          ],
          [
            'Project management',
            'Usually none',
            'Formal',
            'Light',
          ],
        ],
      },
      {
        type: 'p',
        html: 'Agency pricing is not markup for its own sake — it covers project management, account handling, offices and staff. Whether that overhead buys you anything depends entirely on your project.',
      },
      { type: 'h2', text: 'The real risk with freelancers' },
      {
        type: 'p',
        html: 'It is not skill. Plenty of freelancers are excellent engineers. The risk is continuity: they take a full-time job, get busy with a larger client, or simply stop replying. If your website needs a change and the only person who understands it has vanished, you are rebuilding.',
      },
      {
        type: 'ul',
        items: [
          'No cover if they are sick, travelling, or between contracts.',
          'Code and hosting sometimes sit in accounts you do not control.',
          'Documentation is frequently thin, so the next person starts from scratch.',
          'Post-launch support depends on goodwill rather than an agreement.',
        ],
      },
      {
        type: 'p',
        html: 'This is manageable if you insist on the right things up front — repository access in your name, hosting under your account, and a written scope. Ask for those before you pay a deposit.',
      },
      { type: 'h2', text: 'The real risk with agencies' },
      {
        type: 'p',
        html: 'You are quoted by a salesperson, managed by an account manager, and built for by someone you never speak to — often a junior, often offshore, without that being disclosed. The cost of relaying every decision through a third party shows up as slow revisions and details lost in translation.',
      },
      {
        type: 'ul',
        items: [
          'The person who sold the project rarely builds it.',
          'Small changes go through a formal process and take a week.',
          'Some agencies host on proprietary platforms you cannot leave.',
          'Headcount and location claims are not always accurate.',
        ],
      },
      { type: 'p', html: 'Check who is actually building. Ask directly: who writes the code, and where are they? An agency that answers plainly is a good sign.' },
      { type: 'h2', text: 'Where we sit' },
      {
        type: 'p',
        html: 'Build First Site is a small studio. You deal directly with the engineer who writes your code, and your day-to-day contact is in Australia on Australian hours. There is no account manager relaying messages and no junior you never meet.',
      },
      {
        type: 'p',
        html: 'That structure is why our prices are lower than an agency quoting the same scope — there is no office, no sales layer and no overhead to recover. If you need formal project management across a large programme of work, we are not the right fit and will say so early rather than take the job.',
      },
      {
        type: 'p',
        html: 'More on how we work is on the <a href="/about/" class="color-green-900">about page</a>, and typical starting prices are on the <a href="/pricing/" class="color-green-900">pricing page</a>.',
      },
      { type: 'h2', text: 'Which one your project needs' },
      {
        type: 'ul',
        items: [
          '<strong>Freelancer</strong> — small budget, simple scope, you can manage the project yourself and you have vetted them properly.',
          '<strong>Agency</strong> — large budget, many stakeholders, formal process and contracted availability genuinely matter.',
          '<strong>Small studio</strong> — you want direct access to the builder and agency-grade output without agency overhead.',
        ],
      },
      { type: 'h2', text: 'Questions to ask before you hire anyone' },
      {
        type: 'ul',
        items: [
          'Who writes the code, and where are they based?',
          'Will the repository and hosting be in my name?',
          'What is the estimate based on, and what specifically triggers a variation?',
          'What happens if I want to work with someone else in two years?',
          'Can I see live sites you built, on their own domains?',
        ],
      },
      { type: 'p', html: 'A straight answer to all five is the strongest signal you will get, whichever option you choose.' },
      { type: 'h2', text: 'Further reading' },
      {
        type: 'p',
        html: 'The platform comparisons, if that is your next question: <a href="/wordpress-vs-custom-website/" class="color-green-900">WordPress vs custom</a>, <a href="/wix-vs-custom-website/" class="color-green-900">Wix vs custom</a>.',
      },
      { type: 'h2', text: 'Common questions' },
      {
        type: 'faq',
        q: 'Is a freelancer cheaper than an agency?',
        a: 'Usually, yes — roughly $1,500–4,000 for a ten-page site versus $5,000–15,000 from an agency in Australia. The saving is real, but so is the continuity risk. Protect yourself by insisting on repository and hosting access in your own name from day one.',
      },
      {
        type: 'faq',
        q: 'How do I know if a web design agency is actually Australian?',
        a: 'Ask directly who writes the code and where they are based. Check whether the phone number connects to a real person, whether the address is an office or a mailbox, and whether team photos are real rather than stock. Plenty of agencies presenting as local build offshore without disclosing it — the problem is the lack of disclosure, not the arrangement itself.',
      },
      {
        type: 'faq',
        q: 'What should I get at the end of a website project?',
        a: 'Full source code in a repository in your name, hosting under your own account, admin access to every service, and documentation of anything non-obvious. If any of that is withheld, you do not own your website — you are renting it.',
      },
      {
        type: 'faq',
        q: 'Is a small studio riskier than an agency?',
        a: 'It is a fair question. A smaller studio carries some of the same continuity risk as a freelancer, and pretending otherwise would be dishonest. What reduces it is that you get full code ownership and standard tooling — Next.js, a normal Git repository, your own Vercel account — so any competent developer can pick the project up tomorrow. Lock-in, not team size, is what actually strands people: a large agency that builds on its own proprietary CMS is far harder to leave.',
      },
    ],
    showPrices: true,
  },
  {
    slug: 'affordable-website-design-small-business',
    lastUpdated: '2026-12-08',
    format: 'v2',
    image: '/assets/imgs/page/landing/how-much-does-a-website-cost-australia.webp',
    imageAlt: "Illustration of a small shopfront beside a laptop showing a website, a piggy bank and a key for ownership",
    heroImage: '/assets/imgs/page/landing/affordable-website-design-hero.png',
    answer: "Affordable website design for a small business means a fair five-year cost, not just a low starting price. Our packages start at $499 for 3 to 5 pages, with no monthly platform fee and the code in your name, and we design your homepage free before you pay anything.",
    takeaways: ["Judge \"cheap\" over <b>five years</b>: platform fees add up faster than build prices.", "Our packages start at <b>$499</b>; see your homepage designed free first.", "Low cost comes from <b>no agency overhead</b>, not from cutting SEO, design or ownership.", "A cheap site is a false economy if you cannot own it, edit it or get found on Google."],
    metaTitle: 'Affordable Website Design for Small Business | From $499',
    metaDescription: 'Affordable website design for Australian small business from $499 AUD. Clear starting prices, no monthly fee, and you own the code. Free homepage design first.',
    eyebrow: 'Affordable',
    h1: 'Affordable Website Design for Small Business',
    lead: 'Most Australian agencies will not tell you a price until you have sat through a discovery call. Ours start at $499, every figure is published on this page, and there is no monthly fee afterwards because you own the code. You also get a free homepage design before you spend anything.',
    priceTiers: [
      'starter',
      'business',
      'unlimited',
    ],
    schemaType: 'Service',
    breadcrumb: 'Affordable Website Design',
    related: [
      { href: '/pricing/', label: 'All packages and prices' },
      { href: '/how-much-does-a-website-cost-australia/', label: 'What a website costs in Australia' },
      { href: '/small-business-website-checklist/', label: 'Small business website checklist' },
      { href: '/wix-vs-custom-website/', label: 'Wix vs custom website' },
      { href: '/hire-website-builder/', label: 'Hire a website builder' },
    ],
    body: [
      { type: 'h2', text: 'What affordable actually means here', oneline: "a low five-year cost and a site you own, not a low sticker price." },
      {
        type: 'p',
        html: 'Affordable is a word every agency uses and almost none of them define. Here is our definition: a starting price you can read before you contact us, no monthly platform fee, and full ownership of the code so you are never paying to stay.',
      },
      {
        type: 'p',
        html: 'A three to five page site is <strong>$499</strong>. Up to ten pages is <strong>$1,500</strong>. Ten pages or more is <strong>$3,500</strong>. E-commerce is <strong>$3,600</strong>. Those are the numbers, in AUD, before GST. Nothing changes unless the scope changes, and if it does we re-quote openly rather than quietly adding hours.',
      },
      { type: 'h2', text: 'Cheap is a five-year number, not a sticker price', oneline: "add up build, hosting and fees over five years to compare." },
      {
        type: 'p',
        html: 'There are cheaper quotes than ours in Australia. Some start under $400. If the sticker price is the only number you compare, we lose that comparison — so here is the number that actually decides what a website costs you.',
      },
      {
        type: 'p',
        html: 'A website has two costs: what you pay to have it built, and what you pay every month afterwards to keep it online and keep it yours. The second is the one nobody puts on a pricing page, and across five years it is usually the larger of the two.',
      },
      { type: 'p', html: '<strong>Five-year cost = build price + (monthly fee &times; 60) + the cost of rebuilding if you ever need to leave.</strong>' },
      {
        type: 'p',
        html: 'Our column of that sum is short: $499 to build, no monthly fee because you host it yourself, and nothing to pay if you leave because the repository is already yours. The other column depends on who you are comparing us with — so do the multiplication on whatever quote you are holding. If a provider will not tell you the monthly fee, or cannot say what happens to your site if you stop paying it, that is your answer.',
      },
      {
        type: 'p',
        html: 'The full platform-by-platform breakdown — what Wix, Squarespace, Shopify and Australian WordPress hosts actually charge, and which renewal prices jump — is on <a href="/website-hosting-cost-australia/" class="color-green-900">what website hosting costs</a>. For what drives the build price rather than the running cost, see <a href="/how-much-does-a-website-cost-australia/" class="color-green-900">what a website costs in Australia</a>.',
      },
      { type: 'h2', text: 'See your homepage designed before you pay anything', oneline: "judge the work on your own business first, free." },
      {
        type: 'p',
        html: 'Choosing a web designer is mostly guesswork. You look at their portfolio, you hope your project turns out the same, and you find out after you have paid a deposit.',
      },
      {
        type: 'p',
        html: 'So we removed that risk. Tell us about your business and we will design your homepage first, using your real business name, your services and your photos. You see the actual design for your business, not a template with someone else stretched across it.',
      },
      {
        type: 'ul',
        items: [
          '<strong>Completely free.</strong> No deposit, no commitment, no obligation to continue.',
          '<strong>Your business, not a sample.</strong> Real name, real services, real content.',
          '<strong>A design, not a live site.</strong> You get the homepage design so you can judge the quality before spending anything. The working build starts once you decide to go ahead.',
          '<strong>Yours to walk away from.</strong> If you do not like it, that is genuinely the end of it.',
        ],
      },
      { type: 'p', html: 'Ask for one from the <a href="/contact/" class="color-green-900">contact page</a> and tell us what the business does.' },
      { type: 'h2', text: 'Why we can charge $499 when agencies charge $5,000', oneline: "no sales team, no office overhead, and a modern stack." },
      { type: 'p', html: 'Not because the work is worse. Because the overhead is smaller and we do not have to recover it from you.' },
      {
        type: 'table',
        headers: [
          'Where agency money goes',
          'Do we have it?',
        ],
        rows: [
          [
            'Office lease in a capital city',
            'No',
          ],
          [
            'Sales team and account managers',
            'No - you talk to the person building it',
          ],
          [
            'Discovery and proposal phase billed to you',
            'No - prices are published',
          ],
          [
            'Project management overhead',
            'No',
          ],
          [
            'Actual design and development',
            'Yes - this is what you pay for',
          ],
        ],
      },
      {
        type: 'p',
        html: 'A $5,000 quote for a five page site is not five thousand dollars of building. It is roughly a thousand dollars of building and four thousand of everything else. We stripped out the everything else.',
      },
      { type: 'h2', text: 'What you still get at $499', oneline: "custom design, SEO foundations, a CMS and full code ownership." },
      {
        type: 'ul',
        items: [
          '<strong>Custom design.</strong> Not a template with your logo dropped in.',
          '<strong>Built on Next.js.</strong> The same stack large tech companies use, not a page builder.',
          '<strong>SEO from the first line.</strong> Semantic HTML, structured data, meta, sitemap - wired in during the build, not sold back to you later.',
          '<strong>Mobile first.</strong> Roughly 68% of Australian traffic is mobile, so that is where we start.',
          '<strong>Full code ownership.</strong> Repository and hosting in your name.',
          '<strong>Hosting included for year one</strong>, then free on a plan such as Cloudflare Pages for most small business sites.',
        ],
      },
      {
        type: 'p',
        html: 'Nothing is withheld to make a cheaper tier look worse. The only variable is how many pages you need - the full breakdown is on the <a href="/pricing/" class="color-green-900">pricing page</a>.',
      },
      { type: 'h2', text: 'When cheap is a false economy', oneline: "situations where the lowest quote costs more later." },
      { type: 'p', html: 'Worth saying plainly, because it is the honest part of a page like this. Cheap becomes expensive when:' },
      {
        type: 'ul',
        items: [
          'The site is built on a platform you cannot leave, so moving means paying to rebuild.',
          'SEO was not included, so nobody finds it and you pay a second agency to retrofit it.',
          'You do not get the code, so every small change has to go back through them.',
          'It is a template thousands of other businesses are using, so it builds no distinctiveness.',
          'There is a monthly fee that never ends and buys you nothing you keep.',
        ],
      },
      {
        type: 'p',
        html: 'A $20 a month builder is $1,200 over five years and you own nothing at the end of it. We set the real numbers out in <a href="/how-much-does-a-website-cost-australia/" class="color-green-900">what a website actually costs in Australia</a> and in <a href="/wix-vs-custom-website/" class="color-green-900">Wix vs a custom website</a>.',
      },
      { type: 'h2', text: 'Who this suits', oneline: "new businesses, sole traders and small service businesses." },
      {
        type: 'p',
        html: 'Tradies, cafes, clinics, agents, consultants, retailers - any Australian small business that needs a credible site that brings in enquiries and does not want to spend five figures finding out whether it works. If you are in the trades specifically, the <a href="/tradie-website-design/" class="color-green-900">tradie website page</a> covers suburb pages and click-to-call in more detail.',
      },
      { type: 'h2', text: 'Common questions' },
      {
        type: 'faq',
        q: 'How much is a landing page?',
        a: 'A single landing page falls inside our Starter package at $499 AUD, which covers three to five pages — so a one-page build costs the same as a small site and you may as well use the pages. Across the market a standalone landing page runs roughly $500 to $2,500 depending on whether the design is custom and whether copy is included.',
      },
      {
        type: 'faq',
        q: 'How much does a small business website cost in Australia?',
        a: 'Ours are published: $499 AUD for three to five pages, $1,500 for up to ten pages, $3,500 for ten pages or more, and $3,600 for e-commerce. Australian agencies commonly quote $3,000 to $10,000 for the same scope. Your own estimate depends on what your project needs.',
      },
      {
        type: 'faq',
        q: 'Is the free homepage design really free?',
        a: 'Yes. You tell us about the business, we design your homepage using your real content, and you look at it. No deposit, no commitment, no obligation to continue. It is a design rather than a working site - the build begins only if you decide to go ahead.',
      },
      {
        type: 'faq',
        q: 'Is a cheap website going to look cheap?',
        a: 'It should not, and you do not have to take our word for it. Open hsracegear.com, mobilearmour.com.au or banishshoes.com and run a speed test on any of them. Then ask for the free homepage design and judge your own before paying anything.',
      },
      {
        type: 'faq',
        q: 'What is not included in the price?',
        a: 'Domain registration (roughly $15 to $20 a year), premium stock imagery or paid fonts if you specifically request them, and any third-party subscriptions such as an email marketing platform. Hosting is included for the first year. We tell you before you commit, not after.',
      },
      {
        type: 'faq',
        q: 'Why is this so much cheaper than the quotes I am getting?',
        a: 'Because a large part of an agency quote is office lease, sales staff, account management and an unpaid discovery phase recovered across clients. We do not carry that overhead, so the price reflects the build rather than the business around it.',
      },
    ],
    showPrices: true,
  },
  {
    slug: 'small-business-website-redesign',
    lastUpdated: "2026-12-26",
    answer: "Redesign when the site looks dated but the platform underneath is sound. Rebuild when it is slow, hard to edit or limited by its platform, because a new look will not fix those. To protect your Google rankings, keep your URLs or redirect every one that changes, and carry your page content across.",
    metaTitle: 'Small Business Website Redesign Australia',
    metaDescription: 'Keep your rankings, fix what is losing enquiries, own the code. Free homepage design before you commit.',
    eyebrow: 'Redesign',
    h1: 'Small Business Website Redesign',
    lead: 'You already have a website. It is slow, it looks dated, or it simply is not bringing in enquiries — and you are not sure whether to patch it or start again. This page is about making that decision properly, and what a redesign costs if you go ahead.',
    priceTiers: [
      'starter',
      'business',
      'unlimited',
    ],
    schemaType: 'Service',
    breadcrumb: 'Website Redesign',
    related: [
      { href: '/affordable-website-design-small-business/', label: 'Affordable website design' },
      { href: '/blog/signs-website-losing-customers/', label: 'Signs your site is losing customers' },
      { href: '/pricing/', label: 'All packages and prices' },
      { href: '/wordpress-vs-custom-website/', label: 'WordPress vs custom' },
      { href: '/how-much-does-a-website-cost-australia/', label: 'What a website costs' },
    ],
    body: [
      { type: 'h2', text: 'Redesign or rebuild? They are not the same thing' },
      {
        type: 'p',
        html: 'People use the words interchangeably and they should not. A redesign changes how the site looks and reads while keeping the underlying platform. A rebuild replaces the platform underneath as well.',
      },
      {
        type: 'p',
        html: 'The distinction matters because a redesign cannot fix a technical problem. If the site is slow because it is running a page builder and twenty plugins, a new coat of paint leaves it exactly as slow. You will have spent money and changed nothing that was costing you enquiries.',
      },
      {
        type: 'table',
        headers: [
          'If the problem is...',
          'You need a...',
        ],
        rows: [
          [
            'It looks dated but works fine',
            'Redesign',
          ],
          [
            'Slow on mobile, poor PageSpeed',
            'Rebuild',
          ],
          [
            'Nobody can find it on Google',
            'Rebuild, usually',
          ],
          [
            'Content is wrong or thin',
            'Redesign plus new copy',
          ],
          [
            'Cannot edit it without a developer',
            'Rebuild',
          ],
          [
            'Locked into a platform you want to leave',
            'Rebuild',
          ],
        ],
      },
      {
        type: 'p',
        html: 'We quote both the same way, so there is no incentive for us to push you toward the larger job. If a redesign genuinely solves it, we will say so.',
      },
      { type: 'h2', text: 'How to tell whether your website is the problem' },
      { type: 'p', html: 'Before spending anything, check three things. All three are free and take about ten minutes.' },
      {
        type: 'ol',
        items: [
          '<strong>Run PageSpeed Insights on mobile.</strong> Under 50 is a genuine problem — Core Web Vitals have been a ranking factor since 2021. Our <a href="/website-speed-checker/" class="color-green-900">speed checker</a> does this without the jargon.',
          '<strong>Open your own site on your phone, on mobile data.</strong> Not on office wifi. Roughly 68% of Australian traffic is mobile and that is the experience most of your visitors actually get.',
          '<strong>Search your business name plus your suburb in Google.</strong> If you do not appear, the issue may be your Google Business Profile rather than the website — that is covered in <a href="/guides/get-your-business-on-google/" class="color-green-900">how to get your business on Google</a>.',
        ],
      },
      {
        type: 'p',
        html: 'The symptoms worth acting on are set out in more detail in <a href="/blog/signs-website-losing-customers/" class="color-green-900">signs your website is losing you customers</a>.',
      },
      { type: 'h2', text: 'The part people worry about: losing your Google rankings' },
      {
        type: 'p',
        html: 'This is the most common reason businesses put off a redesign, and the concern is legitimate. Rankings are lost in redesigns regularly. They are lost for predictable reasons, all of which are avoidable.',
      },
      {
        type: 'ul',
        items: [
          '<strong>URLs changed with no redirects.</strong> Every old address must 301 to its new equivalent. Skip this and every page that ranked starts again from nothing.',
          '<strong>Content cut in the name of a cleaner design.</strong> The text you removed is often exactly what was ranking. Keep it, restructure it.',
          '<strong>Page titles rewritten for brand voice.</strong> If the old title matched what people search and the new one is clever instead, the match is gone.',
          '<strong>The staging site left open to Google.</strong> A duplicate of your site competing with itself, then indexed instead of the real one.',
          '<strong>Nobody checked afterwards.</strong> Search Console tells you within days if something broke. Most people never look.',
        ],
      },
      {
        type: 'p',
        html: 'We map every existing URL before touching anything, redirect the lot, and re-check indexing in Search Console after launch. It is unglamorous and it is the difference between a redesign that keeps your traffic and one that quietly resets it.',
      },
      { type: 'h2', text: 'What a redesign costs' },
      {
        type: 'p',
        html: 'Australian agencies typically quote $5,000 to $15,000 for a redesign of the same size. The gap is overhead rather than output, which we break down on the <a href="/affordable-website-design-small-business/" class="color-green-900">affordable website design page</a>.',
      },
      {
        type: 'p',
        html: 'Every project is different, so we do not quote off a price list. Tell us what you need, we talk it through on a short call, and you get a written estimate, broken into phases if that suits your budget. Typical starting points are on our <a href="/pricing/" class="color-green-900">pricing page</a>.',
      },
      { type: 'h2', text: 'What carries over, and what does not' },
      {
        type: 'table',
        headers: [
          'Asset',
          'Carries over?',
        ],
        rows: [
          [
            'Your domain name',
            'Yes — you keep it',
          ],
          [
            'Existing Google rankings',
            'Yes, if redirects are done properly',
          ],
          [
            'Your written content',
            'Yes — we restructure rather than discard',
          ],
          [
            'Photos and logo',
            'Yes',
          ],
          [
            'Google Business Profile and reviews',
            'Yes — unaffected by the site',
          ],
          [
            'The old CMS and its plugins',
            'No — that is usually the point',
          ],
          [
            'Old hosting account',
            'No — you move to your own, free on a plan such as Cloudflare Pages for most sites',
          ],
        ],
      },
      { type: 'h2', text: 'See it before you commit' },
      {
        type: 'p',
        html: 'Redesigns are harder to commit to than new builds, because you already have something and you are being asked to risk it. So we design your new homepage first, free, using your real content — you compare it directly against what you have now before spending anything. It is a design rather than a working site; the build starts only if you decide to go ahead. Ask from the <a href="/contact/" class="color-green-900">contact page</a>.',
      },
      { type: 'h2', text: 'Common questions' },
      {
        type: 'faq',
        q: 'Will a website redesign hurt my Google rankings?',
        a: 'It can, and this is the main reason redesigns go wrong. Rankings drop when URLs change without 301 redirects, when content that was ranking gets cut, or when page titles are rewritten away from what people actually search. Done properly — full URL map, redirects in place, content kept, indexing checked in Search Console afterwards — rankings carry over and usually improve, because the new site is faster.',
      },
      {
        type: 'faq',
        q: 'How much does a small business website redesign cost in Australia?',
        a: 'Redesigns sometimes come in slightly under a new build because the content already exists. Our own estimate depends on your project; typical starting points are on our <a href="/pricing/" class="color-green-900">pricing page</a>.',
      },
      {
        type: 'faq',
        q: 'How long does a website redesign take?',
        a: 'Two to three weeks for up to ten pages, three to four for larger sites. The biggest variable is how quickly you approve the design and supply any new content. Your existing site stays live the whole time — we build on a private staging link and switch over only when you are happy.',
      },
      {
        type: 'faq',
        q: 'Can you redesign my WordPress site without rebuilding it?',
        a: 'Yes, if the problem is genuinely visual. But if the site is slow, insecure or painful to edit, a redesign leaves all of that in place and you will be back in eighteen months. We will tell you honestly which one your situation calls for rather than quoting whichever is larger.',
      },
      {
        type: 'faq',
        q: 'Do I lose my domain or email during a redesign?',
        a: 'No. Your domain stays yours and email is unaffected — it runs on separate DNS records that we do not touch. The only change is where the website itself is hosted, and that happens in a single switchover once you have approved everything.',
      },
    ],
  },
  {
    slug: 'website-design-quote',
    lastUpdated: "2026-12-26",
    answer: "To get an accurate website quote, send the number of pages, the features you need (bookings, payments, logins), examples of sites you like, and your deadline. We reply with a written estimate within one business day, with no meeting required. A good quote lists what is included, what is excluded, the timeline and who owns the code.",
    inlineForm: true,
    metaTitle: 'Website Design Quote Australia | Written Estimate',
    metaDescription: 'Get a website design quote: a written estimate after a short call, starting prices published from $499, and a free homepage design before you commit.',
    eyebrow: 'Get a quote',
    h1: 'Website Design Quote — A Written Estimate After a Short Call',
    lead: 'You want a number. Most agencies want a discovery call first. Ours are already published, and a written quote for your specific project comes back within one business day — no meeting required unless you want one.',
    priceTiers: [
      'starter',
      'business',
      'unlimited',
    ],
    schemaType: 'Service',
    breadcrumb: 'Website Design Quote',
    related: [
      { href: '/guides/freelance-web-developer-rates-australia/', label: 'Freelance web developer rates' },
      { href: '/pricing/', label: 'All packages and prices' },
      { href: '/affordable-website-design-small-business/', label: 'Affordable website design' },
      { href: '/hire-website-builder/', label: 'Website developers for small business' },
      { href: '/how-long-does-it-take-to-build-a-website/', label: 'How long a build takes' },
    ],
    body: [
      { type: 'h2', text: 'The prices before you ask' },
      {
        type: 'p',
        html: 'Every quote we send starts from these figures. They are published so you can rule us in or out before spending any time on a conversation.',
      },
      {
        type: 'p',
        html: 'Three to five pages <strong>$499</strong>. Up to ten pages <strong>$1,500</strong>. Ten pages or more <strong>$3,500</strong>. E-commerce or a web app <strong>$3,600</strong>. Custom software from <strong>$4,000</strong>. All AUD, GST not included, hosting covered for year one. The full breakdown is on the <a href="/pricing/" class="color-green-900">pricing page</a>.',
      },
      { type: 'h2', text: 'What we need from you' },
      { type: 'p', html: 'Four things. It takes about two minutes to write and you do not need to know anything technical.' },
      {
        type: 'ol',
        items: [
          '<strong>What the business does</strong>, in a sentence.',
          '<strong>What the website needs to achieve</strong> — enquiries, bookings, online sales, or simply looking credible.',
          '<strong>Roughly how many pages</strong>, or just a list of the things you want to explain.',
          '<strong>Anything it must connect to</strong> — a booking system, a payment provider, a CRM.',
        ],
      },
      { type: 'p', html: 'If you are not sure about any of it, say so and we will work it out. A vague brief is normal and it is not a reason to delay asking.' },
      { type: 'h2', text: 'What you get back' },
      {
        type: 'ul',
        items: [
          '<strong>A written scope</strong> listing exactly what is included, so there is nothing to argue about later.',
          '<strong>A clear written estimate.</strong> Not an open-ended hourly rate. Broken into phases where that suits your budget, and if the scope changes we re-estimate openly.',
          '<strong>A delivery date.</strong>',
          '<strong>A free homepage design</strong>, if you want one — your real business name, services and photos, so you can judge the work before spending anything. It is a design rather than a working site; the build starts only if you go ahead.',
        ],
      },
      { type: 'p', html: 'Within one business day. No obligation attached to any of it.' },
      { type: 'h2', text: 'What the quote includes as standard' },
      { type: 'p', html: 'These are not line items we add on. Every package has them, which is why the quote is one number rather than a menu.' },
      {
        type: 'ul',
        items: [
          'Custom design — not a template with your logo dropped in',
          'Mobile-first build, because roughly 68% of Australian traffic is mobile',
          'SEO wired in during the build: semantic HTML, structured data, meta, sitemap',
          'A CMS so you can edit your own content',
          'Analytics and Google Search Console configured',
          'Full ownership of the code, domain and hosting account',
          'Hosting included for the first year',
        ],
      },
      { type: 'h2', text: 'How to compare our quote against the others' },
      {
        type: 'p',
        html: 'Get more than one. Then ask every provider the same five questions — the answers are what make a $3,000 quote and a $12,000 quote genuinely comparable.',
      },
      {
        type: 'ol',
        items: [
          'Is the design custom or a template?',
          'What are the total costs in year one and year two, including hosting?',
          'Who owns the code, domain and hosting account at the end?',
          'What exactly is included for SEO?',
          'Who writes the code, and where are they based?',
        ],
      },
      {
        type: 'p',
        html: 'We answer all five in the quote without being asked. The wider market context is in <a href="/how-much-does-a-website-cost-australia/" class="color-green-900">the average cost of website design for small business</a>.',
      },
      { type: 'h2', text: 'Ready when you are' },
      {
        type: 'p',
        html: 'Send the four things above from the <a href="/contact/" class="color-green-900">contact page</a> and we will reply within one business day to set up a short call, then send a scope, an estimate and a timeline.',
      },
      { type: 'h2', text: 'Common questions' },
      {
        type: 'faq',
        q: 'How do I get a website design quote?',
        a: 'Tell us what the business does, what the website needs to achieve, roughly how many pages, and anything it has to connect to. That is enough for a written scope and estimate, back within one business day. No discovery call required unless you want one.',
      },
      {
        type: 'faq',
        q: 'Is the quote free?',
        a: 'Yes, and so is the homepage design if you want one. There is no charge and no obligation at any point before you decide to go ahead.',
      },
      {
        type: 'faq',
        q: 'Will the price change once work starts?',
        a: 'The estimate is based on the agreed scope. It only changes if the scope changes, and if it does we re-estimate openly rather than adding hours quietly. Payment is split 50% to start and 50% on launch.',
      },
      {
        type: 'faq',
        q: 'Do I have to get on a call first?',
        a: 'No. Some people prefer one and we are happy to book it, but a written quote does not depend on it. Our prices are published precisely so you can assess us without sitting through a sales conversation.',
      },
      {
        type: 'faq',
        q: 'How quickly can you start?',
        a: 'Usually within a week of approving the scope. A three to five page site takes five to seven business days from there, up to ten pages two to three weeks, e-commerce four to six weeks. Full detail is on how long a website takes to build.',
      },
    ],
    showPrices: true,
  },
  {
    slug: 'web-design-canberra',
    lastUpdated: "2026-12-26",
    answer: "Local Canberra agencies commonly quote $4,000 to $10,000 for a business website. Build First Site works with ACT businesses remotely, with a day-to-day contact in Australia, and designs your homepage free before you pay. A three to five page site takes five to seven business days, and you own the source code.",
    metaTitle: "Web Design Canberra | Web Developer for ACT Business",
    metaDescription: 'Web design Canberra: modern websites, local SEO included, a free homepage design before you commit, and you own the code.',
    eyebrow: 'Canberra, ACT',
    h1: "Web Design & Web Development Canberra",
    lead: 'Canberra businesses pay Sydney-adjacent rates for web design without the Sydney market choice. We will design your homepage free before you spend anything.',
    priceTiers: [
      'starter',
      'business',
      'unlimited',
      'ecommerce',
    ],
    schemaType: 'Service',
    breadcrumb: 'Web Design Canberra',
    areaServed: { '@type': 'City', name: 'Canberra' },
    geo: { region: 'AU-ACT', placename: 'Canberra', latitude: -35.2809, longitude: 149.13 },
    related: [
      { href: '/pricing/', label: 'All packages and prices' },
      { href: '/web-design-sydney/', label: 'Web design Sydney' },
      { href: '/affordable-website-design-small-business/', label: 'Affordable website design' },
      { href: '/website-design-quote/', label: 'Get an estimate' },
      { href: '/how-much-does-a-website-cost-australia/', label: 'What a website costs' },
    ],
    body: [
      { type: 'h2', text: 'What a website costs in Canberra in 2026' },
      {
        type: 'p',
        html: 'Canberra sits in an awkward place on price. Local agencies commonly quote $4,000 to $10,000 for a business website — close to Sydney rates — while the market has far fewer studios competing, so quotes are less disciplined than they would be in Melbourne or Brisbane.',
      },
      {
        type: 'p',
        html: 'The wider market numbers are in <a href="/how-much-does-a-website-cost-australia/" class="color-green-900">what a website costs in Australia</a>.',
      },
      {
        type: 'p',
        html: 'Every project is different, so we do not quote off a price list. Tell us what you need, we talk it through on a short call, and you get a written estimate, broken into phases if that suits your budget. Typical starting points are on our <a href="/pricing/" class="color-green-900">pricing page</a>.',
      },
      { type: 'h2', text: 'See your homepage designed before you pay anything' },
      {
        type: 'p',
        html: 'Tell us what the business does and we will design your homepage using your real name, services and photos — free, no deposit, no obligation. It is a design rather than a working site; the build starts only if you decide to go ahead. Ask from the <a href="/contact/" class="color-green-900">contact page</a>.',
      },
      { type: 'h2', text: 'Canberra industries we build for' },
      {
        type: 'ul',
        items: [
          '<strong>Government-adjacent consulting and services.</strong> Canberra has an unusually high concentration of consultancies, contractors and professional services firms whose clients include federal departments. Those buyers judge credibility quickly, and a dated website costs you before the first conversation.',
          '<strong>Trades across the ACT and Queanbeyan.</strong> Belconnen, Gungahlin, Woden, Tuggeranong and across the NSW border — suburb-level search is where trade work actually gets found.',
          '<strong>Allied health and clinics.</strong> Canberra has a large, well-serviced healthcare sector where online booking is now expected rather than a differentiator.',
          '<strong>Hospitality in Braddon, Kingston and Manuka.</strong> Direct bookings rather than commission to a platform.',
          '<strong>Education and training providers.</strong> A university city with a steady market for course and enrolment sites.',
        ],
      },
      { type: 'h2', text: 'Why Canberra search is winnable' },
      {
        type: 'p',
        html: 'Canberra is a smaller search market than the eastern capitals, and that works in your favour. There are fewer businesses competing for the same local terms, so a properly built site with correct local schema and suburb-level pages can reach page one faster here than the same effort would in Sydney.',
      },
      {
        type: 'p',
        html: 'We include Google Business Profile setup and local schema in every Canberra project — the two things with the largest effect on appearing in the Maps pack for ACT searches. If you want to do that part yourself first, <a href="/guides/get-your-business-on-google/" class="color-green-900">our guide to getting your business on Google</a> walks through it free.',
      },
      { type: 'h2', text: 'Canberra suburbs and regions we work across' },
      {
        type: 'p',
        html: 'We work with businesses across <strong>Canberra City, Belconnen, Gungahlin, Woden Valley, Tuggeranong, Braddon, Kingston, Manuka, Dickson, Fyshwick, Mitchell</strong> and across the border in <strong>Queanbeyan</strong> and the wider ACT region.',
      },
      { type: 'p', html: 'Delivery is remote, so your location within the ACT makes no difference to what we build or what it costs.' },
      { type: 'h2', text: 'The timezone question' },
      {
        type: 'p',
        html: 'Canberra runs on AEST/AEDT, the same clock as Sydney and Melbourne. Your day-to-day contact is in Australia on Australian hours, and work happens overnight your time — so questions sent in the afternoon are usually answered by the following morning.',
      },
      { type: 'h2', text: 'What is included in every build' },
      {
        type: 'ul',
        items: [
          'Custom design — not a template with your logo dropped in',
          'Mobile-first build, because roughly 68% of Australian traffic is mobile',
          'SEO wired in during development: semantic HTML, structured data, meta, sitemap',
          'Google Business Profile setup and local schema for ACT search',
          'A CMS so you can edit your own content',
          'Full ownership of the code, domain and hosting account',
          'Hosting included for the first year',
        ],
      },
      {
        type: 'p',
        html: 'Nothing is held back to make a cheaper option look worse. Typical starting points are on the <a href="/pricing/" class="color-green-900">pricing page</a>.',
      },
      { type: 'h2', text: 'Canberra web design questions' },
      { type: 'faq', q: "Do you do web development in Canberra as well as web design?", a: "Yes. The same engineer designs and builds the site, so web design and web development are one job. That covers business websites, booking and payment features, customer portals and internal tools for ACT businesses." },
      {
        type: 'faq',
        q: 'How do I hire a web developer in Canberra?',
        a: 'Send a short description of your business and what the site needs to do through the form on this page, or book a free call. Within one business day you get a written scope and estimate, and we design your homepage free before you commit — so you are judging real work rather than a proposal.',
      },
      {
        type: 'faq',
        q: 'Can I speak directly to the developer building my Canberra website?',
        a: 'Yes. You deal with the engineer who writes your code, not an account manager or a sales team. The person who scopes the work is the person who builds it, and your day-to-day contact and meetings are handled from Australia.',
      },
      {
        type: 'faq',
        q: 'Can you build a website for my product or app, not just a brochure site?',
        a: 'Yes. Alongside marketing sites we build product sites, customer portals, booking systems, dashboards, e-commerce stores and the automations behind them, and connect them to the tools you already use. If your product needs a public face plus accounts, payments or a login, that is scoped as a custom build rather than a template.',
      },
      {
        type: 'faq',
        q: 'How much does a website cost in Canberra?',
        a: 'It depends on what you need: the number of pages, features such as bookings, payments or logins, and any integrations. After a short call we send a written estimate, broken into phases if that suits your budget. Typical starting points are on our <a href="/pricing/" class="color-green-900">pricing page</a>.',
      },
      {
        type: 'faq',
        q: 'Are you based in Canberra?',
        a: 'No. We work with Canberra businesses remotely and say so plainly rather than implying a local office. Your contact is in Australia on AEST hours, you get a live staging link from the first week, and the price is lower than a local agency carrying premises costs.',
      },
      {
        type: 'faq',
        q: 'Can you help my Canberra business rank in Google Maps?',
        a: 'Google Business Profile setup and local schema markup are included in every Canberra project, and those are the two elements with the biggest effect on Maps visibility. We cannot promise a specific ranking and anyone who does is guessing — what we can promise is that the technical foundation will not be what holds you back.',
      },
      {
        type: 'faq',
        q: 'How long does a Canberra website take to build?',
        a: 'Five to seven business days for three to five pages, two to three weeks for up to ten, four to six weeks for e-commerce. The biggest variable is how quickly you supply content — builds that run long are almost always waiting on copy or photos rather than on development.',
      },
      {
        type: 'faq',
        q: 'Do I own the website?',
        a: 'Completely. Source code, repository and hosting account in your name, deployed to your own Vercel account where possible. You can move to another developer at any time and nothing breaks. Several Australian agencies build on proprietary systems that require a rebuild to leave, and that is rarely disclosed upfront.',
      },
    ],
  },
  {
    slug: 'website-hosting-cost-australia',
    answer: "Hosting a small business website in Australia costs $0 to about $65 AUD a month. A static or Next.js site hosts free on Cloudflare Pages at normal small business traffic. WordPress needs paid hosting, typically $9 to $65 a month, and Vercel needs its US$20 Pro plan for business use.",
    metaTitle: 'How Much Does Website Hosting Cost? (Australia, 2026)',
    metaDescription: 'What website hosting actually costs in Australia: per month, per year, free options, and every platform compared in AUD. Checked September 2026.',
    eyebrow: 'Australia · 2026',
    h1: 'How much does website hosting cost?',
    lead: 'Short answer: $0 to about $65 AUD a month for a small business website, and a large share of Australian businesses are paying at the top of that range for something they could get free. Here is every number, checked in September 2026.',
    schemaType: 'Article',
    lastUpdated: '2026-12-08',
    breadcrumb: 'Website Hosting Cost',
    priceTiers: [
      'starter',
      'business',
    ],
    related: [
      { href: '/how-much-does-a-website-cost-australia/', label: 'What a website costs in Australia' },
      { href: '/affordable-website-design-small-business/', label: 'The five-year cost comparison' },
      { href: '/pricing/', label: 'All packages and prices' },
      { href: '/wix-vs-custom-website/', label: 'Wix vs a custom website' },
      { href: '/hire-website-builder/', label: 'Hire someone to build a website' },
    ],
    body: [
      { type: 'h2', text: 'Quick answer' },
      {
        type: 'p',
        html: 'For a typical Australian small business website, hosting costs <strong>$0 to $65 AUD per month</strong>. Where you land depends almost entirely on what the site is built with, not on how good it is.',
      },
      {
        type: 'table',
        headers: [
          'If your site is…',
          'Monthly (AUD)',
          'Yearly (AUD)',
        ],
        rows: [
          [
            'A modern static or Next.js build',
            '$0',
            '$0',
          ],
          [
            'WordPress on Australian shared hosting',
            '$9 - $65',
            '$108 - $780',
          ],
          [
            'Built on Wix',
            '$21 - $55',
            '$252 - $660',
          ],
          [
            'Built on Squarespace',
            '$17 - $62',
            '$204 - $744',
          ],
          [
            'A Shopify store',
            '$52 - $575',
            '$624 - $6,900',
          ],
          [
            'On AWS or a managed VPS',
            '$50 - $200+',
            '$600 - $2,400+',
          ],
        ],
      },
      {
        type: 'p',
        html: 'Everything below breaks those numbers down. All figures are AUD and were checked in <strong>September 2026</strong> — platform pricing changes, so treat them as a guide and check the provider before you commit.',
      },
      { type: 'h2', text: 'Website hosting cost per month' },
      { type: 'p', html: 'The honest version is that "hosting" now means two different things, and conflating them is why people get confused by the price range.' },
      {
        type: 'ul',
        items: [
          '<strong>Hosting in the old sense</strong> — renting server space to put files on. For a static or modern JavaScript site this is genuinely free at small-business traffic levels, and has been for years.',
          '<strong>A platform subscription</strong> — Wix, Squarespace, Shopify. The hosting is bundled, but you are really paying for the editor, the templates and the right to keep the site switched on. Stop paying and the site goes down.',
        ],
      },
      {
        type: 'p',
        html: 'That distinction is the whole game. A $50 a month Squarespace bill is not $50 of hosting. It is a few cents of hosting and $50 of software rental.',
      },
      { type: 'h2', text: 'Website hosting cost per year' },
      { type: 'p', html: 'Multiply by twelve, but watch for two things that catch people out.' },
      {
        type: 'p',
        html: '<strong>Annual billing discounts.</strong> Most platforms cut 20-30% for paying yearly. Squarespace Business is about $40/month billed monthly and about $28/month billed annually — roughly $144 a year difference for the same product.',
      },
      {
        type: 'p',
        html: '<strong>Introductory pricing that expires.</strong> This is the big one in Australian shared hosting, and it is covered in the WordPress section below.',
      },
      { type: 'h2', text: 'Can you host a website for free?' },
      {
        type: 'p',
        html: '<strong>Yes — properly free, not a trial.</strong> If your site is a static build or a modern framework like Next.js, Vercel and Cloudflare Pages both host it at no cost, with SSL, a global CDN and automatic deployments included.',
      },
      {
        type: 'p',
        html: 'This is not a loophole or a downgrade. It is how a large share of the modern web is served. The free tiers are generous enough that most small business sites will never approach the limits — Cloudflare Pages, for instance, allows 500 builds a month with unlimited static requests and unlimited bandwidth, no card required.',
      },
      {
        type: 'p',
        html: 'What free hosting cannot do is run WordPress, or anything else that needs a database and PHP running constantly. That is the real reason most Australian small businesses pay for hosting: not that hosting costs money, but that <em>WordPress</em> costs money to host.',
      },
      {
        type: 'p',
        html: 'Every site we build is deployed on a free tier by default, and the first year is included regardless. See <a href="/pricing/" class="color-green-900">pricing</a>.',
      },
      { type: 'h2', text: 'Website hosting prices by platform' },
      { type: 'h3', text: 'Vercel' },
      {
        type: 'p',
        html: '<strong>Free</strong> for personal and small business projects on the Hobby tier. The Pro tier is US$20 per month per seat with 1TB of bandwidth, which almost no small business site needs. Built for Next.js and React. This is where we deploy by default.',
      },
      { type: 'h3', text: 'Cloudflare Pages' },
      {
        type: 'p',
        html: '<strong>Free</strong>, with unlimited bandwidth and unlimited static requests on the free plan and 500 builds a month. Dynamic functions draw on Cloudflare Workers limits (100,000 requests a day free). Excellent for static sites and a genuine alternative to Vercel.',
      },
      { type: 'h3', text: 'WordPress hosting (Australian providers)' },
      { type: 'p', html: 'Here is where the advertised price and the real price separate, and it is worth knowing before you sign up.' },
      {
        type: 'table',
        headers: [
          'Provider',
          'Advertised',
          'On renewal',
        ],
        rows: [
          [
            'SiteGround',
            'from about $6.99/mo',
            '$26.99 - $64.99/mo',
          ],
          [
            'VentraIP (AU-owned)',
            'from about $8.95/mo',
            'about $11/mo',
          ],
        ],
      },
      {
        type: 'p',
        html: '<strong>Read that table twice.</strong> SiteGround\'s introductory rate can rise to nearly ten times itself when the first term ends. That is not a scam — the renewal price is published — but it is disclosed in a way most buyers miss, and it is the single most common unpleasant surprise in Australian small business hosting. VentraIP, an Australian-owned host, renews close to its advertised rate.',
      },
      { type: 'p', html: 'If you are comparing hosting, <strong>ask for the renewal price, not the first-year price.</strong>' },
      { type: 'h3', text: 'Wix' },
      {
        type: 'p',
        html: 'Business-capable plans run roughly <strong>$21 to $55 AUD per month</strong>, with e-commerce on the Business plan at about $46. Hosting is included and cannot be separated from the subscription. You do not get the code.',
      },
      { type: 'h3', text: 'Squarespace' },
      {
        type: 'p',
        html: 'Roughly <strong>$17 to $62 AUD per month</strong> depending on plan and billing cycle. The Business plan is about $40 monthly or $28 on annual billing. Same arrangement as Wix — hosting is bundled, the site is not portable.',
      },
      { type: 'h3', text: 'Shopify' },
      {
        type: 'p',
        html: 'Basic is about <strong>$52 AUD per month</strong> monthly, or about $42 on annual billing. Grow is around $149 and Advanced around $575. Transaction fees apply on top unless you use Shopify Payments. For a store turning over real money the subscription is often the smaller half of what you pay Shopify.',
      },
      { type: 'h3', text: 'AWS and managed VPS' },
      {
        type: 'p',
        html: '<strong>$50 to $200+ AUD per month</strong>, and it needs someone who can administer it. Correct for high-traffic applications and complete overkill for a brochure site. If someone is quoting you AWS for a five-page business website, ask why.',
      },
      { type: 'h2', text: 'How much does a small business website cost to host?' },
      {
        type: 'p',
        html: 'For a typical Australian small business — five to ten pages, a contact form, a few thousand visitors a month — the honest answer is <strong>$0 if the site is built properly, and $10 to $65 a month if it is on WordPress or a page builder.</strong>',
      },
      {
        type: 'p',
        html: 'Over five years that difference is between nothing and roughly $600 to $3,900. It is the single largest avoidable line in the cost of owning a website, and almost nobody raises it at quote stage because the people quoting are usually the people billing it.',
      },
      { type: 'h2', text: 'What other costs do you have?' },
      { type: 'p', html: 'Hosting is one line of several. Here is the complete picture so nothing surprises you later.' },
      {
        type: 'table',
        headers: [
          'Cost',
          'Typical AUD',
          'Notes',
        ],
        rows: [
          [
            'Domain (.com.au)',
            '$10 - $20/year',
            'Unavoidable and cheap. Register it in your own name, not your developer\'s.',
          ],
          [
            'Business email',
            '$0 - $10/user/month',
            'Google Workspace or Microsoft 365. Some hosts include basic mailboxes.',
          ],
          [
            'Hosting',
            '$0 - $65/month',
            'Covered above. Free for modern static builds.',
          ],
          [
            'SSL certificate',
            '$0',
            'Free via Let\'s Encrypt and included by every reputable host. If someone charges you for SSL, that is a red flag.',
          ],
          [
            'Maintenance',
            '$0 - $250/month',
            'Optional. Plugin updates, security patches, content changes. WordPress needs this more than a static site does.',
          ],
          [
            'Backups',
            '$0 - $15/month',
            'Often bundled. A site in a Git repository is backed up by definition.',
          ],
        ],
      },
      {
        type: 'p',
        html: 'Two of those are worth a second look. <strong>SSL should never be a line item</strong> — it has been free since Let\'s Encrypt launched. And <strong>backups are not a product if your site lives in version control</strong>; every change is already a restore point.',
      },
      { type: 'h2', text: 'What happens if you stop paying for hosting?' },
      { type: 'p', html: 'It depends entirely on what you are paying for, and this is the question people ask too late.' },
      {
        type: 'ul',
        items: [
          '<strong>Platform subscription (Wix, Squarespace, Shopify).</strong> The site goes offline, usually within days. Your content sits in their system, viewable but not published, until the account lapses. You cannot export a working site — you can export some content, not the site itself.',
          '<strong>Traditional hosting with your own files.</strong> The site goes offline, but you can take the files and the database elsewhere. Inconvenient, not fatal.',
          '<strong>A site you own, in a repository.</strong> Nothing is lost. The code is on your machine and in your Git account. You redeploy somewhere else, usually in under an hour.',
        ],
      },
      {
        type: 'p',
        html: 'The domain is separate and matters just as much: if the domain lapses, the name can be registered by someone else. Keep it in your own account with auto-renew on, whoever builds your site.',
      },
      { type: 'h2', text: 'What does it actually mean to own your website?' },
      {
        type: 'p',
        html: 'It is used loosely, so here is the concrete test. <strong>You own your website if you can take it to another developer tomorrow without asking anyone\'s permission.</strong> That requires four things:',
      },
      {
        type: 'ol',
        items: [
          '<strong>The domain</strong> is registered in your name, in an account you control.',
          '<strong>The code</strong> is in a repository you own — usually GitHub — and you can download the whole thing.',
          '<strong>The hosting account</strong> is in your name, or the site can be redeployed anywhere without the original builder.',
          '<strong>The content and images</strong> are yours, with no licence tied to a platform.',
        ],
      },
      {
        type: 'p',
        html: 'If any of those sit with the provider rather than you, you are renting. That is a legitimate arrangement if you understand it, and it is what most Australian web companies sell — but it should be a decision rather than something you discover when you try to leave.',
      },
      {
        type: 'p',
        html: 'Everything we build hands over all four on launch day. That is the whole argument, and it is spelled out on the <a href="/affordable-website-design-small-business/" class="color-green-900">five-year cost page</a>.',
      },
      { type: 'h2', text: 'Can you move your website to another host?' },
      { type: 'p', html: 'Sometimes easily, sometimes not at all.' },
      {
        type: 'table',
        headers: [
          'Built on',
          'Can you move it?',
          'Realistic effort',
        ],
        rows: [
          [
            'Static / Next.js / React',
            'Yes',
            'Under an hour. Point the repository at a new host.',
          ],
          [
            'WordPress',
            'Yes',
            'Half a day. Files and database migrate; plugins sometimes fight.',
          ],
          [
            'Shopify',
            'Partly',
            'Products and customers export. The storefront does not.',
          ],
          [
            'Wix',
            'No',
            'Content can be copied out by hand. The site cannot be moved.',
          ],
          [
            'Squarespace',
            'No',
            'Partial content export only. The design does not come with you.',
          ],
          [
            'A proprietary agency CMS',
            'No',
            'A full rebuild. Ask about this before you sign.',
          ],
        ],
      },
      {
        type: 'p',
        html: 'The last row is the one to watch in Australia. Several established web companies here build on their own CMS and host it themselves, which is rarely disclosed at quote stage and means the site can never leave. Ask the question directly: <em>"If I want to move to another developer in two years, what exactly do I take with me?"</em> The platform-by-platform trade-offs are in <a href="/wix-vs-custom-website/" class="color-green-900">Wix vs custom</a> and <a href="/wordpress-vs-custom-website/" class="color-green-900">WordPress vs custom</a>.',
      },
      { type: 'h2', text: 'Website cost over 1 year' },
      { type: 'p', html: 'A realistic first-year total for a small business site, comparing the two common paths.' },
      {
        type: 'table',
        headers: [
          '',
          'DIY on a platform',
          'Custom build you own',
        ],
        rows: [
          [
            'Build',
            '$0 (your time)',
            '$499 - $1,500',
          ],
          [
            'Hosting / subscription',
            '$204 - $660',
            '$0 (year one included)',
          ],
          [
            'Domain',
            '$10 - $20',
            '$10 - $20',
          ],
          [
            'SSL',
            '$0',
            '$0',
          ],
          [
            '<strong>Year one total</strong>',
            '<strong>$214 - $680</strong>',
            '<strong>$509 - $1,520</strong>',
          ],
        ],
      },
      {
        type: 'p',
        html: 'On year one alone the platform wins, and anyone telling you otherwise is selling something. The case for a custom build is not the first year. Build prices are published in full on the <a href="/pricing/" class="color-green-900">pricing page</a>, and <a href="/how-much-does-a-website-cost-australia/" class="color-green-900">what a website costs in Australia</a> covers the wider market.',
      },
      { type: 'h2', text: 'Website cost over 5 years' },
      { type: 'p', html: 'This is the comparison that matters, and the one nobody puts on a pricing page.' },
      {
        type: 'table',
        headers: [
          '',
          'DIY on a platform',
          'Custom build you own',
        ],
        rows: [
          [
            'Build',
            '$0',
            '$499 - $1,500',
          ],
          [
            'Hosting / subscription × 5 years',
            '$1,020 - $3,300',
            '$0',
          ],
          [
            'Domain × 5 years',
            '$50 - $100',
            '$50 - $100',
          ],
          [
            '<strong>Five-year total</strong>',
            '<strong>$1,070 - $3,400</strong>',
            '<strong>$549 - $1,600</strong>',
          ],
          [
            'If you want to leave',
            'Rebuild from scratch',
            'Hand over the repository',
          ],
        ],
      },
      { type: 'p', html: 'The crossover usually lands somewhere in year two or three. After that the custom build is cheaper every month, and it stays yours.' },
      {
        type: 'p',
        html: 'Work it out for whatever quote you are holding: <strong>build price + (monthly fee × 60) + the cost of rebuilding if you ever need to leave.</strong> If a provider will not tell you the monthly fee, or cannot say what happens to your site if you stop paying it, you have your answer.',
      },
      { type: 'h2', text: 'Common questions' },
      {
        type: 'faq',
        q: 'How much does it cost to host a website?',
        a: 'For a small business site in Australia, $0 to about $65 AUD a month. A static or Next.js build hosts free on Cloudflare Pages at normal small business traffic. Vercel\'s free plan is for non-commercial projects, so a business site on Vercel needs Pro at US$20 a month. WordPress needs paid hosting, typically $9 to $65 a month. Wix, Squarespace and Shopify bundle hosting into a subscription of roughly $17 to $575 a month depending on the platform and plan.',
      },
      {
        type: 'faq',
        q: 'How much is website hosting?',
        a: 'Free for modern static sites, and $9 to $65 AUD a month for WordPress on Australian shared hosting. The wide range is mostly about what the site is built with rather than how good the hosting is. Watch renewal pricing: some hosts advertise around $7 a month and renew at $27 to $65.',
      },
      {
        type: 'faq',
        q: 'How much does a website cost per year?',
        a: 'Hosting and domain together run $10 to $800 AUD a year depending on the platform. A custom-built site on a free tier costs about $10 to $20 a year for the domain alone. A Squarespace or Wix site runs $210 to $680 a year. A Shopify store starts around $630 a year before transaction fees.',
      },
      {
        type: 'faq',
        q: 'Can you host a website for free?',
        a: 'Yes. Cloudflare Pages hosts static and modern JavaScript sites free, with SSL and a global CDN included, and the limits are generous enough that most small business sites never reach them. Vercel also has a free plan, but it is for personal, non-commercial projects; a business site there needs Pro. The catch is that free hosting cannot run WordPress, which needs a database and PHP. So the honest framing is not that hosting costs money — it is that WordPress costs money to host.',
      },
      {
        type: 'faq',
        q: 'How much does it cost to own a website?',
        a: 'If you genuinely own it — domain, code and hosting in your name — the ongoing cost can be as low as $10 to $20 AUD a year for the domain. Everything above that is either a platform subscription, paid hosting for a technology that requires it, or an optional maintenance arrangement. Owning a website is cheap; renting one is not.',
      },
      {
        type: 'faq',
        q: 'What happens if you stop paying for hosting?',
        a: 'On a platform like Wix or Squarespace the site goes offline within days and cannot be exported as a working site. On traditional hosting the site goes offline but you keep the files and can move them. If the site is in a repository you own, nothing is lost and you can redeploy elsewhere in under an hour. Separately, if the domain lapses someone else can register it, so keep the domain in your own account with auto-renew on.',
      },
      {
        type: 'faq',
        q: 'Do websites cost money?',
        a: 'Building one does. Running one need not. The domain is unavoidable at roughly $10 to $20 a year for a .com.au, and SSL is free. Beyond that, whether you pay monthly depends entirely on what the site is built with — a static build costs nothing to keep online, a WordPress or page-builder site costs $10 to $65 a month indefinitely.',
      },
      {
        type: 'faq',
        q: 'How much does website hosting cost in Australia?',
        a: 'Australian-owned hosts like VentraIP start around $8.95 a month and renew close to that. International hosts selling into Australia often advertise from about $6.99 and renew between $26.99 and $64.99. Modern static hosting on a plan such as Cloudflare Pages is free. Always compare the renewal price rather than the introductory one.',
      },
      {
        type: 'faq',
        q: 'What is the cost to run a website per month?',
        a: 'Between $0 and $65 AUD a month for a typical small business site, plus about $1 a month amortised for the domain. Optional extras are business email at $0 to $10 per user and maintenance at $0 to $250 a month. Our Care + SEO plan is $250 a month and is entirely optional — nothing stops working if you do not take it.',
      },
    ],
    showPrices: true,
  },
  {
    slug: 'lovable-prototype-to-production',
    answer: "To turn a Lovable prototype into a production app you usually need proper user accounts, database access rules, payments, transactional email, backups, error monitoring and hosting in your own name. Your screens and design can stay. A focused first version usually takes 4 to 8 weeks, depending on how much of the prototype can be kept.",
    metaTitle: 'Lovable Prototype to Production App | Australia',
    metaDescription: 'Built a prototype in Lovable, Bolt or Replit? We keep your screens and add logins, database, security and admin. Free review, then an estimate.',
    eyebrow: 'Web Applications',
    h1: 'Turn your Lovable prototype into a real product',
    lead: 'Lovable, Bolt and Replit are a fast way to get an idea onto screens. Turning that prototype into something real customers can sign up to and pay for needs accounts, a proper database, security, emails and a way to run it. We keep the screens you have designed, build what the prototype is missing, and hand you code you own.',
    lastUpdated: "2026-12-26",
    inlineForm: true,
    priceTiers: [
      'application',
      'custom-software',
    ],
    schemaType: 'Service',
    breadcrumb: 'Lovable prototype to production',
    related: [
      { href: '/nextjs-development/', label: 'Next.js development' },
      { href: '/ai-web-development/', label: 'AI web development' },
      { href: '/hire-website-builder/', label: 'Hire a website builder' },
      { href: '/pricing/', label: 'All pricing' },
    ],
    body: [
      { type: 'h2', text: 'What a prototype usually needs before real customers use it' },
      { type: 'p', html: 'Most AI-built prototypes look finished long before they are. These are the gaps we check for first:' },
      {
        type: 'ul',
        items: [
          '<strong>Saving that only lives in the browser.</strong> Answers and plans are often kept on the visitor\'s own device, so nothing reaches you and nothing survives a new phone.',
          '<strong>Sign-up buttons that do not create accounts.</strong> A "save your plan" screen is not the same as secure sign-in, password-free email links and a partner or team invite.',
          '<strong>Database rules.</strong> If the prototype uses Supabase, the row-level security rules decide who can read whose data. They are easy to get wrong and hard to notice until something leaks.',
          '<strong>An admin side.</strong> Someone has to approve listings, see sign-ups and fix records without asking a developer.',
          '<strong>Emails, payments and integrations.</strong> Sign-in links, notifications, Stripe, calendars and CRMs need real accounts, error handling and testing.',
          '<strong>Pages Google can find.</strong> Prototype screens are rarely built to rank. Search pages, metadata, sitemaps and page speed are added at build time.',
        ],
      },
      { type: 'h2', text: 'What we keep and what we rebuild' },
      {
        type: 'table',
        headers: [
          'Keep from your prototype',
          'Rebuild properly',
        ],
        rows: [
          [
            'Your screens, layout and design tokens',
            'Saving: a real database instead of the browser',
          ],
          [
            'Your wording and question flows',
            'Sign-in, accounts and permissions',
          ],
          [
            'The logic you have worked out (budgets, steps, rules)',
            'Admin panel and data management',
          ],
          [
            'Your brand, colours and fonts',
            'Emails, payments and integrations',
          ],
          [
            'Anything the review shows is already solid',
            'Security, testing, hosting and SEO',
          ],
        ],
      },
      {
        type: 'p',
        html: 'We read your existing code before recommending anything. A full rewrite is never the default, and if your prototype is better kept in Lovable for now, we will tell you.',
      },
      { type: 'h2', text: 'How it works' },
      {
        type: 'ol',
        items: [
          '<strong>Send us your Lovable link</strong> (or invite us to the project) and a few lines on who it is for.',
          '<strong>Within 2 business days</strong> you get a written list of what to keep, what to rebuild, a timeline and an estimate.',
          '<strong>Weekly working builds.</strong> You get a link to try on your phone every week, not a big reveal at the end.',
          '<strong>Launch on your accounts.</strong> The repository, hosting, database and domain are in your name from day one.',
        ],
      },
      { type: 'h2', text: 'How pricing works' },
      {
        type: 'p',
        html: 'Every project is different, so we do not quote off a price list. Tell us what you need, we talk it through on a short call, and you get a written estimate, broken into phases if that suits your budget. Typical starting points are on our <a href="/pricing/" class="color-green-900">pricing page</a>.',
      },
      { type: 'p', html: 'For a prototype, the estimate comes after we review your code, so it reflects how much of it can be kept.' },
      {
        type: 'p',
        html: 'Running costs are paid by you directly to the providers. For a typical early-stage app, hosting, database and email come to roughly US$45 to US$70 a month at launch. See <a href="/website-hosting-cost-australia/" class="color-green-900">what hosting costs</a> for the detail.',
      },
      { type: 'h2', text: 'When you should keep building in Lovable' },
      {
        type: 'p',
        html: 'If the app is an internal tool for a handful of people, holds no personal or payment data, and you are still changing your mind about the idea every week, staying in Lovable is often the cheaper choice. Move to a production build once you are ready for real users, real data or payments.',
      },
      { type: 'h2', text: 'Common questions' },
      {
        type: 'faq',
        q: 'Can you work with my existing Lovable code?',
        a: 'Yes. Lovable projects are React and TypeScript with Tailwind, and the code can be exported to GitHub or downloaded. We review it first, keep what is sound, and rebuild only the parts that need it.',
      },
      {
        type: 'faq',
        q: 'Will my design change?',
        a: 'Not unless you want it to. Your screens, colours, fonts and wording carry across. The work is mostly underneath: accounts, data, security, emails and admin.',
      },
      {
        type: 'faq',
        q: 'Do you also take over Bolt, Replit, v0 or Cursor projects?',
        a: 'Yes. The approach is the same for any AI-built prototype: review the code, list the gaps, then send an estimate for the production build.',
      },
      {
        type: 'faq',
        q: 'Do I own the code?',
        a: 'Yes. The repository, hosting, database and domain sit in accounts you control, and the code is yours. Nothing is locked to us.',
      },
      {
        type: 'faq',
        q: 'How long does it take?',
        a: 'A focused first version usually takes 4 to 8 weeks, depending on how much of the prototype can be kept and how quickly content and feedback arrive. The written review gives you a week-by-week plan before you commit.',
      },
      {
        type: 'faq',
        q: 'Do you work with Supabase?',
        a: 'Yes. Many Lovable projects already use Supabase for the database and sign-in. We check and fix its access rules, set up backups, and keep it in your account.',
      },
    ],
  },
]

export function getLandingPage(slug) {
  return LANDING_PAGES.find((p) => p.slug === slug)
}
