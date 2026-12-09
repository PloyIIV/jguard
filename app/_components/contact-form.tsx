'use client';

import type { FormEvent } from 'react';
import { company } from './company-info';

export function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(String(data.get('subject')));
    const body = encodeURIComponent([
      `ชื่อ: ${data.get('firstName')} ${data.get('lastName')}`,
      `อีเมล: ${data.get('email')}`,
      ...(data.get('phone') ? [`โทรศัพท์: ${data.get('phone')}`] : []),
      '',
      String(data.get('message')),
    ].join('\r\n'));
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form-row">
        <label><span>ชื่อ <em aria-hidden="true">*</em></span><input name="firstName" autoComplete="given-name" required /></label>
        <label><span>นามสกุล <em aria-hidden="true">*</em></span><input name="lastName" autoComplete="family-name" required /></label>
      </div>
      <label><span>อีเมล <em aria-hidden="true">*</em></span><input type="email" name="email" autoComplete="email" required /></label>
      <label><span>เบอร์โทรศัพท์ (ไม่บังคับ)</span><input type="tel" name="phone" autoComplete="tel" /></label>
      <label><span>หัวข้อ <em aria-hidden="true">*</em></span><input name="subject" required /></label>
      <label><span>ข้อความ <em aria-hidden="true">*</em></span><textarea name="message" rows={6} required /></label>
      <button type="submit" className="btn-p">เปิดฉบับร่างอีเมล <span aria-hidden="true">↗</span></button>
      <p className="contact-form-notice">ตรวจสอบข้อความและกดส่งจากแอปอีเมลของคุณ</p>
    </form>
  );
}
