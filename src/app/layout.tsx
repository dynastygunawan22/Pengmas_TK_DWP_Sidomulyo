import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "TK Dharma Wanita Persatuan Sidomulyo — Buduran, Sidoarjo",
    template: "%s | TK Dharma Wanita Persatuan Sidomulyo",
  },
  description:
    "Sistem Informasi Sekolah, Pendaftaran Murid Baru Online (PMB), dan Portal Penilaian Perkembangan Anak TK Dharma Wanita Persatuan Sidomulyo, Kecamatan Buduran, Kabupaten Sidoarjo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-canvas text-ink selection:bg-accent/20 selection:text-brand-deep">
        {children}
      </body>
    </html>
  );
}
