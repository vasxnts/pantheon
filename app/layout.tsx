import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Lato } from "next/font/google";
import "./globals.css";

const lato = Lato({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "700", "900"],
  style: ["normal", "italic"],
  variable: "--font-lato",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
});

export const viewport: Viewport = {
  themeColor: "#0F1012",
};

export const metadata: Metadata = {
  title: "Pantheon — One canonical work. Every edition.",
  description:
    "Pantheon is an editorial canonical book catalog uniting localized editions, ratings, and literary notes on one timeless work page.",
  icons: {
    icon: "/assets/pantheon-logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lato.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-[#0F1012] font-sans text-[#F3F1EC] antialiased">
        {children}
      </body>
    </html>
  );
}
