import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AfyaGold Studio",
  description: "Manage AfyaGold products and site content.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
