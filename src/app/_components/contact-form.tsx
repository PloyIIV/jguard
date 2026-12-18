'use client';

import { useTranslations } from "next-intl";
import type { FormEvent } from 'react';
import { company } from './company-info';

export function ContactForm() {
  const t = useTranslations("Contact");
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(String(data.get('subject')));
    const body = encodeURIComponent([
      `${t("name")}: ${data.get('firstName')} ${data.get('lastName')}`,
      `${t("email")}: ${data.get('email')}`,
      ...(data.get('phone') ? [`${t("phone")}: ${data.get('phone')}`] : []),
      '',
      String(data.get('message')),
    ].join('\r\n'));
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form-row">
        <label><span>{t("firstName")} <em aria-hidden="true">*</em></span><input name="firstName" autoComplete="given-name" required /></label>
        <label><span>{t("lastName")} <em aria-hidden="true">*</em></span><input name="lastName" autoComplete="family-name" required /></label>
      </div>
      <label><span>{t("email")} <em aria-hidden="true">*</em></span><input type="email" name="email" autoComplete="email" required /></label>
      <label><span>{t("optionalPhone")}</span><input type="tel" name="phone" autoComplete="tel" /></label>
      <label><span>{t("subject")} <em aria-hidden="true">*</em></span><input name="subject" required /></label>
      <label><span>{t("message")} <em aria-hidden="true">*</em></span><textarea name="message" rows={6} required /></label>
      <button type="submit" className="btn-p">{t("submit")} <span aria-hidden="true">↗</span></button>
      <p className="contact-form-notice">{t("notice")}</p>
    </form>
  );
}
