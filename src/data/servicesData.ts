export interface ServiceDeliverable {
  num: string;
  title: string;
  desc: string;
}

export interface ServiceOutcome {
  metric: string;
  label: string;
  detail: string;
}

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface ServicePageData {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  title: string;
  breadcrumbName: string;
  eyebrow: string;
  heroLight: string;
  heroBold: string;
  overview: string[];
  primaryImage: string;
  secondaryImage: string;
  ringPercent: number;
  ringTitle: string;
  ringSubtitle: string;
  deliverablesEyebrow: string;
  deliverablesLight: string;
  deliverablesBold: string;
  deliverables: ServiceDeliverable[];
  caseEyebrow: string;
  caseLight: string;
  caseBold: string;
  caseSummary: string;
  outcomes: ServiceOutcome[];
  faqs: ServiceFaq[];
}

export const servicesData: Record<string, ServicePageData> = {
  "website-development": {
    slug: "website-development",
    metaTitle: "Website Development Services | Hanvrix",
    metaDescription:
      "Fast, responsive, SEO-friendly website development services in Salem & Tamil Nadu. Custom business websites built to convert visitors into customers.",
    title: "Website Development",
    breadcrumbName: "Website Development",
    eyebrow: "Website Development",
    heroLight: "High-converting websites",
    heroBold: "engineered for speed and growth.",
    overview: [
      "Your website is often the first impression customers have of your business. At Hanvrix, we design and build modern, responsive websites that load fast, look sharp on every screen, and guide visitors clearly toward contacting you.",
      "From company websites and product showcases to custom web applications, every page is structured for clean readability, technical SEO, and effortless future updates.",
    ],
    primaryImage: "/images/service_images/Modern Web Development Workspace.png",
    secondaryImage: "/images/about.png",
    ringPercent: 98,
    ringTitle: "Performance Score",
    ringSubtitle: "Fast loading across desktop & mobile",
    deliverablesEyebrow: "What's Included",
    deliverablesLight: "Five pillars,",
    deliverablesBold: "built into every website.",
    deliverables: [
      {
        num: "01",
        title: "Custom Brand UI",
        desc: "Tailored page layouts designed around your brand identity, products, and audience — never generic templates.",
      },
      {
        num: "02",
        title: "Mobile-First Responsive",
        desc: "Pixel-accurate layouts across mobile phones, tablets, laptops, and large desktop monitors.",
      },
      {
        num: "03",
        title: "Speed & Core Web Vitals",
        desc: "Clean Next.js & modern web architecture engineered for instant page loads and smooth scrolling.",
      },
      {
        num: "04",
        title: "Technical SEO Ready",
        desc: "Semantic HTML, clean URLs, structured schema metadata, and fast indexing on Google.",
      },
      {
        num: "05",
        title: "Lead & WhatsApp Funnels",
        desc: "Clear call-to-action flows, inquiry forms, and direct WhatsApp integration to capture leads.",
      },
    ],
    caseEyebrow: "Real Business Impact",
    caseLight: "From outdated brochure sites",
    caseBold: "to 24/7 lead engines.",
    caseSummary:
      "A well-structured website builds immediate credibility and turns everyday search visitors into qualified business inquiries without extra ad spend.",
    outcomes: [
      {
        metric: "< 1.5s",
        label: "Average Load Time",
        detail: "Optimized assets and modern rendering keep bounce rates low on mobile networks.",
      },
      {
        metric: "100%",
        label: "Responsive Coverage",
        detail: "Tested across mobile, tablet, laptop, and wide desktop viewports.",
      },
      {
        metric: "3x",
        label: "Clearer Lead Capture",
        detail: "Structured user journeys guide visitors directly to your inquiry or quote form.",
      },
    ],
    faqs: [
      {
        q: "How long does it take to build a business website?",
        a: "A standard company website typically takes 2 to 3 weeks from content alignment to launch. Custom web platforms or multi-module portals take 4 to 6 weeks depending on features.",
      },
      {
        q: "Will my website work properly on mobile phones and tablets?",
        a: "Yes. Every website we build is designed mobile-first and verified across mobile, tablet, laptop, and desktop screen sizes before launch.",
      },
      {
        q: "Is SEO included when you build the website?",
        a: "Yes. Clean heading hierarchy, meta tags, Open Graph data, fast performance, and sitemap setup are built into every project.",
      },
      {
        q: "Can you update or maintain the website after launch?",
        a: "Yes. We provide ongoing support, content updates, security monitoring, and feature enhancements whenever your business needs them.",
      },
    ],
  },

  "digital-marketing-seo": {
    slug: "digital-marketing-seo",
    metaTitle: "Digital Marketing & SEO Services | Hanvrix",
    metaDescription:
      "Data-driven SEO, Google Ads, social media marketing, and lead generation services to help your business rank higher and grow faster.",
    title: "Digital Marketing & SEO",
    breadcrumbName: "Digital Marketing & SEO",
    eyebrow: "Digital Marketing & SEO",
    heroLight: "Targeted visibility",
    heroBold: "that turns searches into customers.",
    overview: [
      "Having a great product or website is only half the equation — customers need to find you first. Hanvrix helps businesses rank higher on Google, build consistent brand presence, and generate qualified inquiries.",
      "We combine technical SEO, local search optimization, Google Ads, and social media strategy into a practical, measurable growth plan focused on real ROI rather than vanity clicks.",
    ],
    primaryImage: "/images/service_images/Digital Marketing SEO Analytics.png",
    secondaryImage: "/images/why-hanvrix-hero.png",
    ringPercent: 94,
    ringTitle: "Lead Quality",
    ringSubtitle: "Targeted high-intent traffic & inquiries",
    deliverablesEyebrow: "Growth Pillars",
    deliverablesLight: "Structured campaigns,",
    deliverablesBold: "measurable from day one.",
    deliverables: [
      {
        num: "01",
        title: "Technical & On-Page SEO",
        desc: "Keyword research, page structure, schema markup, and speed optimization to rank for high-intent terms.",
      },
      {
        num: "02",
        title: "Local SEO & Maps",
        desc: "Optimize your Google Business Profile and regional search visibility across Salem and Tamil Nadu.",
      },
      {
        num: "03",
        title: "Google Ads & PPC",
        desc: "Focused search and display campaigns engineered to bring immediate, high-intent business leads.",
      },
      {
        num: "04",
        title: "Social Media Growth",
        desc: "Consistent brand storytelling, creatives, and targeted campaigns across Instagram, Facebook, and LinkedIn.",
      },
      {
        num: "05",
        title: "Clear Monthly Reporting",
        desc: "Transparent tracking of keyword rankings, traffic growth, cost per lead, and real conversions.",
      },
    ],
    caseEyebrow: "Measurable Growth",
    caseLight: "From invisible online",
    caseBold: "to consistent daily leads.",
    caseSummary:
      "By aligning search intent with high-converting landing pages, we help businesses build a steady pipeline of customers month after month.",
    outcomes: [
      {
        metric: "Top 3",
        label: "Local Search Focus",
        detail: "Targeted regional SEO strategies to put your business in front of nearby buyers.",
      },
      {
        metric: "100%",
        label: "Transparent Tracking",
        detail: "Clear conversion and inquiry metrics so you always know what is working.",
      },
      {
        metric: "24/7",
        label: "Always-On Reach",
        detail: "Organic search rankings and landing pages working continuously to capture leads.",
      },
    ],
    faqs: [
      {
        q: "How soon can I see results from SEO?",
        a: "Technical fixes and local SEO improvements often show traction within 4 to 8 weeks, while competitive organic rankings typically compound over 3 to 6 months.",
      },
      {
        q: "Do you handle both organic SEO and paid Google/Meta ads?",
        a: "Yes. We often pair paid campaigns for immediate lead flow with long-term SEO so your acquisition cost drops over time.",
      },
      {
        q: "How do you measure campaign success?",
        a: "We track real business actions — phone calls, WhatsApp inquiries, form submissions, and qualified leads — not just impressions.",
      },
      {
        q: "Can you market B2B, textile, or manufacturing businesses?",
        a: "Yes. We tailor keyword targeting and LinkedIn/Google strategies specifically for B2B manufacturers, textile units, and service companies.",
      },
    ],
  },

  "mobile-app-development": {
    slug: "mobile-app-development",
    metaTitle: "Mobile App Development Services | Hanvrix",
    metaDescription:
      "Custom Android & iOS mobile app development in Salem & Tamil Nadu. Fast, intuitive apps for customers and business field teams.",
    title: "Mobile App Development",
    breadcrumbName: "Mobile App Development",
    eyebrow: "Mobile App Development",
    heroLight: "Intuitive mobile apps",
    heroBold: "built for everyday speed.",
    overview: [
      "Whether you are launching a customer-facing service app or equipping your sales and factory teams with mobile tools, usability and reliability come first. We build clean Android and iOS applications designed around real-world usage.",
      "Every app connects seamlessly with your existing website, database, or ERP system so your business data stays synchronized in real time.",
    ],
    primaryImage: "/images/service_images/Mobile App Development Showcase.png",
    secondaryImage: "/images/about.png",
    ringPercent: 99,
    ringTitle: "Crash-Free Stability",
    ringSubtitle: "Tested across Android & iOS devices",
    deliverablesEyebrow: "App Capabilities",
    deliverablesLight: "End-to-end delivery,",
    deliverablesBold: "from concept to app stores.",
    deliverables: [
      {
        num: "01",
        title: "Android & iOS Apps",
        desc: "Smooth cross-platform applications delivering native-grade responsiveness on both platforms.",
      },
      {
        num: "02",
        title: "Clean Mobile UX",
        desc: "Simple, intuitive screens that customers and staff can use effortlessly with minimal training.",
      },
      {
        num: "03",
        title: "Real-Time Cloud Sync",
        desc: "Secure REST/GraphQL APIs syncing live orders, stock, and notifications with your backend.",
      },
      {
        num: "04",
        title: "Offline-Ready Workflows",
        desc: "Local caching and reliable background sync for field teams operating in low-network areas.",
      },
      {
        num: "05",
        title: "Store Launch & Support",
        desc: "Complete Google Play Store & Apple App Store publishing, compliance, and ongoing updates.",
      },
    ],
    caseEyebrow: "Mobile Reliability",
    caseLight: "Putting your business",
    caseBold: "in every customer's pocket.",
    caseSummary:
      "From instant push alerts to streamlined mobile ordering and field reporting, our apps turn complex workflows into simple taps.",
    outcomes: [
      {
        metric: "iOS + Android",
        label: "Dual-Platform Reach",
        detail: "Unified codebase and consistent experience across smartphones and tablets.",
      },
      {
        metric: "Real-Time",
        label: "ERP & Web Sync",
        detail: "Orders, inventory, and customer updates reflect instantly across every device.",
      },
      {
        metric: "End-to-End",
        label: "Store Deployment",
        detail: "We handle builds, store listings, review guidelines, and post-launch updates.",
      },
    ],
    faqs: [
      {
        q: "Do you build apps for both Android and iOS?",
        a: "Yes. We build cross-platform apps that run smoothly on both Android and iOS devices, saving development time and maintenance cost.",
      },
      {
        q: "Can the mobile app connect to our existing website or ERP?",
        a: "Yes. We integrate securely with your existing databases, ERP systems, payment gateways, and third-party APIs.",
      },
      {
        q: "Will you help publish the app on Play Store and App Store?",
        a: "Yes. We manage the entire submission, store asset preparation, and release process for both stores.",
      },
      {
        q: "Do you provide updates when OS versions change?",
        a: "Yes. Our maintenance plans keep your app compatible with new Android and iOS releases along with feature upgrades.",
      },
    ],
  },

  "custom-software": {
    slug: "custom-software",
    metaTitle: "Custom Software Development | Hanvrix",
    metaDescription:
      "Tailored business software, workflow automation, and enterprise dashboards engineered for your exact operations.",
    title: "Custom Software",
    breadcrumbName: "Custom Software",
    eyebrow: "Custom Software",
    heroLight: "Software built around",
    heroBold: "the exact way you work.",
    overview: [
      "Off-the-shelf software often forces your team to change how they work or juggle multiple disconnected spreadsheets. Hanvrix builds custom software tailored specifically to your approvals, billing, inventory, and reporting workflows.",
      "Our goal is simple: remove repetitive manual entry, reduce human errors, and give business owners clear real-time visibility across every department.",
    ],
    primaryImage: "/images/service-modern-software.png",
    secondaryImage: "/images/why-hanvrix-hero.png",
    ringPercent: 97,
    ringTitle: "Workflow Fit",
    ringSubtitle: "Engineered around your exact operations",
    deliverablesEyebrow: "Engineering Scope",
    deliverablesLight: "Practical systems,",
    deliverablesBold: "built to scale with your team.",
    deliverables: [
      {
        num: "01",
        title: "Workflow Discovery",
        desc: "We map your existing daily processes first so the software feels natural to your staff.",
      },
      {
        num: "02",
        title: "Role-Based Access",
        desc: "Granular permissions for owners, branch managers, accountants, and operations staff.",
      },
      {
        num: "03",
        title: "Live Dashboards & Reports",
        desc: "Instant insights into sales, production, pending approvals, and financial summaries.",
      },
      {
        num: "04",
        title: "Legacy Data Migration",
        desc: "Clean import of your historical Excel sheets and customer records without losing data.",
      },
      {
        num: "05",
        title: "API & Hardware Sync",
        desc: "Connect smoothly with GST billing, WhatsApp alerts, barcode scanners, or accounting tools.",
      },
    ],
    caseEyebrow: "Operational Clarity",
    caseLight: "From scattered spreadsheets",
    caseBold: "to one unified system.",
    caseSummary:
      "Replacing manual tracking with purpose-built software saves hours every day and eliminates costly coordination mistakes.",
    outcomes: [
      {
        metric: "60%+",
        label: "Less Manual Work",
        detail: "Automated calculations, approvals, and report generation save hours daily.",
      },
      {
        metric: "Zero",
        label: "Spreadsheet Chaos",
        detail: "Single source of truth accessible securely from office or on the move.",
      },
      {
        metric: "100%",
        label: "Tailored Logic",
        detail: "Every screen, field, and report matches your actual business rules.",
      },
    ],
    faqs: [
      {
        q: "How is custom software better than ready-made tools?",
        a: "Ready-made tools include features you don't need while missing critical steps in your workflow. Custom software fits your exact process with zero workarounds.",
      },
      {
        q: "Can we start small and add more modules later?",
        a: "Yes. We design modular architectures so you can launch with core modules first and expand smoothly as your team grows.",
      },
      {
        q: "Is our business data secure?",
        a: "Yes. We implement encrypted connections, role-based access control, audit logs, and automated daily cloud backups.",
      },
      {
        q: "Will you train our staff to use the software?",
        a: "Yes. We provide hands-on onboarding, simple user guides, and responsive support until your entire team is comfortable.",
      },
    ],
  },

  "bpo-support": {
    slug: "bpo-support",
    metaTitle: "BPO & 24/7 Technical Support | Hanvrix",
    metaDescription:
      "Dedicated 24/7 technical support, website maintenance, server monitoring, and BPO operations to keep your business running smoothly.",
    title: "BPO & 24/7 Support",
    breadcrumbName: "BPO & 24/7 Support",
    eyebrow: "BPO & 24/7 Support",
    heroLight: "Reliable support",
    heroBold: "that keeps your business running 24/7.",
    overview: [
      "Technology only delivers value when it stays fast, secure, and available every day. Hanvrix provides dedicated 24/7 technical support, system maintenance, and back-office operations so your team never gets stuck.",
      "From proactive uptime monitoring and security patches to customer support desks and data operations, we act as your dependable long-term technology partner.",
    ],
    primaryImage: "/images/service-modern-support.png",
    secondaryImage: "/images/about.png",
    ringPercent: 99,
    ringTitle: "Uptime & SLA",
    ringSubtitle: "Proactive monitoring & rapid response",
    deliverablesEyebrow: "Support Coverage",
    deliverablesLight: "Always-on care,",
    deliverablesBold: "for complete peace of mind.",
    deliverables: [
      {
        num: "01",
        title: "24/7 Uptime Monitoring",
        desc: "Continuous server, website, and application health checks with rapid incident response.",
      },
      {
        num: "02",
        title: "Security & Backups",
        desc: "Scheduled automated backups, SSL renewals, malware checks, and timely security patches.",
      },
      {
        num: "03",
        title: "Performance Optimization",
        desc: "Database cleanup, caching improvements, and speed tuning as your traffic scales.",
      },
      {
        num: "04",
        title: "Dedicated Support Desk",
        desc: "Direct assistance for your team and customers via phone, email, WhatsApp, and tickets.",
      },
      {
        num: "05",
        title: "Ongoing Enhancements",
        desc: "Regular content updates, minor feature tweaks, and technical guidance whenever needed.",
      },
    ],
    caseEyebrow: "Continuous Reliability",
    caseLight: "Zero downtime stress,",
    caseBold: "full focus on your business.",
    caseSummary:
      "With proactive monitoring and a responsive engineering support team on call, issues are resolved before they disrupt your customers.",
    outcomes: [
      {
        metric: "99.9%",
        label: "Uptime Target",
        detail: "Proactive alerts and fast recovery keep your platforms online around the clock.",
      },
      {
        metric: "24/7",
        label: "Support Availability",
        detail: "Dedicated technical assistance whenever urgent issues or questions arise.",
      },
      {
        metric: "Daily",
        label: "Automated Backups",
        detail: "Off-site encrypted backups ensure your business data is always protected.",
      },
    ],
    faqs: [
      {
        q: "Can you support websites or software built by another vendor?",
        a: "Yes. After a quick technical audit of your codebase and hosting setup, we can take over maintenance, bug fixes, and support.",
      },
      {
        q: "What channels can our team use to reach support?",
        a: "You can reach our support team directly via phone, WhatsApp, email, or your dedicated support channel.",
      },
      {
        q: "Are backups and security updates included?",
        a: "Yes. Automated backups, SSL monitoring, and routine security updates are standard parts of our support plans.",
      },
      {
        q: "Do you offer flexible monthly support retainers?",
        a: "Yes. We offer transparent monthly plans tailored to your website, software, or operational support volume.",
      },
    ],
  },
};
