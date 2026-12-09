import Link from "next/link";
import { company } from "./company-info";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-columns">
          <div>
            <div className="site-footer-brand">
              <img src="/assets/c2ca6c203f732197.png" alt="" width="51" height="51" />
              <strong>JGUARD</strong>
            </div>
            <p>แอปจัดการงานประจำวันสำหรับทีมรักษาความปลอดภัย สายตรวจ และแม่บ้าน</p>
          </div>
          <div>
            <strong>ผลิตภัณฑ์</strong>
            <Link href="/#features">ฟีเจอร์</Link>
            <Link href="/#faq">คำถามที่พบบ่อย</Link>
          </div>
          <div>
            <strong>บริษัท</strong>
            <Link href="/about">เกี่ยวกับเรา</Link>
            <Link href="/contact">ติดต่อเรา</Link>
          </div>
          <div>
            <strong>ติดต่อ</strong>
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <a href={company.phoneHref}>{company.phone}</a>
            <p>{company.address}</p>
          </div>
        </div>
        <div className="site-footer-legal">
          <span>© {company.copyrightYear} {company.name}</span>
          <a href={company.privacyUrl}>นโยบายความเป็นส่วนตัว</a>
        </div>
      </div>
    </footer>
  );
}
