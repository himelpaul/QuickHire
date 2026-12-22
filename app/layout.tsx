import type { Metadata, Viewport } from "next";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://quickhire-jobs.vercel.app"),
  title: { default: "QuickHire, a job board for Bangladesh", template: "%s | QuickHire" },
  description:
    "Search jobs across Bangladesh by kind of work and place, with the pay and closing date up front.",
  openGraph: { siteName: "QuickHire", type: "website", locale: "en_GB" },
};

export const viewport: Viewport = { themeColor: "#4640de" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-dvh flex-col">
        <Navbar />
        <main id="content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
