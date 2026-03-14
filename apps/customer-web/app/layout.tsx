import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { OfferScrollingBanner } from "@/components/OfferScrollingBanner";
export const metadata: Metadata = {
  title: "MJ Jewellers — Premium Gold & Diamond Jewellery",
  description:
    "Discover exquisite handcrafted gold jewellery at MJ Jewellers. Rings, necklaces, bangles, earrings and chains — crafted with love and certified purity.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Navbar />
          <main
            className="pb-12"
            style={{
              paddingBottom: "calc(3rem + env(safe-area-inset-bottom))",
            }}
          >
            {children}
          </main>
          <Footer />
          <OfferScrollingBanner />
        </Providers>
      </body>
    </html>
  );
}
