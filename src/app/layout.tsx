import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SwagatOS — Hotel Operations",
  description: "Manage bookings, payments, inventory, and WhatsApp enquiries from one platform.",
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/brand/swagatos-icon-light.svg", type: "image/svg+xml" },
    ],
    shortcut: "/brand/swagatos-icon-light.svg",
    apple: "/brand/swagatos-icon-light.svg",
  },
  appleWebApp: {
    capable: true,
    title: "SwagatOS",
    statusBarStyle: "default",
  },
  other: {
    "msapplication-TileColor": "#004643",
  },
};

export const viewport: Viewport = {
  themeColor: "#004643",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Source+Serif+4:wght@600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full bg-background text-foreground" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
