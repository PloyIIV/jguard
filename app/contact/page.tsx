import { RevealHeading } from "../_components/reveal-heading";
import type { Metadata } from 'next';
import { SiteHeader } from '../_components/site-header';
import { ContactForm } from '../_components/contact-form';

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
            <p className="contact-note">ช่องทางติดต่อและการส่งข้อความจะเปิดใช้งานเมื่อระบุข้อมูลติดต่อของบริษัท</p>
          </div>
          <ContactForm />
        </section>
      </main>
    </>
  );
}
