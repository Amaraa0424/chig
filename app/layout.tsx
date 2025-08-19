import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Мэдээлэл, холбоо технологийн сургууль - ШУТИС",
  description: "ШУТИС-ийн Мэдээлэл, холбоо технологийн сургуулийн багш нарын мэдээлэл, холбоо барих мэдээл",
  keywords: "ШУТИС, МХТС, багш, хичээл, мэдээлэл, технологи",
  authors: [{ name: "ШУТИС МХТС" }],
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
