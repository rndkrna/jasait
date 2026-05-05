import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "TechCraft Studio - Jasa IT Profesional",
    template: "%s | TechCraft Studio",
  },
  description:
    "Solusi digital terbaik untuk bisnis Anda. Pembuatan website, aplikasi mobile, desain UI/UX, dan konsultasi IT oleh tim profesional.",
  keywords: [
    "jasa IT",
    "pembuatan website",
    "aplikasi mobile",
    "desain UI/UX",
    "konsultasi IT",
    "developer Indonesia",
  ],
  openGraph: {
    title: "TechCraft Studio - Jasa IT Profesional",
    description: "Solusi digital terbaik untuk bisnis Anda",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
