import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Qala Divarı — Authentic Azerbaijani Restaurant in Old City Baku | Open 24/7",
  description:
    "Qala Divarı — Azerbaijan milli və avropa mətbəxinin ləzzətli təamları. Kiçik Qala 124, İçərişəhər, Bakı. 7/24 xidmətinizdəyik.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" data-lang="ru" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Allura&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
