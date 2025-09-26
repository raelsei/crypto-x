import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import "./global.css";
import { Header } from "@/components/header";
import Providers from "@/providers";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  preload: true,
  display: "swap"
});

export const metadata: Metadata = {
  title: "cryptoX",
  description: "cryptoX",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistMono.variable} antialiased`}>
        <Providers>
          <main className="container">
            <Header />
            <div className="min-h-screen mt-18">{children}</div>
          </main>
        </Providers>
      </body>
    </html>
  );
}
