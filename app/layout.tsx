import type { Metadata, Viewport } from "next";
import "@fontsource-variable/anybody/standard.css";
import "@fontsource-variable/hanken-grotesk/wght.css";
import "./globals.css";
import { site } from "@/content/site";

const name = `${site.firstName} ${site.lastName}`;

// Vercel sets this to the site's main address, so links follow your own domain once it is connected.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "aradhyasomani.vercel.app";

// The picture shown when the link is shared is app/opengraph-image.jpg (1200 x 630).
export const metadata: Metadata = {
  metadataBase: new URL(`https://${host}`),
  title: name,
  description: site.description,
  openGraph: { title: name, description: site.description, type: "website", url: "/", siteName: name },
  twitter: { card: "summary_large_image" },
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
