import type { Metadata, Viewport } from "next";
import { readFileSync } from "fs";
import path from "path";
import "./globals.css";

// Multi-device sync (same sign-in as Hrishikesh's other apps). It runs inline,
// before React, so every change to STILL's saved data is time-stamped and merged.
const cloudSync =
  'window.CLOUD_SYNC={app:"still",prefixes:["still-"],vendor:"/vendor/",uiDelay:1500,mount:{before:".topbar-actions .theme-toggle",cls:"icon-button"}};' +
  readFileSync(path.join(process.cwd(), "public", "cloud-sync.js"), "utf8").replace(/<\/script/gi, "<\\/script");

export const metadata: Metadata = {
  title: "STILL — A little space for yourself",
  description:
    "A personal sanctuary for meditation, breathing, reflection and rest.",
  applicationName: "STILL",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "STILL",
  },
  formatDetection: {
    telephone: false,
  },
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#111311",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: cloudSync }} />
      </head>
      <body>{children}</body>
    </html>
  );
}