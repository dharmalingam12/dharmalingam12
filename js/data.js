/* ==========================================================================
   Dharma Media — Sample Content Data
   NOTE: All client names, logos, quotes, and metrics below are placeholder
   sample content for demonstration/template purposes. Replace with real
   case studies, testimonials, and video embed URLs before launch.
   ========================================================================== */

const CATEGORIES = [
  "Healthcare",
  "Real Estate",
  "Construction",
  "Education",
  "Product Commercials",
  "Corporate",
  "Social Media Reels",
  "AI Videos"
];

const GRADIENTS = {
  "Healthcare": "linear-gradient(135deg,#1f4d5c,#0a2530)",
  "Real Estate": "linear-gradient(135deg,#3a4a63,#12141f)",
  "Construction": "linear-gradient(135deg,#5c4a2f,#1c1712)",
  "Education": "linear-gradient(135deg,#2f4d6b,#101826)",
  "Product Commercials": "linear-gradient(135deg,#4a2f5c,#180f20)",
  "Corporate": "linear-gradient(135deg,#33363f,#0d0e12)",
  "Social Media Reels": "linear-gradient(135deg,#5c2f47,#1c0e16)",
  "AI Videos": "linear-gradient(135deg,#2f5c58,#0d1c1a)"
};

const PROJECTS = [
  {
    slug: "aster-wellness-hospital",
    title: "Patient Trust, Reimagined",
    client: "Aster Wellness Hospital",
    industry: "Healthcare",
    category: "Healthcare",
    goal: "Build patient trust and showcase advanced facilities to increase consultation bookings across three specialty departments.",
    servicesUsed: ["Video Editing", "Motion Graphics", "Brand Video", "Social Media Reels"],
    results: [
      { num: "+142%", label: "Consultation Enquiries" },
      { num: "2.1M", label: "Video Views" },
      { num: "4.8x", label: "Return on Ad Spend" }
    ],
    embed: "",
    featured: true
  },
  {
    slug: "skyline-realty-group",
    title: "Selling the Skyline",
    client: "Skyline Realty Group",
    industry: "Real Estate",
    category: "Real Estate",
    goal: "Create a cinematic property showcase series to accelerate luxury apartment sales and attract NRI investors.",
    servicesUsed: ["Video Editing", "Drone Footage Editing", "Color Grading", "Motion Graphics"],
    results: [
      { num: "38", label: "Units Sold in 60 Days" },
      { num: "3.4M", label: "Total Reach" },
      { num: "+91%", label: "Site Visit Bookings" }
    ],
    embed: "",
    featured: true
  },
  {
    slug: "horizon-infra-constructions",
    title: "From Blueprint to Brand",
    client: "Horizon Infra Constructions",
    industry: "Construction",
    category: "Construction",
    goal: "Document project milestones and craft a brand film that positions the company as a premium infrastructure builder.",
    servicesUsed: ["Brand Video", "Motion Graphics", "YouTube Editing"],
    results: [
      { num: "+68%", label: "Inbound B2B Leads" },
      { num: "1.2M", label: "YouTube Views" },
      { num: "12", label: "Corporate Contracts Won" }
    ],
    embed: "",
    featured: true
  },
  {
    slug: "brightpath-institute",
    title: "Learning, On Camera",
    client: "BrightPath Institute",
    industry: "Education",
    category: "Education",
    goal: "Produce admissions campaign videos and faculty spotlights to boost enrollment for the new academic year.",
    servicesUsed: ["Video Editing", "Social Media Content", "Motion Graphics"],
    results: [
      { num: "+56%", label: "Admission Enquiries" },
      { num: "890K", label: "Social Impressions" },
      { num: "22%", label: "Cost per Lead Reduction" }
    ],
    embed: "",
    featured: false
  },
  {
    slug: "novara-skincare",
    title: "A Product Worth Watching",
    client: "Novara Skincare",
    industry: "D2C Beauty",
    category: "Product Commercials",
    goal: "Design a high-end commercial that elevates the product's perceived value and drives D2C website conversions.",
    servicesUsed: ["Advertisement Video", "Motion Graphics", "Color Grading"],
    results: [
      { num: "+210%", label: "Website Conversions" },
      { num: "5.6x", label: "ROAS" },
      { num: "1.8M", label: "Views in 30 Days" }
    ],
    embed: "",
    featured: false
  },
  {
    slug: "vertex-consulting",
    title: "Corporate Story, Cinematically Told",
    client: "Vertex Consulting Group",
    industry: "Corporate",
    category: "Corporate",
    goal: "Create a corporate identity film for investor presentations and a refreshed careers page.",
    servicesUsed: ["Brand Video", "Video Editing", "Motion Graphics"],
    results: [
      { num: "3", label: "Investor Meetings Closed" },
      { num: "+44%", label: "Career Page Applications" },
      { num: "410K", label: "LinkedIn Views" }
    ],
    embed: "",
    featured: false
  },
  {
    slug: "urbanroots-cafe-reels",
    title: "Reels That Sold Out Tables",
    client: "UrbanRoots Café",
    industry: "F&B / Personal Brand",
    category: "Social Media Reels",
    goal: "Produce a weekly short-form content engine to grow local awareness and drive weekend footfall.",
    servicesUsed: ["Short-form Reels", "Social Media Content", "AI Video Creation"],
    results: [
      { num: "620K", label: "Followers Gained" },
      { num: "+180%", label: "Weekend Footfall" },
      { num: "48", label: "Viral Reels (500K+ views)" }
    ],
    embed: "",
    featured: true
  },
  {
    slug: "nexora-ai-launch",
    title: "AI-Generated. Human-Perfected.",
    client: "Nexora Technologies",
    industry: "SaaS / Startup",
    category: "AI Videos",
    goal: "Launch a product using fully AI-generated visuals and voice, edited into a broadcast-ready campaign.",
    servicesUsed: ["AI Video Creation", "Motion Graphics", "Advertisement Video"],
    results: [
      { num: "9 Days", label: "Concept to Launch" },
      { num: "72%", label: "Lower Production Cost" },
      { num: "1.1M", label: "Impressions" }
    ],
    embed: "",
    featured: false
  },
  {
    slug: "meridian-hospital-reels",
    title: "Doctor Reels That Build Authority",
    client: "Meridian Multispecialty Hospital",
    industry: "Healthcare",
    category: "Social Media Reels",
    goal: "Position specialist doctors as trusted authorities through consistent short-form educational content.",
    servicesUsed: ["Short-form Reels", "Social Media Content"],
    results: [
      { num: "+95%", label: "Doctor Profile Visits" },
      { num: "310K", label: "Monthly Reach" },
      { num: "+63%", label: "Appointment Bookings" }
    ],
    embed: "",
    featured: false
  },
  {
    slug: "greenfield-interiors",
    title: "Interiors That Feel Cinematic",
    client: "Greenfield Interior Studio",
    industry: "Interior Design",
    category: "Construction",
    goal: "Turn interior design walkthroughs into elegant showcase films for high-ticket client acquisition.",
    servicesUsed: ["Video Editing", "Color Grading", "Brand Video"],
    results: [
      { num: "+120%", label: "Qualified Enquiries" },
      { num: "1.4M", label: "Instagram Reach" },
      { num: "9", label: "Premium Projects Signed" }
    ],
    embed: "",
    featured: false
  },
  {
    slug: "founder-personal-brand",
    title: "Building a Founder's Personal Brand",
    client: "Confidential Founder Client",
    industry: "Personal Brand",
    category: "Social Media Reels",
    goal: "Grow a founder's personal brand on Instagram and LinkedIn through consistent, story-driven video content.",
    servicesUsed: ["Short-form Reels", "Social Media Content", "AI Video Creation"],
    results: [
      { num: "410K", label: "New Followers" },
      { num: "+300%", label: "Engagement Rate" },
      { num: "6", label: "Brand Deals Landed" }
    ],
    embed: "",
    featured: false
  },
  {
    slug: "pulse-fitness-commercial",
    title: "A Commercial That Moves",
    client: "Pulse Fitness Studio",
    industry: "Fitness",
    category: "Product Commercials",
    goal: "Produce a high-energy commercial to launch a new studio location and drive membership signups.",
    servicesUsed: ["Advertisement Video", "Motion Graphics"],
    results: [
      { num: "300+", label: "Memberships in Launch Week" },
      { num: "2.3M", label: "Ad Impressions" },
      { num: "3.9x", label: "ROAS" }
    ],
    embed: "",
    featured: false
  }
];

const SERVICES = [
  {
    icon: "film",
    title: "Video Editing",
    desc: "Precision-cut, story-driven edits that hold attention from the first frame to the last.",
    points: ["Narrative structuring", "Sound design & mixing", "Color correction", "Multi-camera sync"]
  },
  {
    icon: "bolt",
    title: "Short-form Reels",
    desc: "Scroll-stopping Reels & Shorts engineered for retention, shares, and algorithmic reach.",
    points: ["Hook-first storytelling", "Trend-aware pacing", "Caption & subtitle design", "Platform-optimized exports"]
  },
  {
    icon: "sparkles",
    title: "AI Video Creation",
    desc: "Faster, cost-efficient production using AI visuals, voice, and avatars — polished by human craft.",
    points: ["AI b-roll & visuals", "AI voiceover & dubbing", "Script-to-video pipelines", "Rapid iteration"]
  },
  {
    icon: "layers",
    title: "Motion Graphics",
    desc: "Clean, premium animated graphics that elevate brand perception and simplify complex ideas.",
    points: ["Logo animation", "Lower-thirds & titles", "Infographic animation", "Kinetic typography"]
  },
  {
    icon: "grid",
    title: "Social Media Content",
    desc: "A consistent content engine across platforms — planned, edited, and delivered on schedule.",
    points: ["Content calendars", "Multi-platform formatting", "Thumbnail design", "Performance-informed edits"]
  },
  {
    icon: "shield",
    title: "Brand Videos",
    desc: "Signature brand films that communicate mission, trust, and scale to investors and customers alike.",
    points: ["Brand storytelling", "Corporate documentaries", "Culture & careers films", "Investor-ready polish"]
  },
  {
    icon: "youtube",
    title: "YouTube Editing",
    desc: "Long-form editing that keeps retention high while building a binge-worthy channel identity.",
    points: ["Retention-focused pacing", "Custom thumbnails", "Chapter markers & SEO", "Channel consistency"]
  },
  {
    icon: "megaphone",
    title: "Advertisement Videos",
    desc: "Performance-driven ad creatives built to convert across Meta, YouTube, and Google Ads.",
    points: ["Direct-response scripting", "A/B creative variants", "Platform-native formats", "Conversion-focused CTAs"]
  }
];

const PROCESS_STEPS = [
  { title: "Discovery", desc: "Understand your brand, audience, and business goals in depth." },
  { title: "Strategy", desc: "Map content pillars, formats, and a plan built around measurable outcomes." },
  { title: "Editing", desc: "Cinematic, precision editing with sound design, color, and motion graphics." },
  { title: "Review", desc: "Structured revision rounds until every frame meets the brief." },
  { title: "Delivery", desc: "Platform-optimized exports delivered on time, every time." },
  { title: "Support", desc: "Ongoing performance check-ins and content iteration post-launch." }
];

const TESTIMONIALS = [
  {
    name: "Dr. Ananya Rao",
    role: "Medical Director, Aster Wellness Hospital",
    quote: "Our patient enquiries doubled within two months. The videos finally reflect the quality of care we actually provide.",
    initials: "AR",
    color: "#4f8cff"
  },
  {
    name: "Rohan Mehta",
    role: "Founder, Skyline Realty Group",
    quote: "Every property film feels like a movie trailer. Clients tell us they booked a site visit because of the video alone.",
    initials: "RM",
    color: "#7a5cff"
  },
  {
    name: "Priya Nair",
    role: "Marketing Head, Horizon Infra Constructions",
    quote: "Professional, fast, and genuinely strategic. Our brand film is now the first thing we send to new investors.",
    initials: "PN",
    color: "#ff8a5c"
  },
  {
    name: "Karthik Iyer",
    role: "Founder, UrbanRoots Café",
    quote: "We went from an unknown local café to a neighborhood name in three months of consistent Reels.",
    initials: "KI",
    color: "#2fbf8f"
  },
  {
    name: "Meera Shah",
    role: "Co-founder, Nexora Technologies",
    quote: "The AI-video workflow shaved weeks off our launch timeline without looking anything like a shortcut.",
    initials: "MS",
    color: "#ff5c8a"
  },
  {
    name: "Arjun Verma",
    role: "Principal, BrightPath Institute",
    quote: "Parents specifically mention the videos when they enquire. That's the clearest ROI we could ask for.",
    initials: "AV",
    color: "#5cc8ff"
  }
];

const FAQS = [
  {
    q: "What industries do you work with?",
    a: "I specialize in working with businesses, doctors & hospitals, real estate companies, construction & interior brands, educational institutions, personal brands, and startups — helping each translate their credibility into cinematic, trust-building video content."
  },
  {
    q: "How does the project process work?",
    a: "Every project follows six stages: Discovery, Strategy, Editing, Review, Delivery, and Support. You'll always know exactly what stage your project is in and what to expect next."
  },
  {
    q: "How long does a typical project take?",
    a: "Short-form content (Reels/Shorts) typically turns around in 2–4 days per batch. Brand films, commercials, and case-study-level projects usually take 1–3 weeks depending on scope and revisions."
  },
  {
    q: "Do you offer AI video creation?",
    a: "Yes. I use AI tools for visuals, voiceovers, and rapid iteration — always refined with human editing, sound design, and color grading so the final output feels premium, not automated."
  },
  {
    q: "How many revisions are included?",
    a: "Every package includes structured revision rounds during the Review stage. Additional rounds beyond the agreed scope can be added flexibly based on project needs."
  },
  {
    q: "What do you need from me to get started?",
    a: "Raw footage or assets (if available), brand guidelines or references, and a short discovery call to align on goals. If you don't have footage yet, I can also help plan and direct the shoot or produce fully AI-generated content."
  },
  {
    q: "Do you sign an NDA or confidentiality agreement?",
    a: "Yes, for corporate, healthcare, and startup clients I'm happy to sign an NDA before any assets are shared."
  },
  {
    q: "How do we get started?",
    a: "Book a free discovery call using the contact page. We'll discuss your goals, review sample work relevant to your industry, and outline a plan with clear pricing before any commitment."
  }
];

const SOFTWARE_STACK = [
  { icon: "🎬", name: "Premiere Pro" },
  { icon: "🌀", name: "After Effects" },
  { icon: "🎨", name: "DaVinci Resolve" },
  { icon: "🖌️", name: "Photoshop" },
  { icon: "🤖", name: "Runway ML" },
  { icon: "🗣️", name: "ElevenLabs" },
  { icon: "🧠", name: "Midjourney" },
  { icon: "🎧", name: "Audition" },
  { icon: "✂️", name: "CapCut" },
  { icon: "📐", name: "Figma" },
  { icon: "🎞️", name: "Frame.io" },
  { icon: "☁️", name: "LumaFusion" }
];

const CLIENT_LOGOS = [
  "Aster Wellness", "Skyline Realty", "Horizon Infra", "BrightPath Institute",
  "Novara Skincare", "Vertex Consulting", "UrbanRoots Café", "Nexora Technologies"
];

const STATS = [
  { num: 180, suffix: "+", label: "Projects Delivered" },
  { num: 45, suffix: "M+", label: "Views Generated" },
  { num: 60, suffix: "+", label: "Businesses Served" },
  { num: 5, suffix: "+", label: "Years of Experience" }
];
