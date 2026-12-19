import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "../globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const interTight = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "Admin Console",
    template: "%s | Tech Navira Admin",
  },
  description: "Private Tech Navira enquiry management console.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#060805",
  colorScheme: "dark",
};

export default function AdminRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${interTight.variable}`}>
      <body className="admin-surface min-h-screen bg-[#060805] font-body text-[#f4f6ee] antialiased">
        {children}
      </body>
    </html>
  );
}
