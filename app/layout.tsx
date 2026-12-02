import type { Metadata } from "next";
import { site } from "@/lib/data";
import "./globals.css";

export const metadata: Metadata = {
  title: "Davidtheimperial's Portfolio",
  description: site.intro,
  openGraph: {
    title: "Davidtheimperial's Portfolio",
    description: site.intro,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <noscript>
          <style>{`.reveal { opacity: 1 !important; transform: none !important; }`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
