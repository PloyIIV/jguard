import { RevealHeading } from "./reveal-heading";
import Link from "next/link";
import { company } from "./company-info";

const questions = [
  { question: "JGUARD ดูแลข้อมูลส่วนบุคคลอย่างไร?", answer: <>อ่านรายละเอียดการใช้และการเก็บรักษาข้อมูลได้ใน <a href={company.privacyUrl}>นโยบายคุ้มครองข้อมูลส่วนบุคคลของ JGUARD</a></> },
  { question: "ใช้งานบนอุปกรณ์อะไรได้บ้าง?", answer: <>JGUARD ดาวน์โหลดได้บน iPhone และ Android จาก <a href="#download">App Store และ Google Play</a></> },
  { question: "มีค่าใช้จ่ายอะไรบ้าง?", answer: <>สอบถามรายละเอียดค่าบริการสำหรับองค์กรได้ที่หน้า <Link href="/contact">ติดต่อเรา</Link></> },
  { question: "ติดต่อทีมงานได้ทางไหน?", answer: <>โทร <a href={company.phoneHref}>{company.phone}</a> หรืออีเมล <a href={`mailto:${company.email}`}>{company.email}</a></> },
];

export function LandingFaq() {
  return (
    <section id="faq" className="faq-section">
      <div className="faq-intro">
        <RevealHeading>คำถามที่พบบ่อย</RevealHeading>
        <p>รวบรวมคำตอบสำหรับคำถามที่พบบ่อยเกี่ยวกับ JGUARD</p>
        <div className="faq-contact">
          <div className="faq-contact-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 8.4 8.4 0 0 1-3.6-.8L4 20l.8-4.8a8.5 8.5 0 1 1 16.2-3.7Z"/><path d="M8.5 11.5h.01M12.5 11.5h.01M16.5 11.5h.01" strokeWidth="2.5"/></svg>
          </div>
          <h3>ยังมีคำถามเพิ่มเติม?</h3>
          <p>ทีมงานพร้อมช่วยตอบคำถามและให้ข้อมูลเพิ่มเติมเกี่ยวกับ JGUARD</p>
          <div className="faq-contact-action">
            <Link className="btn-p" href="/contact">ติดต่อเรา <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </div>
      <div className="faq-list">
        {questions.map(({ question, answer }) => (
          <details className="faq-item" name="jguard-faq" key={question}>
            <summary>
              <span>{question}</span>
              <svg className="faq-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg>
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
