import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fahim Ahmad (@devilarch) — Backend & AppSec Engineer",
  description:
    "Portfolio of Fahim Ahmad: Backend Developer, SAP Commerce Cloud Engineer, and Application Security Researcher (200+ NCIIPC vulnerabilities, Top 4% TryHackMe).",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "devilarch",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-black text-zinc-100 antialiased selection:bg-[#00ff88]/20 selection:text-[#00ff88]">
        {children}
      </body>
    </html>
  );
}
