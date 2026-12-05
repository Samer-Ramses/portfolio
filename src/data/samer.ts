export type ProjectFilterTag = "All" | "Next.js" | "Supabase" | "Firebase" | "Real-Time" | "Payments";

export interface ProjectScreenshot {
  src: string;
  caption: string;
}

export interface ProjectItem {
  slug: string;
  number: string;
  title: string;
  tagline: string;
  category: string;
  role: string;
  summary: string;
  overview: string;
  highlights: string[];
  stack: string[];
  filterTags: Exclude<ProjectFilterTag, "All">[];
  /** Main cover screenshot path inside /public/projects/... */
  image?: string;
  /** Additional screenshots displayed in the project detail gallery */
  gallery?: ProjectScreenshot[];
  coverTone: "cerulean" | "slate" | "mist";
  coverLabel: string;
  links: {
    live?: string;
    demo?: string;
    github?: string;
  };
}

export interface StackTab {
  id: string;
  label: string;
  description: string;
  items: string[];
}

export const samerData = {
  name: "Samer Ramses",
  role: "Full-Stack Software Engineer",
  location: "Egypt",
  photo: "/personal.png",
  resumeUrl: "/Samer-Ramses-CV.pdf",
  heroHeadlineTop: "Building web products",
  heroHeadlineAccent: "built to ship.",
  heroIntro:
    "I'm Samer Ramses — a Full-Stack Software Engineer crafting fast, reliable web applications end to end with Next.js, React, Node.js, MongoDB, and MySQL.",
  email: "samerramses00@gmail.com",
  phone: "+201119475115",
  phoneDisplay: "+20 111 947 5115",
  whatsappUrl: "https://wa.me/201119475115",
  socials: {
    github: "https://github.com/Samer-Ramses",
    linkedin: "https://www.linkedin.com/in/samer-ramses-50644a373",
  },
  projects: [
    {
      slug: "finddif",
      number: "01",
      title: "FindDif",
      tagline: "Real-Time Multiplayer & Adventure Spot-the-Difference Game",
      category: "Real-Time Multiplayer",
      role: "Solo Full-Stack Engineer",
      summary:
        "A bilingual (EN/AR) spot-the-difference game built from scratch with 384+ visual puzzles, chapter progression, streaks & XP, and real-time 1v1 friend duels.",
      overview:
        "FindDif was designed and built completely from scratch as a gamified visual puzzle adventure. Players can jump straight into a 5-level free guest trial or create an account to unlock 384+ hand-crafted puzzles across 48 themed units, earn stars, XP, and daily streaks, or challenge friends head-to-head in real-time 1v1 private rooms — with full English (LTR) & Arabic (RTL) switching, sound feedback, hint system, disconnect detection, and Google AdSense.",
      highlights: [
        "384+ hand-crafted visual puzzles organized across 48 themed chapters with stars, XP, and daily streak tracking.",
        "Real-time 1v1 Friend Duel mode via private room codes, plus instant 5-level guest play without signup.",
        "Interactive gameplay HUD with live timer, progress bar, limited hint system, and audio feedback.",
        "Full one-click English (LTR) & Arabic (RTL) localization, auth, disconnect detection, and AdSense integration.",
      ],
      stack: ["Next.js", "Supabase", "Tailwind CSS", "Real-Time Sync", "EN / AR RTL"],
      filterTags: ["Next.js", "Supabase", "Real-Time"],
      image: "/projects/finddif-home.png",
      gallery: [
        {
          src: "/projects/finddif-gameplay.png",
          caption: "Active Gameplay — side-by-side illustrated puzzles, live timer, progress bar & hints",
        },
        {
          src: "/projects/finddif-arabic.png",
          caption: "Full Bilingual Arabic (RTL) & English (LTR) interface mirroring",
        },
        {
          src: "/projects/finddif-units.png",
          caption: "Chapter Progression Map — 48 themed units with star milestones & level unlocking",
        },
        {
          src: "/projects/finddif-duel.png",
          caption: "1v1 Friend Duel — head-to-head puzzle race via private room codes",
        },
        {
          src: "/projects/finddif-home.png",
          caption: "Adventure Hub — 384+ levels, daily streaks, stars & XP tracking",
        },
      ],
      coverTone: "cerulean",
      coverLabel: "384+ Puzzles · 1v1 Friend Duel · EN / AR",
      links: {
        live: "https://find-the-difference-game.vercel.app/",
      },
    },
    {
      slug: "technology-mol",
      number: "02",
      title: "Technology-Mol",
      tagline: "Full-Stack Arabic RTL Electronics E-Commerce Store & Admin Dashboard",
      category: "E-Commerce & Payments",
      role: "Solo Full-Stack Engineer",
      summary:
        "A complete Arabic (RTL) electronics storefront featuring multi-filter catalog browsing, zoomable multi-image product pages, a gamified Lucky Wheel for promo codes, Fawaterak & COD checkout, and an admin analytics dashboard.",
      overview:
        "Technology-Mol (تكنولوجي مول) is a production Arabic RTL e-commerce platform built from scratch for a tech & electronics retailer in Egypt. It spans 119+ products across 9 categories with live multi-criteria filtering (category, price range slider, in-stock, and deals-only), rich product detail pages with zoomable galleries and related recommendations, a gamified Lucky Wheel that awards redeemable discount coupons, dynamic Egyptian governorate shipping, Fawaterak online payments (Cards, Meeza, Fawry & Mobile Wallets) alongside Cash on Delivery, and a full statistics admin dashboard.",
      highlights: [
        "Advanced storefront catalog with category counts, price range slider, in-stock & deals filters, sorting, pagination, and Grid/List view toggle.",
        "Rich product detail pages with multi-image zoomable galleries, variant stock caps, savings badges, specifications, and related product recommendations.",
        "Integrated checkout supporting Fawaterak online payments (Cards, Meeza, Fawry, Wallets), Cash on Delivery, dynamic governorate shipping fees, and promo codes.",
        "Gamified Lucky Wheel reward system for earning discount coupons, backed by customer auth and an admin dashboard with live store statistics.",
      ],
      stack: ["Next.js", "Supabase", "Fawaterak", "Tailwind CSS", "Arabic RTL"],
      filterTags: ["Next.js", "Supabase", "Payments"],
      image: "/projects/technology-mol-catalog.png",
      gallery: [
        {
          src: "/projects/technology-mol-home.png",
          caption: "Storefront Homepage — hero promotional carousel, global search & category browser with live product counts",
        },
        {
          src: "/projects/technology-mol-product.png",
          caption: "Product Detail Page — 6-image zoomable gallery, discount savings badge, variant stock cap & specs",
        },
        {
          src: "/projects/technology-mol-cart.png",
          caption: "Cart & Single-Page Checkout — dynamic governorate shipping, Fawaterak online payment, COD & promo codes",
        },
        {
          src: "/projects/technology-mol-catalog.png",
          caption: "Multi-Filter Storefront — category counts, price slider, sorting, search & Grid/List view",
        },
      ],
      coverTone: "slate",
      coverLabel: "Arabic RTL Storefront · Fawaterak · Lucky Wheel",
      links: {
        live: "https://tech-mol.vercel.app/",
      },
    },
    {
      slug: "modrboon",
      number: "03",
      title: "Modrboon (مدربون)",
      tagline: "Digital Certificate Issuance & QR Verification Platform",
      category: "Production SaaS · Company",
      role: "End-to-End Full-Stack Engineer (The Base Tech)",
      summary:
        "A live production platform built end to end — from client requirements to Vercel deployment — managing 7,700+ verified student certificates with bilingual Arabic/English PDF generation, dynamic QR verification, Excel bulk import, and a multi-center admin dashboard.",
      overview:
        "Modrboon (مدربون) is a live production digital certificate management and verification platform built at The Base Tech from initial client requirement gathering all the way to deployment and ongoing production use. Serving multiple training centers and managing over 7,700+ verified student certificates in Firestore, it pairs a public instant lookup portal (via serial number or dynamic QR code) with a multi-center admin studio featuring visual template customization, automated Arabic & English PDF rendering (jsPDF + Arabic reshaping), Excel/clipboard bulk student imports, and one-click bulk ZIP certificate exports.",
      highlights: [
        "Owned the full lifecycle from client requirements gathering and database architecture to live Vercel production deployment (7,700+ verified certificates active in production).",
        "Built a multi-center Certificate Studio generating bilingual Arabic & English PDFs (jsPDF + arabic-reshaper) with embedded dynamic QR codes and customizable template fields (trainer signature, hours, date).",
        "Engineered high-volume operations: Excel (.xlsx) & clipboard bulk student import, infinite-scroll search across thousands of records, single PDF downloads, and bulk ZIP archive exports (JSZip).",
        "Delivered an instant public verification portal (/search & /verify) backed by Firebase Firestore real-time lookup and protected training-center authentication.",
      ],
      stack: ["Next.js", "Firebase Firestore", "Tailwind CSS", "jsPDF", "QRCode", "JSZip", "SheetJS (XLSX)"],
      filterTags: ["Next.js", "Firebase"],
      image: "/projects/modrboon-home.png",
      gallery: [
        {
          src: "/projects/modrboon-certificates.png",
          caption: "Multi-Center Certificate Studio — bilingual AR/EN QR-coded templates, dynamic trainer fields, single PDF & bulk ZIP export",
        },
        {
          src: "/projects/modrboon-verify.png",
          caption: "Public Verification Portal — instant certificate authenticity lookup by full name or serial number",
        },
        {
          src: "/projects/modrboon-features.png",
          caption: "Platform Capabilities — dynamic QR codes, anti-forgery verification, permanent registry & 24/7 global access",
        },
        {
          src: "/projects/modrboon-login.png",
          caption: "Training Center Authentication — protected portal login for accredited centers",
        },
      ],
      coverTone: "cerulean",
      coverLabel: "7,700+ Live Certificates · QR Verification · Bulk PDF/ZIP",
      links: {
        live: "https://modrboon.vercel.app/",
      },
    },
    {
      slug: "whatsapp-pro",
      number: "04",
      title: "WhatsApp Pro",
      tagline: "Multi-User WhatsApp Campaign, Scheduling & Broadcast Platform",
      category: "Full-Stack SaaS · Real-Time",
      role: "Full-Stack Software Engineer (The Base Tech)",
      summary:
        "A full-stack multi-user WhatsApp management SaaS built with Next.js, Node.js (Express), MySQL (Sequelize), Socket.IO, and Baileys — supporting QR/pairing-code sessions, Excel & mobile contact imports, smart anti-ban scheduling, and in-browser voice note broadcasts.",
      overview:
        "WhatsApp Pro is an end-to-end enterprise SaaS dashboard engineered for merchants, clinics, real estate teams, and educational centers to run automated WhatsApp marketing and reminder campaigns safely. Built with a Node.js (Express 5) + Sequelize/MySQL + Socket.IO backend powered by the lightweight Baileys engine (~19MB RAM per user session) and a sleek Arabic RTL Next.js frontend, it supports multi-user QR & pairing-code authentication, 1-click Mobile Contact Picker & Excel/CSV imports with automatic international phone normalization, scheduled text/image/document/voice-note broadcasts with randomized human-like anti-ban delays, automated post-broadcast media cleanup, and VPS deployment with PM2 & Nginx.",
      highlights: [
        "Engineered a multi-user WhatsApp session engine using Node.js, Express 5, Socket.IO, and Baileys (~19MB RAM per session) with live QR code and 8-digit pairing-code linking.",
        "Built a 24-hour Smart Broadcast Scheduler via node-cron supporting text, images, documents (10MB cap), and in-browser 30s voice-note recording with anti-ban delays and automatic disk cleanup.",
        "Implemented Contacts & Group Segmentation with 1-click Mobile Contact Picker, Excel/CSV bulk import (ExcelJS) with downloadable templates, and automatic Egyptian/international phone normalization on MySQL & Sequelize.",
        "Built a Super Admin Control Panel featuring license key generation & subscription management, user controls, live WhatsApp connections radar, and real-time server RAM/uptime telemetry.",
      ],
      stack: ["Next.js", "Node.js", "Express", "MySQL", "Socket.IO", "Baileys", "Tailwind CSS"],
      filterTags: ["Next.js", "Real-Time"],
      image: "/projects/whatsapp-pro-dashboard.png",
      gallery: [
        {
          src: "/projects/whatsapp-pro-broadcast.png",
          caption: "Smart Broadcast Studio — 24-hour scheduling, media attachments, in-browser voice note recorder & live schedule preview",
        },
        {
          src: "/projects/whatsapp-pro-admin.png",
          caption: "Super Admin Panel — license key generator, user management, WhatsApp live radar & server RAM/uptime telemetry",
        },
        {
          src: "/projects/whatsapp-pro-contacts.png",
          caption: "Contacts & Group Segmentation — mobile picker, Excel/CSV import, batch entry & group filtering",
        },
        {
          src: "/projects/whatsapp-pro-excel.png",
          caption: "Bulk Excel / CSV Import Modal — visual column schema guide & downloadable sample template",
        },
        {
          src: "/projects/whatsapp-pro-hero.png",
          caption: "SaaS Landing Page — dark-emerald Arabic RTL hero & product positioning",
        },
        {
          src: "/projects/whatsapp-pro-pricing.png",
          caption: "Subscription Tiers — Free Trial vs. Unlimited Pro licensing plans",
        },
        {
          src: "/projects/whatsapp-pro-guide.png",
          caption: "Illustrated User Guide — in-app Arabic onboarding for QR linking, imports & anti-ban workflows",
        },
      ],
      coverTone: "slate",
      coverLabel: "Baileys Engine · Socket.IO · Scheduled Broadcasts",
      links: {},
    },
    {
      slug: "recommendy",
      number: "05",
      title: "Recommendy",
      tagline: "Personalized Scholarships & Internships Recommendation Platform",
      category: "Team Lead · Real-Time",
      role: "Frontend Team Lead",
      summary:
        "Led the frontend team alongside backend engineers to build a student opportunities platform with personalized internship & scholarship feeds, an interactive Chat Assistant, SignalR real-time messaging & notifications, OAuth onboarding, and Stripe.",
      overview:
        "Recommendy helps university students and fresh graduates discover scholarships, internships, and career opportunities tailored to their profiles. As Frontend Team Lead, I coordinated closely with the ASP.NET API & MS SQL Server backend team to deliver the entire interface under tight deadlines — featuring profile-based recommendations, an interactive Chat Assistant that suggests matching internships, real-time chat, notifications, and comments via SignalR, role-based Google/GitHub OAuth onboarding, and Stripe integration.",
      highlights: [
        "Led the frontend engineering team and coordinated API contracts with the ASP.NET & MS SQL Server backend team under tight deadlines.",
        "Built the interactive Chat Assistant frontend that recommends tailored internships and scholarships based on each student's skills and profile.",
        "Engineered real-time chat, instant notifications, and live comments powered by SignalR.",
        "Implemented student/company onboarding with photo upload, Google & GitHub OAuth, dark/light theme support, and Stripe payments.",
      ],
      stack: ["Next.js", "ASP.NET API", "MS SQL Server", "SignalR", "Stripe", "Tailwind CSS"],
      filterTags: ["Next.js", "Real-Time", "Payments"],
      image: "/projects/recommendy-feed.jpg",
      gallery: [
        {
          src: "/projects/recommendy-chatbot.jpg",
          caption: "Interactive Chat Assistant — recommending tailored internships alongside the live opportunities feed",
        },
        {
          src: "/projects/recommendy-landing.jpg",
          caption: "Landing Page — clean onboarding entry point for students discovering scholarships & internships",
        },
        {
          src: "/projects/recommendy-signup.jpg",
          caption: "Role-Based Registration — profile photo upload, bio, and Google / GitHub OAuth sign-up",
        },
      ],
      coverTone: "mist",
      coverLabel: "Scholarships & Internships · Chat Assistant · SignalR",
      links: {
        github: "https://github.com/Samer-Ramses/recommendy",
      },
    },
  ] as ProjectItem[],
  about: {
    heading: "From first Figma frame to a live production server.",
    story: [
      "I care about shipping complete, well-structured software — not just isolated screens. At The Base Tech, I work directly with clients from gathering requirements to owning the full-stack architecture, building responsive React & Next.js interfaces, designing Node.js (Express) REST APIs with MySQL and MongoDB, and deploying reliably on Linux VPS and Vercel.",
      "Whether it's real-time multiplayer state, payment integrations with Paymob and Stripe, or data-heavy admin dashboards with charts and paginated tables, I focus on clean code that feels effortless to use.",
    ],
    pillars: [
      {
        number: "01",
        title: "End-to-End Ownership",
        body: "Requirements, database design, APIs, UI, payment gateways, and production VPS/Vercel deployment.",
      },
      {
        number: "02",
        title: "Real-Time & Interactive",
        body: "Live multiplayer sync, SignalR chat & notifications, responsive dashboards, and smooth UI polish.",
      },
      {
        number: "03",
        title: "Production Discipline",
        body: "Authentication, role-based access, file uploads, clean schemas, and maintainable TypeScript/React code.",
      },
    ],
  },
  stackTabs: [
    {
      id: "frontend",
      label: "Frontend",
      description: "Responsive, fast interfaces translated cleanly from Figma to production.",
      items: ["Next.js", "React", "Tailwind CSS", "TypeScript", "JavaScript", "HTML5", "CSS3", "Bootstrap"],
    },
    {
      id: "backend",
      label: "Backend & Data",
      description: "Structured REST APIs and relational & NoSQL database architecture.",
      items: ["Node.js", "Express.js", "Supabase", "Firebase", "MongoDB", "MySQL", "MS SQL Server", "REST APIs"],
    },
    {
      id: "languages",
      label: "Languages",
      description: "Strong CS foundation across modern web and systems languages.",
      items: ["JavaScript (Proficient)", "TypeScript", "C#", "C++", "Java", "Python", "PHP", "Go"],
    },
    {
      id: "infra",
      label: "Cloud & Payments",
      description: "Shipping, version control, server deployments, and online payments.",
      items: ["Vercel", "Linux VPS", "Git & GitHub", "Fawaterak", "Paymob", "Stripe"],
    },
  ] satisfies StackTab[],
  credentials: [
    {
      label: "Experience",
      title: "Full-Stack Software Engineer — The Base Tech",
      meta: "Dec 2025 – Oct 2026",
    },
    {
      label: "Education",
      title: "B.Sc. Computer Science — Assiut University",
      meta: "July 2025 · GPA 3.46",
    },
    {
      label: "Certification",
      title: "The Ultimate React Course (React & Next.js)",
      meta: "Udemy · Certificate",
    },
    {
      label: "Languages",
      title: "Arabic & English",
      meta: "Arabic (Native) · English (Proficient)",
    },
  ],
};

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return samerData.projects.find((p) => p.slug === slug);
}
