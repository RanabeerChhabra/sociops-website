// All site copy and data lives here so it can be edited in one place.

export const contact = {
  email: "sociopsmedia@gmail.com",
  phone: "+91 98101 44807",
  phoneHref: "tel:+919810144807",
  instagram: "https://www.instagram.com/sociopsmedia/",
  instagramHandle: "@sociopsmedia",
  location: "New Delhi, India · Working worldwide",
};

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const stats = [
  { value: "50+", label: "Brands grown" },
  { value: "10+", label: "Industries served" },
  { value: "2×", label: "Avg. organic traffic lift" },
  { value: "4", label: "Countries: India, UAE, UK, US" },
];

export const clients = [
  "Baraati Inc.", "Classique Events", "La Mia Bakery", "NRI Advisors", "House of Games",
  "PBO Plus Consulting", "Osaiz International", "Blu Saalz", "Amaranta", "Over & Above",
  "Bling It On", "Vaadhaiyan", "Kaistal Events", "Riso Events", "Petal Drop Weddings",
  "Wedding Curator", "Black Rider Production", "Bersh Studio", "PLOT", "weevr",
];

/* ── Services, grouped by the stage of the funnel they serve ─────────────── */

export type ServiceKey =
  | "social" | "content" | "seo" | "ads" | "web" | "uiux" | "ai";

export const funnel = [
  {
    step: "01",
    name: "Get discovered",
    outcome: "An audience that knows, follows and trusts your brand.",
    services: ["social", "content", "seo"] as ServiceKey[],
  },
  {
    step: "02",
    name: "Turn attention into leads",
    outcome: "A steady pipeline of enquiries from people ready to buy.",
    services: ["ads", "web", "uiux"] as ServiceKey[],
  },
  {
    step: "03",
    name: "Scale what works",
    outcome: "Lower cost per lead and compounding growth every month.",
    services: ["ai"] as ServiceKey[],
  },
];

export const services: Record<ServiceKey, {
  title: string;
  short: string;
  desc: string;
  features: string[];
  stat: string;
  statLabel: string;
  icon: "share" | "camera" | "search" | "target" | "globe" | "layout" | "spark";
}> = {
  social: {
    title: "Social media management",
    short: "Daily posting, community and growth strategy across Instagram, Facebook and LinkedIn.",
    desc: "We run your social channels like a brand that means business: consistent, on-brand and built to grow your audience month after month.",
    features: [
      "15–20 platform-specific posts a month",
      "5–10 reels and short-form videos",
      "Community management and engagement",
      "Brand voice and visual consistency",
      "Monthly analytics and growth reports",
    ],
    stat: "8,780+",
    statLabel: "followers grown for a single client",
    icon: "share",
  },
  content: {
    title: "Content & reel production",
    short: "Reels, shoots, graphics and copy that stop the scroll and start conversations.",
    desc: "Our in-house production team plans, shoots and edits content that people actually watch, from event reels to ad creatives and brand copy.",
    features: [
      "Reel and short-form video production",
      "Event and behind-the-scenes coverage",
      "Social graphics and templates",
      "Ad creatives for Meta and Google",
      "Brand copywriting and blog articles",
    ],
    stat: "10×",
    statLabel: "more engagement vs. generic content",
    icon: "camera",
  },
  seo: {
    title: "SEO & search",
    short: "Long-term organic visibility so customers find you when they search.",
    desc: "Rank higher and appear when people are actively looking for what you offer, with on-page, technical and local SEO.",
    features: [
      "Keyword research and mapping",
      "On-page and technical SEO",
      "Local SEO for India-based businesses",
      "Backlink research and building",
      "Monthly ranking and traffic reports",
    ],
    stat: "Top 3",
    statLabel: "Google rankings achieved for clients",
    icon: "search",
  },
  ads: {
    title: "Performance ads & lead generation",
    short: "Meta and Google campaigns engineered for qualified leads, not vanity metrics.",
    desc: "Laser-targeted paid campaigns on Instagram, Facebook and Google that reach the right people at the right moment and turn them into enquiries.",
    features: [
      "Meta (Instagram & Facebook) ad management",
      "Google Search and Display campaigns",
      "Retargeting and lookalike audiences",
      "A/B testing and weekly optimisation",
      "Transparent lead and spend reporting",
    ],
    stat: "50+",
    statLabel: "qualified leads per campaign",
    icon: "target",
  },
  web: {
    title: "Websites & landing pages",
    short: "Fast, mobile-first websites built to convert visitors into customers.",
    desc: "Your website is your best salesperson. We design and build modern, SEO-ready sites and landing pages that load fast and convert.",
    features: [
      "Custom design and development",
      "High-converting campaign landing pages",
      "Mobile-first and lightning fast",
      "SEO built in from day one",
      "Easy-to-edit CMS setup",
    ],
    stat: "2×",
    statLabel: "average organic traffic growth",
    icon: "globe",
  },
  uiux: {
    title: "UI/UX design",
    short: "Clear, intuitive journeys that make it easy for customers to say yes.",
    desc: "From wireframes to polished Figma prototypes, we design experiences users love and brands are proud of.",
    features: [
      "User research and journey mapping",
      "Wireframes and information architecture",
      "High-fidelity Figma prototypes",
      "Design systems and handoff specs",
    ],
    stat: "35%",
    statLabel: "average conversion-rate lift",
    icon: "layout",
  },
  ai: {
    title: "AI marketing & automation",
    short: "Smart targeting, automated follow-ups and reporting that scale your results.",
    desc: "We plug AI into your marketing: smarter targeting, automated lead nurturing, chat assistants and data-driven optimisation.",
    features: [
      "AI-driven audience targeting",
      "Automated lead nurturing workflows",
      "Chatbot and AI assistant setup",
      "Predictive analytics and dashboards",
      "Smart budget optimisation",
    ],
    stat: "40%",
    statLabel: "lower cost vs. manual campaigns",
    icon: "spark",
  },
};

/* ── Core competencies (home) ────────────────────────────────────────────── */

export const competencies = [
  {
    value: "50+",
    label: "qualified leads per campaign",
    title: "Performance marketing",
    desc: "Meta and Google campaigns built around cost per lead, not likes.",
  },
  {
    value: "20",
    label: "posts + 10 reels a month",
    title: "Always-on content engine",
    desc: "An in-house team that plans, shoots and edits, so your feed never goes quiet.",
  },
  {
    value: "2×",
    label: "average organic traffic",
    title: "Websites that convert",
    desc: "Fast, SEO-ready sites designed around one goal: more enquiries.",
  },
  {
    value: "8,780+",
    label: "followers grown for one client",
    title: "Audience growth",
    desc: "Strategy, community and creative that compound month after month.",
  },
];

export const industries = [
  "Weddings & events", "Consulting & advisory", "E-commerce & retail",
  "Food & hospitality", "Entertainment", "Tech & platforms",
];

/* ── Work ────────────────────────────────────────────────────────────────── */

export type WorkType = "Website" | "Social media" | "Lead generation";

export type Project = {
  name: string;
  industry: string;
  types: WorkType[];
  services: string;
  result: string;
  desc: string;
  link?: string;
  /** short looping clip shown on the card (from /public/media) */
  video?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "Baraati Inc.",
    industry: "Weddings & events",
    types: ["Website"],
    services: "Website · SEO · Copywriting",
    result: "2× organic traffic",
    desc: "Full website, SEO and copy for one of India's best-known luxury wedding planners, behind weddings at Taj Exotica and The Oberoi Udaipur.",
    link: "https://www.baraati-inc.com/",
    featured: true,
  },
  {
    name: "Kaistal Events",
    industry: "Weddings & events",
    types: ["Social media"],
    services: "Social media · Reels",
    result: "Stronger digital presence",
    desc: "Social media marketing and reel production that grew Kaistal Events' reach and online presence.",
    link: "https://www.instagram.com/kaistal_events_/",
    video: "kaistal",
    featured: true,
  },
  {
    name: "Osaiz International",
    industry: "E-commerce",
    types: ["Website", "Lead generation"],
    services: "Website · Meta & Google Ads · Landing page",
    result: "High-ROI campaigns",
    desc: "Website, multi-channel Facebook and Google campaigns and a high-converting landing page for a premium handbag brand.",
    featured: true,
  },
  {
    name: "Wedding Curator",
    industry: "Weddings & events",
    types: ["Social media"],
    services: "Instagram management · Content strategy",
    result: "8,780+ followers",
    desc: "Instagram management and content strategy for a luxury destination wedding planner and designer.",
    video: "mehendi",
    featured: true,
  },
  {
    name: "NRI Advisors",
    industry: "Consulting",
    types: ["Website"],
    services: "Corporate website",
    result: "Built for a global audience",
    desc: "Professional corporate website for one of India's largest NRI advisory firms, serving clients worldwide.",
    link: "https://thenriadvisors.com/",
    featured: true,
  },
  {
    name: "Black Rider Production",
    industry: "Events & production",
    types: ["Lead generation", "Social media"],
    services: "Lead generation · Content creation",
    result: "Qualified leads",
    desc: "Lead generation campaigns and content for one of India's biggest event management and production companies.",
    video: "sangeet",
    featured: true,
  },
  {
    name: "Shrine Events",
    industry: "Weddings & events",
    types: ["Social media"],
    services: "Social media · Content strategy",
    result: "Elegant brand presence",
    desc: "Social media management and storytelling across platforms for Shrine Events India.",
    link: "https://www.instagram.com/shrineeventsindia/",
    video: "haldi",
  },
  {
    name: "House of Games",
    industry: "Entertainment",
    types: ["Website", "Social media"],
    services: "Website · Brand identity · Instagram",
    result: "Brand launch",
    desc: "Website, digital identity and Instagram strategy for an entertainment brand offering carnival, party and sports games.",
  },
  {
    name: "Petal Drop Weddings",
    industry: "Weddings & events",
    types: ["Website"],
    services: "Website",
    result: "Luxury brand online",
    desc: "Elegant website for a premium destination wedding planner covering venues, artist management and decor.",
    link: "https://www.petaldropevents.com/",
  },
  {
    name: "PBO Plus Consulting",
    industry: "Consulting",
    types: ["Website"],
    services: "Website",
    result: "Professional identity",
    desc: "Results-focused website for a manufacturing consulting firm operating since 2008.",
    link: "https://pboplus.com/",
  },
  {
    name: "La Mia Bakery",
    industry: "Food & hospitality",
    types: ["Website"],
    services: "Website · Branding",
    result: "Brand online",
    desc: "Warm, artisan website that pairs storytelling with a clean, appetising experience.",
    link: "https://www.bakerylamia.com/",
  },
  {
    name: "Classique Events",
    industry: "Weddings & events",
    types: ["Website", "Social media"],
    services: "Website · Branding",
    result: "Premium presence",
    desc: "High-end website and branding showcasing the portfolio of a premium events company.",
    link: "https://www.instagram.com/classiqueevents_/",
  },
  {
    name: "Riso Events",
    industry: "Weddings & events",
    types: ["Social media"],
    services: "Social strategy · Content · Community",
    result: "Audience growth",
    desc: "Social media strategy, content creation and community management for a growing events brand.",
    link: "https://www.instagram.com/riso_events/",
    video: "vows",
  },
  {
    name: "Vaadhaiyan Events",
    industry: "Weddings & events",
    types: ["Social media"],
    services: "Social media management",
    result: "Brand building",
    desc: "Full social media management and content strategy for an Indian events company.",
    video: "decor",
  },
  {
    name: "PLOT",
    industry: "Tech & platforms",
    types: ["Website"],
    services: "Website · UX",
    result: "Clean launch",
    desc: "Minimal, high-performance platform website that explains complex features with simple UX.",
  },
];

/* ── Reels (content showcase) ────────────────────────────────────────────── */

export const reels = [
  { src: "kaistal", label: "Destination wedding" },
  { src: "mehendi", label: "Mehendi film" },
  { src: "promise", label: "Groom portrait" },
  { src: "sangeet", label: "Sangeet night" },
  { src: "haldi", label: "Haldi setup" },
  { src: "wedding", label: "Wedding teaser" },
  { src: "vows", label: "Bridal entry" },
  { src: "party", label: "Artist promo" },
  { src: "bts", label: "Behind the scenes" },
];

export const posts = ["post_1", "post_2", "post_3", "post_4", "post_5"];

/* ── Process ─────────────────────────────────────────────────────────────── */

export const processSteps = [
  {
    step: "01",
    title: "Discover",
    desc: "We dig into your business, audience and competitors, then agree on the numbers that matter.",
  },
  {
    step: "02",
    title: "Plan",
    desc: "A clear growth plan: channels, content calendar, budget split and targets for the first 90 days.",
  },
  {
    step: "03",
    title: "Create & launch",
    desc: "Our team produces every asset (ads, reels, pages, copy) and takes campaigns live.",
  },
  {
    step: "04",
    title: "Measure & scale",
    desc: "Monthly reports, weekly optimisation. We cut what doesn't work and double down on what does.",
  },
];

/* ── Team ────────────────────────────────────────────────────────────────── */

export const founder = {
  name: "Ranabeer Chhabra",
  role: "Founder & CEO",
  photo: "/posters/ranabeer.jpg",
  bio: [
    "Ranabeer founded Sociops Media with a clear conviction: most agencies optimise for looking good, not for delivering results. He flipped that.",
    "With deep expertise in digital psychology, modern marketing and brand building, he has led 50+ brand transformations across India and internationally, from luxury weddings to Series-A startups and global consulting firms.",
  ],
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ranabeerchhabra/" },
    { label: "Instagram", href: "https://www.instagram.com/ranabeer_c/" },
  ],
};

export const disciplines = [
  { title: "Strategy", desc: "Research, positioning and growth planning." },
  { title: "Performance", desc: "Meta and Google ads, funnels and tracking." },
  { title: "Content & production", desc: "Shoots, reels, design and copy." },
  { title: "Web & tech", desc: "Websites, landing pages and automation." },
];

export const milestones = [
  { year: "2023", title: "Founded", desc: "Sociops Media launches with a focus on Indian brands and weddings." },
  { year: "2023", title: "First 10 clients", desc: "Websites, social media and ad campaigns delivered." },
  { year: "2024", title: "Going global", desc: "First clients from the UAE, UK and US come on board." },
  { year: "2024", title: "50+ brands", desc: "Crossed 50 brand transformations across 10+ industries." },
  { year: "2025", title: "AI marketing", desc: "Launched AI-powered marketing and automation services." },
];

export const values = [
  { title: "Results over vanity", desc: "We report on leads, sales and cost per result, not just likes." },
  { title: "One accountable team", desc: "Strategy, content, ads and web under one roof. No hand-offs, no blame games." },
  { title: "Radical transparency", desc: "You see every rupee spent and every result earned, every month." },
  { title: "Craft that stands out", desc: "Premium creative that makes your brand look as good as it is." },
];

/* ── Testimonials ────────────────────────────────────────────────────────── */

export const testimonials = [
  { quote: "The team understood the luxury wedding space perfectly and delivered creatives that truly resonated with our audience.", who: "Management", company: "Baraati Inc." },
  { quote: "Sociops Media created a website experience that perfectly represented the professionalism of NRI Advisors.", who: "Leadership team", company: "NRI Advisors" },
  { quote: "The digital campaigns and creatives designed by Sociops Media significantly improved our online engagement.", who: "Marketing team", company: "Blu Saalz" },
  { quote: "Working with Sociops Media felt more like collaborating with an in-house creative team than an external agency.", who: "Team", company: "Over & Above" },
  { quote: "Our website and branding finally reflected the quality of our products.", who: "Founder", company: "La Mia Bakery" },
  { quote: "Their creativity and execution quality rival agencies much larger in scale.", who: "Management", company: "Kaistal Events" },
  { quote: "From website development to digital strategy, the entire process was smooth, professional and results-driven.", who: "Team", company: "PBO Plus Consulting" },
  { quote: "The branding and social media direction helped us stand out in a competitive market.", who: "Team", company: "Petal Drop Weddings" },
  { quote: "The website and digital assets perfectly captured the fun and energy of our brand.", who: "Founder", company: "House of Games" },
];
