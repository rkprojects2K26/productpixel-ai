import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ProductPixel AI — Product visuals that sell",
  description:
    "Create polished product advertising concepts for jewellery and apparel brands.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}