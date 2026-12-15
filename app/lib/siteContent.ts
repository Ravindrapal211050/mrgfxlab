/**
 * All editable site copy lives here. Components only render it.
 */

export const SITE = {
  name: "MrGFXLab India",
  shortName: "MrGFXLab",
  legalName: "MrGFXLab India",
  tagline: "We build the internet's next favourite brands.",
  description:
    "MrGFXLab India is a digital marketing and web development agency in Bhopal, India. We combine 3D, AI and engineering with bold design: websites and software, SEO, Google and Meta ads, branding, video editing and automation for brands across India and worldwide.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.mrgfxlab.com",
  email: "mrgfxlab@gmail.com",
  phones: ["+91 96172 89261", "+91 86400 54941"],
  whatsapp: "https://wa.me/919617289261",
  whatsappNumber: "919617289261",
  city: "Bhopal",
  region: "Madhya Pradesh",
  postalCode: "462022",
  country: "India",
};

/* ── SEO ─────────────────────────────────────────────────────
 * Title ≤ 60 chars, description 150–160 chars, primary keyword first.
 */
export const SEO = {
  title: "Digital Marketing Agency in Bhopal, India | MrGFXLab India",
  description:
    "MrGFXLab India: digital marketing & web development agency in Bhopal. SEO, Google & Meta ads, branding, video editing and AI automation. Book a free call.",
  h1: "Digital Marketing & Web Development Agency in Bhopal, India",
  keywords: [
    "digital marketing agency in Bhopal",
    "digital marketing agency India",
    "web development company in Bhopal",
    "website design Bhopal",
    "SEO services in Bhopal",
    "SEO agency India",
    "Google Ads agency",
    "Meta ads agency",
    "social media marketing agency Bhopal",
    "branding agency India",
    "video editing services India",
    "AI automation agency",
  ],
  ogAlt: "MrGFXLab India: Digital Marketing & Web Development Agency in Bhopal",
};

export const SOCIALS = [
  { name: "Instagram", href: "https://www.instagram.com/mrgfxlab" },
  { name: "YouTube", href: "https://www.youtube.com/@mrgfxlab" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/mrgfxlab" },
  { name: "WhatsApp", href: "https://wa.me/919617289261" },
] as const;

export const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "process", label: "Process" },
  { id: "industries", label: "Industries" },
  { id: "team", label: "Team" },
  { id: "platforms", label: "Platforms" },
  { id: "faq", label: "FAQ" },
];

/* ── Hero scroll phases ───────────────────────────────────── */
export const HERO_PHASES = [
  {
    tag: "01 / Imagine",
    title: ["We build brands", "that feel alive."],
    body: "A creative technology lab turning bold ideas into 3D websites, scroll-stopping content and campaigns that print growth.",
  },
  {
    tag: "02 / Build",
    title: ["Design + code +", "data, in one lab."],
    body: "Strategists, engineers, designers and motion artists working as one squad, powered by AI and shipped in weekly sprints.",
  },
  {
    tag: "03 / Launch",
    title: ["Ready for", "lift-off?"],
    body: "From the first sketch to the hundredth campaign, we launch, measure and scale what works. Let's take your brand up.",
  },
];

export const MARQUEE_ITEMS = [
  "3D Websites",
  "Performance Ads",
  "AI Automation",
  "SEO That Ranks",
  "Brand Identity",
  "Motion & Video",
  "SaaS & Apps",
  "Social Media",
  "Growth Analytics",
];

/* ── About ───────────────────────────────────────────────── */
export const STATS = [
  { label: "Projects shipped", value: 150, suffix: "+", color: "var(--primary)" },
  { label: "Brands levelled up", value: 50, suffix: "+", color: "var(--cyan)" },
  { label: "Client retention", value: 98, suffix: "%", color: "var(--pink)" },
  { label: "Tools in our stack", value: 60, suffix: "+", color: "var(--lime)" },
];

export const VALUES = [
  {
    emoji: "⚡",
    name: "Ship fast",
    body: "Weekly sprints, live preview links and zero waiting around. Momentum is a feature.",
    color: "var(--sun)",
  },
  {
    emoji: "📊",
    name: "Data over opinions",
    body: "Every design, ad and headline is tested. If it can't be measured, we don't guess.",
    color: "var(--cyan)",
  },
  {
    emoji: "🎨",
    name: "Make it unforgettable",
    body: "Safe is invisible. We push for ideas people screenshot, share and remember.",
    color: "var(--pink)",
  },
  {
    emoji: "🔐",
    name: "Secure by default",
    body: "Hardened builds, clean code and full ownership of your accounts, always.",
    color: "var(--lime)",
  },
];

/* ── Process ─────────────────────────────────────────────── */
export const PROCESS = [
  {
    title: "Discover",
    icon: "search",
    body: "We audit your brand, market, competitors and analytics to find where the real growth is hiding.",
    points: ["Brand & market audit", "Analytics deep-dive", "Audience research"],
    color: "var(--cyan)",
  },
  {
    title: "Strategise",
    icon: "map",
    body: "A clear roadmap with channels, budgets, KPIs and timelines, agreed together before a single pixel moves.",
    points: ["Channel strategy", "KPI framework", "Sprint roadmap"],
    color: "var(--primary)",
  },
  {
    title: "Build",
    icon: "code",
    body: "Design, code, content and campaigns crafted in tight sprints, with you reviewing at every milestone.",
    points: ["Design & development", "Creative production", "Campaign setup"],
    color: "var(--pink)",
  },
  {
    title: "Launch",
    icon: "rocket",
    body: "A well-tested launch: QA, performance and security checks, tracking verified and everything monitored live.",
    points: ["QA & security checks", "Tracking verification", "Go-live monitoring"],
    color: "var(--orange)",
  },
  {
    title: "Scale",
    icon: "trending",
    body: "Continuous optimisation with A/B tests, monthly reports and new experiments that compound results.",
    points: ["A/B testing", "Monthly reporting", "Scale what works"],
    color: "var(--lime)",
  },
];

/* ── Industries ──────────────────────────────────────────── */
export const INDUSTRIES = [
  { name: "Healthcare & Hospitals", emoji: "🩺", detail: "Patient acquisition, local SEO, appointment funnels" },
  { name: "Dental, Skin & Aesthetics", emoji: "🦷", detail: "Before/after reels, Google Maps ranking, booking ads" },
  { name: "Pharma & Wellness", emoji: "💊", detail: "Compliant campaigns, product launches, doctor outreach" },
  { name: "Real Estate & Builders", emoji: "🏙️", detail: "Lead-gen campaigns, 3D walkthroughs, CRM automation" },
  { name: "Interior & Architecture", emoji: "🛋️", detail: "Portfolio sites, Pinterest & Instagram showcases" },
  { name: "Education & Coaching", emoji: "🎓", detail: "Admissions campaigns, LMS platforms, video lessons" },
  { name: "D2C & E-commerce", emoji: "🛍️", detail: "Shopify builds, performance ads, retention flows" },
  { name: "Fashion & Apparel", emoji: "👗", detail: "Lookbook shoots, influencer drops, catalogue ads" },
  { name: "Jewellery", emoji: "💍", detail: "Luxury product films, festive campaigns, store footfall" },
  { name: "Beauty, Salon & Spa", emoji: "💅", detail: "Reels, offers on WhatsApp, review generation" },
  { name: "Fitness & Gyms", emoji: "🏋️", detail: "Transformation stories, trial-pass funnels, apps" },
  { name: "Restaurants & Cafés", emoji: "🍽️", detail: "Food reels, Zomato/Swiggy growth, local buzz" },
  { name: "Hotels, Travel & Tourism", emoji: "✈️", detail: "Booking engines, destination films, OTA listings" },
  { name: "Events & Weddings", emoji: "🎉", detail: "Highlight films, invites, social event coverage" },
  { name: "Manufacturing & Industrial", emoji: "🏭", detail: "B2B websites, LinkedIn & Google Ads, catalogues" },
  { name: "Export & Import", emoji: "🚢", detail: "Global SEO, multilingual sites, buyer lead-gen" },
  { name: "Logistics & Transport", emoji: "🚚", detail: "Tracking portals, B2B lead campaigns, fleet branding" },
  { name: "Automobile & Dealerships", emoji: "🚗", detail: "Test-drive funnels, launch videos, inventory sites" },
  { name: "Startups & SaaS", emoji: "🚀", detail: "MVPs, product marketing, launch campaigns" },
  { name: "IT & Tech Services", emoji: "💻", detail: "Thought leadership, LinkedIn growth, case studies" },
  { name: "Finance, Insurance & Fintech", emoji: "💳", detail: "Trust-first content, compliant ads, calculators" },
  { name: "Legal, CA & Consultants", emoji: "⚖️", detail: "Authority websites, local SEO, explainer videos" },
  { name: "Agriculture & Agritech", emoji: "🌾", detail: "Farmer outreach, regional-language video, apps" },
  { name: "Retail & Local Shops", emoji: "🏪", detail: "Google Business Profile, WhatsApp marketing, reviews" },
  { name: "Media, Gaming & Entertainment", emoji: "🎮", detail: "Trailers, YouTube growth, community building" },
  { name: "Sports & Academies", emoji: "🏏", detail: "Athlete branding, admissions, match-day content" },
  { name: "Creators & Personal Brands", emoji: "🌟", detail: "Channel strategy, editing, brand partnerships" },
  { name: "NGOs & Social Impact", emoji: "🤝", detail: "Donation funnels, storytelling films, awareness drives" },
];

/* ── Why us ──────────────────────────────────────────────── */
export const PILLARS = [
  { title: "Secure by default", body: "Hardened headers, validated inputs, rate-limited APIs and least-privilege access on every build we ship.", icon: "shield", color: "var(--lime)" },
  { title: "Stupid fast", body: "Edge-cached pages, optimised media and Core Web Vitals budgets, because speed sells and ranks.", icon: "zap", color: "var(--sun)" },
  { title: "AI-powered", body: "AI research, content and automation workflows let a lean squad deliver enterprise-level output.", icon: "sparkles", color: "var(--pink)" },
  { title: "Obsessed with data", body: "GA4, server-side tracking and live dashboards you can actually read. Every rupee and dollar accounted for.", icon: "chart", color: "var(--cyan)" },
  { title: "Built to scale", body: "Stateless, cloud-native architecture on global CDNs that treats a launch-day spike like a quiet Tuesday.", icon: "layers", color: "var(--primary)" },
  { title: "Global delivery", body: "Clients across time zones, async-friendly workflows and a team that's always online when you need us.", icon: "globe", color: "var(--orange)" },
];

/* ── Team ────────────────────────────────────────────────────
 * Order matters: cards render in this sequence.
 * `photo` is a path under /public (omit it to show a lettered avatar).
 * `placeholder: true` marks details still to confirm (shown only in dev).
 */
export type TeamMember = {
  name: string;
  role: string;
  focus: string;
  href: string;
  linkLabel: string;
  photo?: string;
  /** Zoom out a tight crop: fit the whole photo on this backdrop colour. */
  photoZoomOut?: { background: string };
  color: string;
  emoji: string;
  placeholder?: boolean;
};

export const TEAM: TeamMember[] = [
  {
    name: "Ravindra Pal",
    role: "Software Developer & Creative Director",
    focus: "Web App · Software · Creative Strategy",
    href: "https://www.linkedin.com/in/ravindrapal2026/",
    linkLabel: "LinkedIn",
    photo: "/team/ravindra-pal-v2.jpg",
    color: "var(--primary)",
    emoji: "💻",
  },
  {
    name: "Arvindra Pal",
    role: "AI Video Editor",
    focus: "Performance ads · AI UGC · Reels",
    href: "https://arvindra-latest-portfolio.vercel.app/",
    linkLabel: "Portfolio",
    photo: "/team/arvindra-pal.jpg",
    color: "var(--cyan)",
    emoji: "🎬",
  },
  {
    name: "Vishal Pal",
    role: "Video Editor & Reels Creator",
    focus: "Reels · Promo films · Color grading",
    href: "https://vishal-pal-portfolio.vercel.app/",
    linkLabel: "Portfolio",
    photo: "/team/vishal-pal.jpg",
    color: "var(--pink)",
    emoji: "📱",
  },
  {
    name: "Sunil Pal",
    role: "Video Editor & Motion Graphics Designer",
    focus: "Brand ads · Motion graphics · Social reels",
    href: "https://sunil-pal-portfolio.vercel.app/",
    linkLabel: "Portfolio",
    photo: "/team/sunil-pal.jpg",
    color: "var(--lime)",
    emoji: "✨",
  },
];

/* ── Partners & platforms ────────────────────────────────────
 * These are platforms we work on, not certification claims.
 * Only add "Official Partner" badges you actually hold.
 */
export const PLATFORMS = [
  "Google Ads",
  "Google Analytics",
  "Meta",
  "YouTube",
  "WhatsApp",
  "Shopify",
  "WordPress",
  "HubSpot",
  "Mailchimp",
  "Zapier",
  "Semrush",
  "Figma",
  "Blender",
  "Google Cloud",
  "Cloudflare",
  "Netlify",
  "Vercel",
  "Razorpay",
] as const;

/* ── Toolkit ───────────────────────────────────────────────
 * `icon` = id in /public/toolkit.svg (Simple Icons, CC0). Tools without a public
 * icon get a monogram tile: `mono` text on `hex` colour.
 */
export type Tool = { name: string; icon?: string; mono?: string; hex?: string };
export const TOOLKIT: { title: string; emoji: string; color: string; tools: Tool[] }[] = [
  {
    title: "Marketing & Analytics",
    emoji: "📈",
    color: "var(--lime)",
    tools: [
      { name: "Google Ads", icon: "googleads" },
      { name: "Meta Ads", icon: "meta" },
      { name: "Google Analytics 4", icon: "googleanalytics" },
      { name: "Tag Manager", icon: "googletagmanager" },
      { name: "Search Console", icon: "googlesearchconsole" },
      { name: "Looker Studio", icon: "looker" },
      { name: "Semrush", icon: "semrush" },
      { name: "Ahrefs", mono: "Ah", hex: "#FF8800" },
      { name: "HubSpot", icon: "hubspot" },
      { name: "Mailchimp", icon: "mailchimp" },
      { name: "Hotjar", icon: "hotjar" },
      { name: "Buffer", icon: "buffer" },
      { name: "Hootsuite", icon: "hootsuite" },
      { name: "WhatsApp Business", icon: "whatsapp" },
      { name: "YouTube Studio", icon: "youtube" },
      { name: "Instagram", icon: "instagram" },
      { name: "Pinterest", icon: "pinterest" },
    ],
  },
  {
    title: "Video Editing & Motion",
    emoji: "🎬",
    color: "var(--pink)",
    tools: [
      { name: "Premiere Pro", mono: "Pr", hex: "#9999FF" },
      { name: "After Effects", mono: "Ae", hex: "#D291FF" },
      { name: "DaVinci Resolve", icon: "davinciresolve" },
      { name: "CapCut", mono: "Cc", hex: "#E8E8F0" },
      { name: "Final Cut Pro", mono: "Fc", hex: "#C9A7FF" },
      { name: "VEED", icon: "veed" },
      { name: "OBS Studio", icon: "obsstudio" },
      { name: "Kdenlive", icon: "kdenlive" },
      { name: "LottieFiles", icon: "lottiefiles" },
      { name: "Blender", icon: "blender" },
    ],
  },
  {
    title: "Graphics & Design",
    emoji: "🎨",
    color: "var(--cyan)",
    tools: [
      { name: "Photoshop", mono: "Ps", hex: "#31A8FF" },
      { name: "Illustrator", mono: "Ai", hex: "#FF9A00" },
      { name: "Figma", icon: "figma" },
      { name: "Canva", mono: "Ca", hex: "#00C4CC" },
      { name: "Framer", icon: "framer" },
      { name: "Krita", icon: "krita" },
      { name: "GIMP", icon: "gimp" },
      { name: "Inkscape", icon: "inkscape" },
      { name: "Freepik", icon: "freepik" },
      { name: "Envato", icon: "envato" },
      { name: "Unsplash", icon: "unsplash" },
      { name: "Pexels", icon: "pexels" },
      { name: "Dribbble", icon: "dribbble" },
      { name: "Behance", icon: "behance" },
    ],
  },
  {
    title: "AI Tools",
    emoji: "🤖",
    color: "var(--primary)",
    tools: [
      { name: "ChatGPT", mono: "AI", hex: "#10A37F" },
      { name: "Claude", icon: "claude" },
      { name: "Gemini", icon: "googlegemini" },
      { name: "Perplexity", icon: "perplexity" },
      { name: "Midjourney", mono: "Mj", hex: "#E8E8F0" },
      { name: "Runway", mono: "Rw", hex: "#E8E8F0" },
      { name: "ElevenLabs", icon: "elevenlabs" },
      { name: "HeyGen", mono: "Hg", hex: "#7559FF" },
      { name: "GitHub Copilot", icon: "githubcopilot" },
      { name: "Hugging Face", icon: "huggingface" },
      { name: "Ollama", icon: "ollama" },
      { name: "n8n AI agents", icon: "n8n" },
    ],
  },
  {
    title: "Web, Software & Productivity",
    emoji: "🛠️",
    color: "var(--sun)",
    tools: [
      { name: "Next.js", icon: "nextdotjs" },
      { name: "React", icon: "react" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "WordPress", icon: "wordpress" },
      { name: "Elementor", icon: "elementor" },
      { name: "Shopify", icon: "shopify" },
      { name: "WooCommerce", icon: "woocommerce" },
      { name: "Webflow", icon: "webflow" },
      { name: "Wix", icon: "wix" },
      { name: "Firebase", icon: "firebase" },
      { name: "Supabase", icon: "supabase" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "Vercel", icon: "vercel" },
      { name: "Netlify", icon: "netlify" },
      { name: "Cloudflare", icon: "cloudflare" },
      { name: "Google Cloud", icon: "googlecloud" },
      { name: "GitHub", icon: "github" },
      { name: "Razorpay", icon: "razorpay" },
      { name: "Zapier", icon: "zapier" },
      { name: "Make", icon: "make" },
      { name: "Notion", icon: "notion" },
      { name: "ClickUp", icon: "clickup" },
      { name: "Trello", icon: "trello" },
      { name: "Asana", icon: "asana" },
      { name: "Miro", icon: "miro" },
      { name: "Google Workspace", icon: "googledrive" },
      { name: "Zoom", icon: "zoom" },
      { name: "Loom", icon: "loom" },
      { name: "Grammarly", icon: "grammarly" },
    ],
  },
];

/* ── FAQ ─────────────────────────────────────────────────── */
export const FAQ = [
  {
    q: "What services does MrGFXLab India offer?",
    a: "End-to-end digital growth: web and software development, performance marketing (Google, Meta, LinkedIn), SEO, social media, branding and graphic design, video and motion graphics, and AI-powered automation.",
  },
  {
    q: "Do you only work with businesses in India?",
    a: "No. Our studio is in Bhopal and we serve clients across India and internationally. We work comfortably across time zones and run projects remotely with regular video check-ins.",
  },
  {
    q: "Are you a digital marketing agency in Bhopal?",
    a: "Yes. MrGFXLab India is based in Bhopal, Madhya Pradesh. We work with local businesses in Bhopal and across MP in person, and with clients in the rest of India and abroad remotely: SEO, Google and Meta ads, websites, social media and video.",
  },
  {
    q: "How long does a typical project take?",
    a: "A landing page or brand kit usually takes 1–3 weeks, a full website or platform 4–10 weeks, and marketing retainers run month to month. You get a clear timeline in the proposal before we start.",
  },
  {
    q: "How is pricing decided?",
    a: "Pricing depends on scope, so we quote after a free discovery call. Projects are fixed-price with milestones, and marketing is a monthly retainer with ad spend paid directly by you to the platforms.",
  },
  {
    q: "How do you keep our data and website secure?",
    a: "We follow secure-by-default engineering: HTTPS everywhere, hardened security headers, validated and rate-limited forms, least-privilege access to your accounts, and regular dependency updates.",
  },
  {
    q: "Will we own the website, code and creatives?",
    a: "Yes. On final payment, all deliverables (source code, design files, ad creatives and accounts) are transferred to you. Ad accounts and analytics are always set up in your name.",
  },
];

/* ── Contact ─────────────────────────────────────────────── */
export const SERVICE_OPTIONS = [
  "Web Development",
  "Software Development",
  "Performance Marketing",
  "SEO & Content",
  "Social Media Marketing",
  "Branding & Graphic Design",
  "Video & Motion Graphics",
  "AI Automation",
  "Something else",
] as const;

export const BUDGET_OPTIONS = [
  "Under ₹50k",
  "₹50k – ₹2L",
  "₹2L – ₹5L",
  "₹5L+",
  "Not sure yet",
] as const;
