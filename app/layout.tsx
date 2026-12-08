import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "./_components/footer";

export const metadata: Metadata = {
  title: "JGUARD | จัดการงานรักษาความปลอดภัย",
  description: "แพลตฟอร์มสำหรับพนักงาน รปภ. สายตรวจ และแม่บ้าน",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="th"><body>{children}<Footer /></body></html>;
}
