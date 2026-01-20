import type { Metadata } from "next";
import { Karla } from "next/font/google";

import "./globals.css";

const karla = Karla({
  variable: "--font-karla",
  subsets: ["latin"],
});




export const metadata: Metadata = {
  title: "Login | UIFry",
  description: "Login to your dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${karla.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
