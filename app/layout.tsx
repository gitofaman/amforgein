import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE } from "./content";
import { REVEAL_SCRIPT } from "./reveal";

// No web fonts: like amforge.in, text uses the device's own system font (see globals.css).

const shareTitle = "Amforge India: steel forgings made to your drawing";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE.name,
    locale: "en_IN",
    title: shareTitle,
    description: SITE.description,
  },
  twitter: { card: "summary_large_image", title: shareTitle, description: SITE.description },
};

export const viewport: Viewport = {
  themeColor: "#132127",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning: REVEAL_SCRIPT adds the .rv class to <html> before React loads
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: REVEAL_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
