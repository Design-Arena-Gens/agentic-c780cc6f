import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Boat Photo Transformer",
  description: "Transform boat photos from trailers into beautiful water scenes",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-gradient-to-br from-blue-50 to-cyan-50 min-h-screen">
        {children}
      </body>
    </html>
  );
}
