import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata = {
  title: "ChanxOS — Linux Reimagined",
  description:
    "A world-class interactive landing page for ChanxOS, a minimalist Linux-based operating system concept for developers, makers, and self-hosters.",
  metadataBase: new URL("https://chanxos.dev"),
  openGraph: {
    title: "ChanxOS — Linux Reimagined",
    description:
      "Minimalist Linux-based OS concept with a clean dashboard, smooth web interactions, and developer-first workflows.",
    type: "website",
    images: ["/og.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "ChanxOS — Linux Reimagined",
    description: "A clean, interactive, Awwwards-inspired website for ChanxOS.",
    images: ["/og.svg"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${outfit.variable} font-outfit antialiased`}>{children}</body>
    </html>
  );
}
