import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Luxury UI Rebuild",
  description: "Production-grade luxury UI system reverse-engineered from SOCAR Petroleum",
  themeColor: "#26282B",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
