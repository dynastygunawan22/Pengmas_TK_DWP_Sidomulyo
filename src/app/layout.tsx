import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "TK Dharma Wanita Persatuan Sidomulyo — Buduran, Sidoarjo",
    template: "%s | TK Dharma Wanita Persatuan Sidomulyo",
  },
  description:
    "Sistem Informasi Sekolah, Pendaftaran Peserta Didik Baru Online (PPDB), dan Portal Penilaian Perkembangan Anak TK Dharma Wanita Persatuan Sidomulyo, Kecamatan Buduran, Kabupaten Sidoarjo.",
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
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-canvas text-ink-body text-[15px] sm:text-base leading-[1.65] selection:bg-accent/25 selection:text-brand">
        {children}
      </body>
    </html>
  );
}
