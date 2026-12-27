import type { Metadata, Viewport } from "next";
import "@fontsource-variable/anybody/standard.css";
import "@fontsource-variable/hanken-grotesk/wght.css";
import "./globals.css";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `${site.firstName} ${site.lastName}`,
  description: site.description,
  openGraph: { title: `${site.firstName} ${site.lastName}`, description: site.description, type: "website" },
};

export const viewport: Viewport = { themeColor: "#131316", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {/* Reveals start hidden, so show everything when scripts are off. */}
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
