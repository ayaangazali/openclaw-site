import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://openclaw.dev"),
  title: {
    default: "OpenClaw — Soul-forged AI agents",
    template: "%s · OpenClaw",
  },
  description:
    "OpenClaw is an open AI agent platform with a soul. Forge personality-driven agents, deploy on AWS, control them through a browser desktop.",
  keywords: [
    "OpenClaw",
    "AI agents",
    "agent platform",
    "lobster soul",
    "Eragon",
    "Claude",
    "autonomous agents",
  ],
  openGraph: {
    title: "OpenClaw — Soul-forged AI agents",
    description:
      "Forge AI agents with identity, edges, and a soul. Open platform, AWS-native, browser-controlled.",
    url: "/",
    siteName: "OpenClaw",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "OpenClaw — Soul-forged AI agents",
    description:
      "Forge AI agents with identity, edges, and a soul. Open platform, AWS-native, browser-controlled.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
