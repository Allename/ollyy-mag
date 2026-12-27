import type { Metadata } from "next";
import { Geist_Mono, Lexend, Ubuntu } from "next/font/google";
import "./globals.css";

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
  title: "Ollyymag Career Institute",
  description: "Ollyymag trains people for work and helps them find it.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${lexend.variable} ${ubuntu.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
