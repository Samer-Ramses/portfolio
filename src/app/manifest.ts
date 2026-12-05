import type { MetadataRoute } from "next";
import { samerData } from "@/data/samer";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${samerData.name} — ${samerData.role}`,
    short_name: samerData.name,
    description: samerData.heroIntro,
    start_url: "/",
    display: "standalone",
    background_color: "#fbfcfe",
    theme_color: "#255d96",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
