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
  themeColor: "#07090C",
};

export const metadata: Metadata = {
  title: "Pantheon — One canonical work, every edition",
  description:
    "Pantheon is a canonical literary catalog uniting translations, editions, ratings, and reader notes on one work page.",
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
      <body className="min-h-screen overflow-x-clip bg-[#07090C] font-sans text-[#F0F4F8] antialiased">
        {children}
      </body>
    </html>
  );
}
