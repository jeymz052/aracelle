import type { Metadata } from "next";
import { Cormorant, PT_Sans, Source_Code_Pro } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const ptSans = PT_Sans({
  variable: "--font-pt-sans",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const sourceCodePro = Source_Code_Pro({
  variable: "--font-source-code-pro",
  subsets: ["latin"],
  weight: ["500"],
});

export const metadata: Metadata = {
  title: "Aracelle Aesthetic & Wellness Center — Quezon City",
  description:
    "Elevate your natural beauty at Aracelle Aesthetic & Wellness Center in Project 8, Quezon City. Personalized facials, Pico & Diode laser treatments, non-invasive body contouring, and SPMU artistry.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${ptSans.variable} ${sourceCodePro.variable} h-full scroll-smooth antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-light-surface text-light-on-surface font-body selection:bg-light-secondary-container selection:text-light-on-surface"
      >
        {children}
      </body>
    </html>
  );
}
