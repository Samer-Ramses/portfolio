import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { samerData } from "@/data/samer";
import { SITE_URL } from "@/lib/seo";
import { ToastProvider } from "@/components/ToastProvider";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const viewport: Viewport = {
  themeColor: "#fbfcfe",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${samerData.name} — ${samerData.role}`,
    template: `%s | ${samerData.name}`,
  },
  description:
    "Portfolio of Samer Ramses, a Full-Stack Software Engineer in Egypt building production web applications with Next.js, React, TypeScript, Node.js, Express, MySQL, MongoDB, Supabase, and Firebase.",
  keywords: [
    "Samer Ramses",
    "Full-Stack Software Engineer",
    "Next.js Developer",
    "React Developer",
    "Node.js Developer",
    "TypeScript Developer",
    "Egypt Software Engineer",
    "Web Application Developer",
    "Supabase",
    "Firebase",
    "MySQL",
    "MongoDB",
    "Tailwind CSS",
  ],
  authors: [{ name: samerData.name, url: SITE_URL }],
  creator: samerData.name,
  publisher: samerData.name,
  category: "technology",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: `${samerData.name} Portfolio`,
    title: `${samerData.name} — ${samerData.role}`,
    description: samerData.heroIntro,
  },
  twitter: {
    card: "summary_large_image",
    title: `${samerData.name} — ${samerData.role}`,
    description: samerData.heroIntro,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-bg text-fg">
        <ToastProvider>
          <Navbar />
          <div className="flex-1">{children}</div>
        </ToastProvider>
      </body>
    </html>
  );
}
