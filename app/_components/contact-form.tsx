'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';

export function ContactForm() {
  const [notice, setNotice] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(true);
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form-row">
        <label><span>ชื่อ <em aria-hidden="true">*</em></span><input name="firstName" autoComplete="given-name" required /></label>
        <label><span>นามสกุล <em aria-hidden="true">*</em></span><input name="lastName" autoComplete="family-name" required /></label>
      </div>
      <label><span>อีเมล <em aria-hidden="true">*</em></span><input type="email" name="email" autoComplete="email" required /></label>
      <label><span>หัวข้อ <em aria-hidden="true">*</em></span><input name="subject" required /></label>
      <label><span>ข้อความ <em aria-hidden="true">*</em></span><textarea name="message" rows={6} required /></label>
      <button type="submit" className="btn-p">ส่งข้อความ <span aria-hidden="true">↗</span></button>
      {notice && <p role="status" className="contact-form-notice">ขณะนี้ยังไม่ได้ตั้งค่าการส่งข้อความ กรุณาติดต่อทีมงานผ่านช่องทางอื่นเมื่อมีข้อมูลติดต่อ</p>}
    </form>
  );
}
