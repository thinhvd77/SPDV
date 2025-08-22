import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Agribank Bắc Thành Phố Hồ Chí Minh",
  description: "Nội dung trình bày từ thư mục content",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <header style={{ 
          // padding: '0.2rem 1rem', 
          borderBottom: '1px solid var(--border)', 
          position: 'sticky', 
          top: 0, 
          background: 'rgb(174, 28, 63)', 
          zIndex: 10,
          boxShadow: 'var(--shadow)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <span style={{ fontSize: '2rem', fontWeight: 600, color: 'var(--text-primary)', marginLeft: 'auto', marginRight: 'auto', textAlign: 'center' }}>
            <img src="/logo.png" alt="Agribank Bắc Thành Phố Hồ Chí Minh" style={{ width: '1.5rem', height: '1.5rem' }} />
            <span style={{ marginLeft: '1rem', fontFamily: 'Times New Roman' }}>
              AGRIBANK CHI NHÁNH BẮC THÀNH PHỐ HỒ CHÍ MINH
            </span>
          </span>
        </header>
        <div style={{ display: 'flex', minHeight: 'calc(100vh - 80px)' }} className="layout-container">
          {children}
        </div>
      </body>
    </html>
  );
}
