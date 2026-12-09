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
  metadataBase: new URL("https://www.saraipearlstravels.com"),
  title: {
    default: "Sarai Pearls Travels & Tours | Travel with confidence",
    template: "%s | Sarai Pearls Travels & Tours",
  },
  description:
    "Plan flights, visa assistance, hotels and holidays with Sarai Pearls Travels & Tours in Lagos, Nigeria.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/android-chrome-192x192.png", type: "image/png", sizes: "192x192" },
      { url: "/android-chrome-512x512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} h-full scroll-smooth antialiased`}>
      <body className="flex min-h-full flex-col bg-[#fffefa88]">
        <SiteHeader />
        {children}
        <Whatsapp />
        <SiteFooter />
      </body>
    </html>
  );
}