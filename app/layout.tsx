import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import SiteFooter from "./components/site-footer";
import SiteHeader from "./components/site-header";
import "./globals.css";
import Whatsapp from "./components/whatsApp";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Sarai Pearls Travels & Tours | Travel with confidence",
  description: "Plan flights, visa assistance, hotels and holidays with Sarai Pearls Travels & Tours in Lagos, Nigeria.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} h-full scroll-smooth antialiased`}>
      <body className="flex min-h-full flex-col bg-[#fffefa] font-sans text-ink">
        <SiteHeader />
        {children}
        <Whatsapp />
        <SiteFooter />
      </body>
    </html>
  );
}