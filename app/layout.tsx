import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LegalDocs.in — Free Indian Legal Document Generator",
  description: "Generate legally compliant Indian documents instantly — rent agreements, NDAs, affidavits, freelance contracts and more. Free, no signup required.",
  keywords: "legal document generator India, rent agreement format India, NDA India, affidavit format India, free legal documents India",
  openGraph: {
    title: "LegalDocs.in — Free Indian Legal Document Generator",
    description: "Generate legal documents instantly — rent agreements, NDAs, affidavits & more. Free, no signup.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
