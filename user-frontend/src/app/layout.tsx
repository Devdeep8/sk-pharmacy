import type { Metadata, Viewport } from "next";
import "@fontsource/anton/latin.css";
import "@fontsource-variable/dm-sans";
import { shop } from "@/lib/shop";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${shop.name} — ${shop.kind}`,
    template: `${shop.name} — %s`,
  },
  description: `Order medicines on WhatsApp for delivery or collection. Timings, address and phone number for ${shop.name}.`,
  openGraph: {
    title: `${shop.name} — ${shop.kind}`,
    description: `Order medicines on WhatsApp for delivery or collection. Timings, address and phone number for ${shop.name}.`,
    type: "website",
    siteName: shop.name,
  },
};

export const viewport: Viewport = {
  themeColor: shop.palette.accent,
};

/* Colour tokens from the shop block, as custom properties. */
const paletteStyle = `
  :root {
    --accent: ${shop.palette.accent};
    --surface: ${shop.palette.surface};
    --ink: ${shop.palette.ink};
    --hairline: ${shop.palette.hairline};
    --warm: ${shop.palette.warm};
  }
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <style>{paletteStyle}</style>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
