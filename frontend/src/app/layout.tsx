import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Bricolage_Grotesque, DM_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage-grotesque",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "PurrMatch — Cat Dating App",
    template: "%s | PurrMatch",
  },
  description:
    "Find the purrfect match for your cat! PurrMatch connects cats for friendship, playdates, and romance. Create a profile for your feline and start swiping today.",
  keywords: [
    "cat dating",
    "cat matching",
    "cat app",
    "feline dating",
    "cat playdate",
    "cat friends",
    "PurrMatch",
  ],
  authors: [{ name: "PurrMatch Team" }],
  creator: "PurrMatch",
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://purrmatch.app",
    siteName: "PurrMatch",
    title: "PurrMatch — Cat Dating App",
    description:
      "Find the purrfect match for your cat! Connect cats for friendship, playdates, and romance.",
    images: [
      {
        url: "https://picsum.photos/seed/purrmatch-og/1200/630",
        width: 1200,
        height: 630,
        alt: "PurrMatch — Cat Dating App",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PurrMatch — Cat Dating App",
    description:
      "Find the purrfect match for your cat! Connect cats for friendship, playdates, and romance.",
    images: ["https://picsum.photos/seed/purrmatch-og/1200/630"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f9f0f5" },
    { media: "(prefers-color-scheme: dark)", color: "#140e1f" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${plusJakartaSans.variable} ${bricolageGrotesque.variable} ${dmSans.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body
        className={`${dmSans.className} min-h-screen bg-background text-foreground antialiased`}
      >
        <div className="relative flex min-h-screen flex-col">
          <main className="flex-1 animate-in fade-in duration-500">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}