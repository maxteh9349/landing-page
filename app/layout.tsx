import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DEFA Resources Sdn Bhd | Prime Mover Logistic",
  description:
    "DEFA Resources Sdn Bhd – Your trusted prime mover logistics partner in Malaysia. Serving factories, trading companies, and SMEs across the nation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col font-[var(--font-geist-sans)] antialiased text-gray-800">
        {children}
      </body>
    </html>
  );
}
