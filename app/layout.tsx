import type { Metadata } from "next";
import { doHyeon, gothic, montserrat, sourceSans } from "./fonts";
import "./globals.css";
import { Navbar } from "../components/web/Navbar";
import { site } from "../utils/site";

export const metadata: Metadata = {
  title: `${site.name} | ${site.role}`,
  description: site.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sourceSans.variable} ${gothic.variable} ${montserrat.variable} ${doHyeon.variable}`}>
      <body className="min-h-full flex flex-col overflow-x-hidden antialiased bg-background">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
