import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Khadir Mohideen College | Adirampattinam",
  description:
    "Welcome to Khadir Mohideen College in Adirampattinam, Tamil Nadu.",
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
