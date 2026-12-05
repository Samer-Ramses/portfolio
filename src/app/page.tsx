import { HeroShowcase } from "@/components/HeroShowcase";
import { WorkShowcase } from "@/components/WorkShowcase";
import { AboutCraftSection } from "@/components/AboutCraftSection";
import { ContactBanner } from "@/components/ContactBanner";
import { buildHomeJsonLd } from "@/lib/seo";

export default function HomePage() {
  const jsonLd = buildHomeJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main>
        <HeroShowcase />
        <WorkShowcase />
        <AboutCraftSection />
        <ContactBanner />
      </main>
    </>
  );
}
