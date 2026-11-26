import type { Metadata, Viewport } from "next";
import "@fontsource/instrument-serif/400.css";
import "@fontsource-variable/geist/wght.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Josh Lo",
  description:
    "Josh Lo, computer science student at UNC Chapel Hill. Projects, experience, and a diabolo you can play.",
  metadataBase: new URL("https://joshualo.me"),
  openGraph: {
    title: "Josh Lo",
    description: "CS at UNC Chapel Hill. Full-stack apps, systems in C, working toward AI engineering.",
    url: "https://joshualo.me",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
