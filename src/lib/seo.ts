import { samerData, type ProjectItem } from "@/data/samer";

const FALLBACK_SITE_URL = "https://samer-ramses.me";

function resolveSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL ||
    "";

  const trimmed = raw.trim().replace(/\/+$/, "");
  if (!trimmed) return FALLBACK_SITE_URL;

  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  try {
    return new URL(withProtocol).origin;
  } catch {
    return FALLBACK_SITE_URL;
  }
}

export const SITE_URL = resolveSiteUrl();

export function buildHomeJsonLd() {
  const sameAs = [samerData.socials.github, samerData.socials.linkedin].filter(
    (url) => url && url !== "https://github.com" && url !== "https://linkedin.com"
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: samerData.name,
        url: SITE_URL,
        image: `${SITE_URL}${samerData.photo}`,
        jobTitle: samerData.role,
        description: samerData.heroIntro,
        email: `mailto:${samerData.email}`,
        telephone: samerData.phone,
        address: {
          "@type": "PostalAddress",
          addressCountry: "EG",
        },
        worksFor: {
          "@type": "Organization",
          name: "The Base Tech",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Faculty of Computer and Information, Assiut University",
        },
        knowsLanguage: ["Arabic", "English"],
        knowsAbout: [
          "Next.js",
          "React",
          "TypeScript",
          "JavaScript",
          "Node.js",
          "Express.js",
          "MySQL",
          "MongoDB",
          "Supabase",
          "Firebase",
          "Tailwind CSS",
          "Socket.IO",
          "REST APIs",
          "Full-Stack Web Development",
        ],
        ...(sameAs.length > 0 ? { sameAs } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: `${samerData.name} — ${samerData.role}`,
        description: samerData.heroIntro,
        inLanguage: "en-US",
        author: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#projects`,
        name: "Featured Software Engineering Projects",
        itemListElement: samerData.projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: project.title,
          description: project.tagline,
          url: `${SITE_URL}/projects/${project.slug}`,
        })),
      },
    ],
  };
}

export function buildProjectJsonLd(project: ProjectItem) {
  const projectUrl = `${SITE_URL}/projects/${project.slug}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${projectUrl}#software`,
        name: project.title,
        headline: project.tagline,
        description: project.overview,
        applicationCategory: "WebApplication",
        operatingSystem: "Web",
        url: project.links.live && project.links.live !== "#" ? project.links.live : projectUrl,
        image: project.image ? `${SITE_URL}${project.image}` : `${projectUrl}/opengraph-image`,
        author: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: samerData.name,
          url: SITE_URL,
        },
        keywords: project.stack.join(", "),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: `${SITE_URL}/#work`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: projectUrl,
          },
        ],
      },
    ],
  };
}
