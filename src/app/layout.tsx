import type { Metadata } from "next";
import { Kode_Mono } from "next/font/google";
import "./globals.css";
import { GradientContainer } from "@/components/ui/gContainer";

const kodeMono = Kode_Mono({
  variable: "--font-kode-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "lyzor",
  description: "Lyzor LLC builds and operates Discord bots and apps. Home of lowest.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <meta name="darkreader-lock" />
      </head>
      <body
        className={`${kodeMono.variable} antialiased min-h-screen text-foreground`}
      >
        <GradientContainer />
        {children}
      </body>
    </html>
  );
}