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
  themeColor: "#F3EFE6",
};

export const metadata: Metadata = {
  title: "Pantheon — One canonical work, every edition",
  description:
    "Pantheon is an architectural literary archive uniting translations, editions, ratings, and reader notes on one canonical work page.",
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
      <body className="min-h-screen bg-[#F3EFE6] font-sans text-[#121211] antialiased">
        {children}
      </body>
    </html>
  );
}
