import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "./_components/footer";
import { HomeIntro, HomeIntroScript } from "./_components/home-intro";

export const metadata: Metadata = {
  title: "JGUARD | จัดการงานรักษาความปลอดภัย",
  description: "แพลตฟอร์มสำหรับพนักงาน รปภ. สายตรวจ และแม่บ้าน",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // The intro script sets an attribute on html before React hydrates.
  return (
    <html lang="th" suppressHydrationWarning>
      <head><HomeIntroScript /></head>
      <body>
        <HomeIntro />
        {children}
        <Footer />
      </body>
    </html>
  );
}
