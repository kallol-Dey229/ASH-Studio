import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  // Change this to your live URL if you're no longer on Vercel
  // (e.g. your Cloudflare workers.dev URL or custom domain)
  metadataBase: new URL("https://ash-studio-one.vercel.app"),
  title: "ASH Studio",
  description:
    "Portfolio of ASH Studio, a Professional Video Editor & Cinematography production",
  keywords: ["ASH Studio", "Video Editor", "Cinematographer", "Portfolio"],
  icons: {
    icon: "/images/ash-logo-2.jpeg",
    shortcut: "/images/ash-logo-2.jpeg",
    apple: "/images/ash-logo-2.jpeg",
  },
  openGraph: {
    title: "ASH Studio",
    description:
      "Portfolio of ASH Studio, a Professional Video Editor & Cinematography production",
    url: "/",
    siteName: "ASH Studio",
    type: "website",
    images: [
      {
        url: "/images/ash-logo-1.jpeg",
        width: 1200,
        height: 630,
        alt: "ASH Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ASH Studio",
    description:
      "Portfolio of ASH Studio, a Professional Video Editor & Cinematography production",
    images: ["/images/ash-logo-1.jpeg"],
  },
};

const themeScript = `
try {
  var t = localStorage.getItem("theme-v2");
  document.documentElement.setAttribute("data-theme", t === "light" ? "light" : "dark");
} catch (e) {
  document.documentElement.setAttribute("data-theme", "dark");
}
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}