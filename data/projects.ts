export type Project = {
  title: string;
  category: string;
  description: string;
  longDescription: string;
  image: string;
  imageFit?: "cover" | "contain";
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  loomUrl?: string;
  loomUrls?: string[];
  featured: boolean;
  results: string[];
  status: string;
  client?: string;
};

export const projects: Project[] = [
  {
    title: "Shawarma Guys",
    category: "Automation",
    description: "Automation and admin rebuild for a multi-location restaurant ordering system using Google Sheets and Slack.",
    longDescription:
      "Recovered Gmail access, backed up Sheets data, removed old developer access, reviewed Apps Script code, and built a new parallel system with admin panel, mobile ordering, user management, Slack integration, and PDF report generation.",
    image: "/images/shawarma-guys-logo.png",
    imageFit: "contain",
    technologies: ["Google Apps Script", "Google Sheets", "Slack API", "PDF Generation", "Multi-Location Admin Panel"],
    liveUrl: "TODO",
    loomUrl: "https://drive.google.com/drive/folders/1UftmV7k0vxwbHEx563Iz9VsPcpugnKai?usp=sharing",
    featured: true,
    results: [
      "Client has full ownership of all accounts and code.",
      "Products, vendors, and staff can be added in under 60 seconds.",
      "Multi-location Slack workspaces and PDF report generation.",
    ],
    status: "Delivered & in active use",
  },
  {
    title: "Fetch Recruitments",
    category: "AI Automation",
    description: "AI-powered inbound phone system for triage, routing, logging, and after-hours recruitment coverage.",
    longDescription:
      "Built five n8n workflows covering job enquiries, payroll routing, general fallback, complaint escalation, and recruiter lookup with OpenAI fuzzy matching.",
    image: "/images/fetch-recruitments-general-enquiry-workflow.png",
    technologies: ["n8n", "Retell AI", "AWS SES", "Google Sheets", "OpenAI", "Webhook", "HTML Email Templates"],
    liveUrl: "TODO",
    loomUrl: "https://drive.google.com/drive/folders/19o8XcdYqZjviU_sEqpTtJ8TSGJBa8MeR?usp=sharing",
    featured: true,
    results: [
      "100% inbound call coverage including after hours.",
      "Monitored error path in every workflow.",
      "Complaints reach admin and manager instantly.",
    ],
    status: "Live & active",
  },
  {
    title: "Bambu Wellness Center",
    category: "CRM",
    description: "Full GoHighLevel CRM build for a boutique spa and wellness clinic in Curacao.",
    longDescription:
      "Delivered a 7-phase GoHighLevel/Twilead build with CRM cleanup, AI sales agent, resource-aware booking, 23 workflows, and QuickBooks sync.",
    image: "/images/bambu-wellness-leads-pipeline.png",
    technologies: ["GoHighLevel", "Twilead", "Conversation AI", "QuickBooks", "WhatsApp", "Facebook CAPI", "Google Calendar"],
    liveUrl: "TODO",
    loomUrls: [
      "https://www.loom.com/share/048568d81d0c4e2e9941daa44ad14452",
      "https://www.loom.com/share/954fc7feeb0b43d2b79aa4e3f4042d9b",
    ],
    featured: true,
    results: [
      "383 existing leads cleaned, tagged, segmented, and made re-engagement ready.",
      "68 broken Round Robin calendars deleted and about 25 Service Calendars rebuilt.",
      "23 workflows built from scratch.",
    ],
    status: "Delivered",
    client: "Bambu Wellness Center, Curacao",
  },
  {
    title: "Zapit Pest Control",
    category: "CRM",
    description: "GoHighLevel CRM setup and automation build for a pest control business.",
    longDescription:
      "Configured GoHighLevel account, pipeline setup, lead capture, contact management workflows, and automated client communication sequences.",
    image: "/images/zapit-pest-control-workflows.png",
    technologies: ["GoHighLevel", "CRM Automation", "Pipeline Management", "Lead Capture"],
    loomUrls: [
      "https://www.loom.com/share/7f4f480c19ec420bb255001aa1d8bf52",
      "https://www.loom.com/share/c8d72f9cf0364130a0370cf22edd24073",
      "https://www.loom.com/share/37add6ed9ed94bc98e1693cd7c79a4364",
    ],
    featured: false,
    results: ["GoHighLevel account configuration.", "Pipeline setup.", "Automated client communication sequences."],
    status: "Delivered",
  },
  {
    title: "BottleKit",
    category: "CRM",
    description: "GoHighLevel CRM setup and automation build for BottleKit.",
    longDescription:
      "GoHighLevel configuration covering contact management, pipeline setup, and workflow automations.",
    image: "/images/bottlekit-ai-automates.png",
    technologies: ["GoHighLevel", "CRM", "Automation", "Pipeline"],
    liveUrl: "https://www.bottlekit.ai/",
    loomUrl: "https://www.loom.com/share/4b689cd80e0a4c99aa67e9d99a4996b5",
    featured: false,
    results: ["Contact management setup.", "Pipeline setup.", "Workflow automations."],
    status: "Delivered",
  },
  {
    title: "HI Roots Rentals",
    category: "AI Automation",
    description: "AI email automation and daily reporting workflows for a rental property business.",
    longDescription:
      "Built email classification workflows for hot leads, inquiries, FAQs, and ignored messages, plus nightly owner reporting from Airtable activity.",
    image: "/images/hi-roots-rentals-workflow.png",
    technologies: ["n8n", "Airtable", "OpenAI", "CRM", "SMS", "Email Classification AI"],
    liveUrl: "TODO",
    loomUrl: "TODO",
    featured: true,
    results: [
      "Zero manual email triage.",
      "Hot leads get instant SMS and CRM task.",
      "Owner gets nightly intelligence summary automatically.",
    ],
    status: "Live & active",
  },
  {
    title: "Smart Automation - Prospectroi.ai",
    category: "AI Automation",
    description: "AI enquiry management system connecting Retell AI, Google Sheets, AWS SES, and n8n DataTables.",
    longDescription:
      "Built six workflows for job enquiry lookup, enquiry logging, recruiter data sync, payroll routing, general fallback, and complaint escalation.",
    image: "/images/projects-reference.png",
    technologies: ["n8n", "Retell AI", "AWS SES", "Google Sheets", "n8n DataTables", "OpenAI", "Webhook"],
    liveUrl: "TODO",
    loomUrl: "TODO",
    featured: true,
    results: ["Automated inbound call processing.", "Categorized and routed enquiries.", "Published on LinkedIn with workflow screenshots."],
    status: "Delivered",
    client: "Prospectroi.ai",
  },
  {
    title: "Framer Website Project",
    category: "Web Development",
    description: "Multi-page responsive website designed and built in Framer.",
    longDescription:
      "Delivered a Framer website with seven design screens, responsive layout, visual design, and screen-capture demo video in project files.",
    image: "/images/projects-reference.png",
    technologies: ["Framer", "Web Design", "Responsive Design"],
    liveUrl: "TODO",
    loomUrl: "TODO",
    featured: false,
    results: ["Multi-page Framer website.", "Responsive layout.", "Screen-capture demo included in project files."],
    status: "Delivered",
  },
  {
    title: "WordPress Consultancy Site",
    category: "Web Development",
    description: "WordPress website for a professional consultancy at opec.eu.com.",
    longDescription: "Full design, development, and CMS setup for a professional consultancy website.",
    image: "/images/opec-consultancy-site.png",
    technologies: ["WordPress", "PHP", "Web Design", "CMS"],
    liveUrl: "https://opec.eu.com/",
    featured: false,
    results: ["Live professional consultancy website.", "Full CMS setup."],
    status: "Live",
  },
  {
    title: "Smart Marketplace",
    category: "Full Stack",
    description: "AI-powered MERN e-commerce platform with Gemini product validation.",
    longDescription:
      "Sellers list products automatically validated by Google Gemini 2.0 Flash using product image and description before publishing.",
    image: "/images/projects-reference.png",
    technologies: ["MongoDB", "Express.js", "React", "Node.js", "Google Gemini 2.0 Flash", "Clerk", "Render"],
    liveUrl: "TODO",
    githubUrl: "https://github.com/aneeskhann/Smart_MarketPlace.git",
    featured: true,
    results: ["AI product validation.", "Real-time stock management.", "Secure auth via Clerk."],
    status: "Built & deployed",
  },
  {
    title: "Smart Application Portal",
    category: "Full Stack",
    description: "AI job, internship, and scholarship portal with CV-based recommendations.",
    longDescription:
      "Full-stack MERN portal where Gemini 2.0 Flash reads a user's CV and recommends suitable opportunities from the database.",
    image: "/images/projects-reference.png",
    technologies: ["MongoDB", "Express.js", "React", "Node.js", "Google Gemini 2.0 Flash", "Clerk", "Multer"],
    liveUrl: "TODO",
    githubUrl: "https://github.com/aneeskhann/Smart-Application-Portal.git",
    featured: true,
    results: ["CV-based opportunity recommendations.", "Jobs, internships, and scholarships.", "Role-based admin and user dashboards."],
    status: "Built & deployed",
  },
  {
    title: "Real-Time Collaboration System",
    category: "Full Stack",
    description: "Production-ready collaboration platform built during the CodeAlpha Full Stack Internship.",
    longDescription:
      "Multi-user video calling, real-time chat, file sharing, and interactive whiteboard secured with JWT.",
    image: "/images/projects-reference.png",
    technologies: ["React.js", "Next.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "WebRTC", "Socket.io", "JWT"],
    liveUrl: "TODO",
    githubUrl: "https://github.com/aneeskhann/RealtimeCollab-Next.js-Application.git",
    loomUrl: "TODO",
    featured: true,
    results: ["Multi-user video calling.", "Real-time chat and whiteboard.", "JWT and bcrypt authentication."],
    status: "Built & deployed",
  },
  {
    title: "Multi-Server Load Balancer",
    category: "System Design",
    description: "NGINX and Node.js system design project demonstrating horizontal scalability.",
    longDescription:
      "NGINX distributes HTTP requests across three Node.js backend instances using round-robin load balancing while serving a static frontend.",
    image: "/images/projects-reference.png",
    technologies: ["NGINX", "Node.js", "Load Balancing", "Round-Robin", "System Design"],
    liveUrl: "TODO",
    githubUrl: "https://github.com/aneeskhann/Multi-Server-Load-Balancer.git",
    featured: false,
    results: ["Round-robin across three Node.js instances.", "Static frontend served by NGINX.", "Demonstrates traffic distribution and fault tolerance."],
    status: "System design / learning project",
  },
];

export const projectCategories = ["All", ...Array.from(new Set(projects.map((project) => project.category)))];
