import { RevealHeading } from "../_components/reveal-heading";
import type { Metadata } from 'next';
import { SiteHeader } from '../_components/site-header';
import { ContactForm } from '../_components/contact-form';
import { company } from '../_components/company-info';

export const metadata: Metadata = { title: 'ติดต่อเรา | JGUARD' };

export default function ContactPage() {
  return (
    <>
      <SiteHeader page="contact" />
      <main>
        <section className="contact-hero">
          <div className="contact-hero-inner">
            <h1>ติดต่อเรา</h1>
            <p>พูดคุยกับทีม JGUARD เกี่ยวกับโซลูชันที่เหมาะกับองค์กรของคุณ</p>
          </div>
        </section>
        <section className="contact-section" aria-labelledby="contact-heading">
          <div className="contact-intro">
            <RevealHeading id="contact-heading">ให้เราช่วยคุณ<br />เริ่มต้นใช้งาน</RevealHeading>
            <p>มีคำถามเกี่ยวกับ JGUARD หรือ JCenter? ส่งรายละเอียดมาให้ทีมงานเพื่อสอบถามข้อมูลเพิ่มเติม</p>
            <dl className="contact-details">
              <div><dt>โทรศัพท์</dt><dd><a href={company.phoneHref}>{company.phone}</a></dd></div>
              <div><dt>อีเมล</dt><dd><a href={`mailto:${company.email}`}>{company.email}</a></dd></div>
              <div><dt>ที่อยู่สำนักงาน</dt><dd>{company.address}</dd></div>
            </dl>
          </div>
          <ContactForm />
        </section>
      </main>
    </>
  );
}
