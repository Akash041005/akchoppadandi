import type { Metadata, Viewport } from "next";
import { Geologica, Grenze_Gotisch, Martian_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/chrome/SiteHeader";
import { SiteFooter } from "@/components/chrome/SiteFooter";
import { CustomCursor } from "@/components/chrome/CustomCursor";
import { ProjectsProvider } from "@/components/projects/ProjectsProvider";

const geologica = Geologica({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-geologica",
  display: "swap",
});

const martianMono = Martian_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-martian-mono",
  display: "swap",
});

const grenzeGotisch = Grenze_Gotisch({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-grenze-gotisch",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const siteTitle = "Akash Choppadandi | Full-Stack & AI Developer";
const siteDescription =
  "Portfolio of Akash Choppadandi, Full-Stack & AI Developer. Full-stack web apps, AI products, desktop apps, computer vision and hardware projects. Beyond code. Beyond screens. Beyond limits.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Akash Choppadandi",
  },
  description: siteDescription,
  applicationName: "Akash Choppadandi Portfolio",
  authors: [{ name: "Akash Choppadandi" }],
  creator: "Akash Choppadandi",
  keywords: [
    "Akash Choppadandi",
    "Full-Stack Developer",
    "AI Developer",
    "Next.js",
    "React",
    "Python",
    "NeuronixLearn",
    "ESC Code",
    "FarmPhilo AI",
    "BlindWatch",
    "portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Akash Choppadandi",
    title: siteTitle,
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geologica.variable} ${martianMono.variable} ${grenzeGotisch.variable}`}
    >
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <ProjectsProvider>
          <CustomCursor />
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </ProjectsProvider>
      </body>
    </html>
  );
}
