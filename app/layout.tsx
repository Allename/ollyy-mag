import type { Metadata, Viewport } from "next";
import { siteName, siteUrl } from "@/lib/site";
import { Geist_Mono, Lexend, Ubuntu } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { MotionProvider } from "@/components/site/motion-provider";

// Lexend for everything: it carries ₦ and the dotted letters used in Yorùbá and Igbo.
const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin", "latin-ext"],
});

// Ubuntu Bold is for the wordmark only.
const ubuntu = Ubuntu({
  variable: "--font-ubuntu",
  weight: "700",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: "%s | Ollyymag",
  },
  description:
    "Learn a skill employers ask for, earn a certificate, sharpen your CV and find work. Ollyymag trains people for work and helps them find it.",
  applicationName: "Ollyymag",
  keywords: [
    "online courses Nigeria",
    "professional certificate",
    "CV writing Lagos",
    "career coaching",
    "graduate jobs Nigeria",
    "University Package",
  ],
  authors: [{ name: siteName }],
  creator: siteName,
  publisher: siteName,
  formatDetection: { telephone: false, address: false, email: false },
  category: "education",
};

export const viewport: Viewport = {
  themeColor: "#0460e9",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${lexend.variable} ${ubuntu.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col overflow-x-hidden" suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-paper focus:p-3"
        >
          Skip to content
        </a>
        <MotionProvider>
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
