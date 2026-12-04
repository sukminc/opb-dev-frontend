import type { Metadata } from "next";
import "./globals.css";

const TITLE = "Chris Yoon — Small Business Solutions for Local Shops · Toronto";
const DESCRIPTION =
  "Booking, payment, and membership systems for local shops in Toronto — designed and built by Chris Yoon, a Senior SDET with 10+ years in QA and data quality.";

export const metadata: Metadata = {
  metadataBase: new URL("https://onepercentbetter.dev"),
  title: TITLE,
  description: DESCRIPTION,
  icons: {
    icon: [
      { url: "/icon", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/icon",
    apple: "/apple-icon",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://onepercentbetter.dev",
    siteName: "Chris Yoon",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Chris Yoon — Small Business Solutions for Local Shops · Toronto",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
