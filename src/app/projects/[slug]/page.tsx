import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectBySlug, samerData } from "@/data/samer";
import { buildProjectJsonLd, SITE_URL } from "@/lib/seo";
import { ProjectDetailView } from "@/components/ProjectDetailView";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return samerData.projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const canonicalPath = `/projects/${project.slug}`;

  return {
    title: `${project.title} — ${project.category}`,
    description: project.summary,
    keywords: [project.title, project.category, samerData.name, ...project.stack],
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "article",
      url: `${SITE_URL}${canonicalPath}`,
      title: `${project.title} | ${samerData.name}`,
      description: project.summary,
      siteName: `${samerData.name} Portfolio`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | ${samerData.name}`,
      description: project.summary,
    },
  };
}

function ProjectPageSkeleton() {
  return (
    <div className="bg-bg pb-24 pt-10 sm:pt-14">
      <div className="mx-auto max-w-5xl animate-pulse px-5 sm:px-8">
        <div className="h-4 w-36 rounded-full bg-bg-tint" />
        <div className="mt-8 space-y-3">
          <div className="h-3.5 w-44 rounded-full bg-bg-tint" />
          <div className="h-12 w-72 rounded-xl bg-bg-tint" />
          <div className="h-5 w-full max-w-xl rounded-lg bg-bg-soft" />
        </div>
        <div className="mt-10 aspect-[16/10] w-full rounded-3xl border border-border bg-bg-soft" />
      </div>
    </div>
  );
}

async function ProjectPageContent({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const idx = samerData.projects.findIndex((p) => p.slug === project.slug);
  const nextProject = samerData.projects[(idx + 1) % samerData.projects.length];
  const jsonLd = buildProjectJsonLd(project);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProjectDetailView project={project} nextProject={nextProject} />
    </>
  );
}

export default function ProjectDetailPage({ params }: ProjectPageProps) {
  return (
    <Suspense fallback={<ProjectPageSkeleton />}>
      <ProjectPageContent params={params} />
    </Suspense>
  );
}
