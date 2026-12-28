import type { Metadata } from "next";
import { Suspense } from "react";
import { DM_Sans, Fraunces } from "next/font/google";
import { SanityLive } from "@/sanity/lib/live";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "AfyaGold Distributors Kenya",
    template: "%s | AfyaGold Distributors Kenya",
  },
  description: "Livestock nutrition for Kenyan farms, families and wholesale partners.",
  openGraph: {
    title: "AfyaGold Distributors Kenya",
    description: "Explore AfyaGold's livestock nutrition products and connect with the team.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Suspense>
          <SanityLive />
        </Suspense>
      </body>
    </html>
  );
}
