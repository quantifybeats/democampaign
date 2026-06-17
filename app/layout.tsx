import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Toss 'N Turn | Premium Late-Night Restaurant in Secunderabad (5 PM - 3 AM)",
  description: "Satisfy your midnight cravings! Toss 'N Turn serves freshly prepared tandoori starters, aromatic Hyderabadi biryani, rolls, and desserts. Delivered hot and fresh in Secunderabad from 5:00 PM to 3:00 AM. Order on WhatsApp or Call now!",
  keywords: "late night food secunderabad, midnight food delivery, hyderabadi biryani secunderabad, tandoori paneer tikka, toss n turn secunderabad, kapra road food, as rao nagar restaurant, open after midnight",
  authors: [{ name: "Toss 'N Turn" }],
  openGraph: {
    title: "Toss 'N Turn | Late-Night Restaurant Secunderabad",
    description: "Satisfy your midnight cravings! Hot and fresh biryani, starters, and desserts delivered from 5 PM to 3 AM in Secunderabad.",
    type: "website",
    locale: "en_IN",
    url: "https://toss-n-turn.vercel.app",
    siteName: "Toss 'N Turn",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#090B11]">
        {children}
      </body>
    </html>
  );
}
