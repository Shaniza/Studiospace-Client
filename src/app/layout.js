import { Fraunces, DM_Sans } from "next/font/google";
import Providers from "@/components/Providers";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

export const metadata = {
  title: "StudioSpace | Book Creative Studios",
  description:
    "Discover and book photography studios, sound stages, podcast rooms and music suites from creators near you.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${dmSans.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased">
        <Providers>

            <Navbar />
            <main className="min-h-[70vh]">{children}</main>
            <Footer />
        </Providers>
      </body>
      
    </html>
  );
}