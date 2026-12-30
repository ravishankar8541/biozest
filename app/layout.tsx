import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "./components/Footer";
import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";
import { getSettings } from "@/lib/data";
import HideOnAdmin from "./components/HideOnAdmin";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const st = await getSettings();
  return {
    title: st.siteTitle,
    description: st.siteDescription,
    ...(st.favicon ? { icons: { icon: st.favicon } } : {}),
  };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      {/* Browser extensions may add attributes to <html> or <body> before hydration (data-qb-installed, cz-shortcut-listen). */}
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        <HideOnAdmin><Preloader /></HideOnAdmin>
        <HideOnAdmin><CustomCursor /></HideOnAdmin>
        {children}
        <HideOnAdmin><Footer /></HideOnAdmin>
      </body>
    </html>
  );
}
