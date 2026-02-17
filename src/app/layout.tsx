import type { Metadata } from "next";
import { Cormorant_Garamond, Fira_Code, Sora } from "next/font/google";
import "./globals.css";

const sora = Sora({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const firaCode = Fira_Code({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  weight: ["600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mayuri Senapati | Automation QA Portfolio",
  description:
    "Portfolio of Mayuri Senapati, Senior Automation QA Engineer specializing in Salesforce and FinTech quality engineering.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${sora.variable} ${firaCode.variable} ${cormorant.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
