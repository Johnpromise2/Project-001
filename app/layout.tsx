import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://qwestai.com"),
  title: "Qwestai — Create AI videos in any language",
  description:
    "Qwestai turns a topic into finished interviews, podcasts, storytelling, and news-report videos — in dozens of languages. AI script, voice, and video in one studio.",
  keywords: [
    "AI video",
    "video creation",
    "multilingual video",
    "AI dubbing",
    "podcast video",
    "content creators",
  ],
  openGraph: {
    title: "Qwestai — Create AI videos in any language",
    description:
      "Turn a topic into finished interviews, podcasts, storytelling, and news videos in dozens of languages.",
    type: "website",
    siteName: "Qwestai",
  },
  twitter: {
    card: "summary_large_image",
    title: "Qwestai — Create AI videos in any language",
    description:
      "Turn a topic into finished interviews, podcasts, storytelling, and news videos in dozens of languages.",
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
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
