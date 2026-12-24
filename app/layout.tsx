import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "./components/Footer";
import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BioZest Healthcare Pvt. Ltd.",
  description: "BioZest Healthcare supplies and exports pharmaceutical tablets, capsules and injections from New Delhi, India.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      {/* Browser extensions may add cz-shortcut-listen before hydration. */}
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        <Preloader />
        <CustomCursor />
        {children}
        <Footer />
      </body>
    </html>
  );
}
