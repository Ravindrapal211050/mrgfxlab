export interface ServiceInfo {
  id: number;
  shortName: string;
  name: string;
  tagline: string;
  description: string;
  color: string;
  rgb: string;
  darkBg: string;
  tools: string[];
  tags: string[];
  headline: string;
}

export const SERVICES: ServiceInfo[] = [
  {
    id: 0,
    shortName: "WEB DEV",
    name: "Web Development",
    tagline: "Fast · Scalable · Modern",
    description:
      "We engineer blazing-fast web applications with cutting-edge frameworks. From responsive frontends to robust cloud-connected backends, every line of code is optimised for performance, scalability, and seamless user experience.",
    color: "#22d3ee",
    rgb: "34,211,238",
    darkBg: "rgba(0,100,255,0.07)",
    tools: ["React", "Next.js", "Node.js", "Tailwind CSS", "TypeScript", "MongoDB", "Firebase", "Express.js", "GitHub"],
    tags: ["Full Stack", "Web Apps", "REST APIs", "Cloud Deploy"],
    headline: "Engineering High-Performance Web Ecosystems",
  },
  {
    id: 1,
    shortName: "SOFTWARE DEV",
    name: "Software Development",
    tagline: "Scalable · Robust · Intelligent",
    description:
      "We architect enterprise-grade software from the ground up — designing scalable systems with modern architecture patterns, cloud infrastructure, containerisation, and battle-tested engineering practices that stand the test of time.",
    color: "#8b5cf6",
    rgb: "139,92,246",
    darkBg: "rgba(0,200,100,0.07)",
    tools: ["Python", "Java", "C++", "Docker", "PostgreSQL", "AWS", "Linux", "VS Code", "Git"],
    tags: ["System Design", "Microservices", "DevOps", "Cloud"],
    headline: "Building Scalable Software Architectures",
  },
  {
    id: 2,
    shortName: "VIDEO & MOTION",
    name: "Video Editing & Motion Graphics",
    tagline: "Cinematic · Dynamic · Immersive",
    description:
      "We craft cinematic visual stories that captivate and convert. From concept to final cut, our motion designers merge creative storytelling with technical precision to produce content that moves people and drives measurable results.",
    color: "#f472b6",
    rgb: "244,114,182",
    darkBg: "rgba(150,0,255,0.07)",
    tools: ["Premiere Pro", "After Effects", "DaVinci Resolve", "Blender", "Cinema 4D", "Audition", "CapCut", "Final Cut Pro", "Media Encoder"],
    tags: ["Motion Graphics", "VFX", "Brand Films", "Reels"],
    headline: "Crafting Cinematic Digital Experiences",
  },
  {
    id: 3,
    shortName: "DESIGN & BRAND",
    name: "Graphic Design & Branding",
    tagline: "Bold · Creative · Iconic",
    description:
      "We build brand identities that command attention and inspire loyalty. Our design system creates cohesive visual languages — from logos and typography to complete brand ecosystems that distinguish you from every competitor.",
    color: "#facc15",
    rgb: "250,204,21",
    darkBg: "rgba(255,0,100,0.07)",
    tools: ["Figma", "Photoshop", "Illustrator", "InDesign", "Canva", "Framer", "Lightroom", "CorelDRAW", "Behance"],
    tags: ["Brand Identity", "UI/UX Design", "Print & Digital", "Style Guides"],
    headline: "Designing Iconic Brand Identities",
  },
  {
    id: 4,
    shortName: "AD CAMPAIGNS",
    name: "Ad Campaigns & Performance Marketing",
    tagline: "Target · Convert · Scale",
    description:
      "We run high-ROAS performance campaigns across every digital platform. Data-driven targeting, compelling creative, and continuous optimisation combine to maximise your reach, conversions, and return on every ad dollar spent.",
    color: "#fb923c",
    rgb: "251,146,60",
    darkBg: "rgba(255,100,0,0.07)",
    tools: ["Meta Ads", "Google Ads", "Analytics", "SEMrush", "Ahrefs", "Tag Manager", "HubSpot", "Mailchimp", "LinkedIn Ads"],
    tags: ["Paid Media", "PPC", "Email Marketing", "Funnel Optimisation"],
    headline: "Driving Revenue Through Precision Campaigns",
  },
  {
    id: 5,
    shortName: "AUTOMATION & SEO",
    name: "Automation, Social Media & SEO",
    tagline: "Automate · Rank · Dominate",
    description:
      "We eliminate bottlenecks and amplify reach through intelligent automation and SEO mastery. From multi-platform social strategies to no-code workflow automation and AI tooling, we help brands scale without growing their headcount.",
    color: "#a3e635",
    rgb: "163,230,53",
    darkBg: "rgba(0,200,150,0.07)",
    tools: ["Zapier", "Make.com", "ChatGPT / OpenAI", "Notion", "Hootsuite", "Buffer", "Yoast SEO", "Screaming Frog", "Search Console"],
    tags: ["SEO Strategy", "Workflow Automation", "Social Media", "AI Tools"],
    headline: "Scaling Brands Through Intelligent Systems",
  },
];
