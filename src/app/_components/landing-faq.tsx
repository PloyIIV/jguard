import { PrivacyTrigger } from "./privacy-trigger";
import { useTranslations } from "next-intl";
import { RevealHeading } from "./reveal-heading";
import { Link } from "@/i18n/navigation";
import { company } from "./company-info";

export function LandingFaq() {
  const t = useTranslations("Faq");
  const questions = ["privacy", "devices", "cost", "support"] as const;
  return (
    <section id="faq" className="faq-section">
      <div className="faq-intro">
        <RevealHeading>{t("title")}</RevealHeading>
        <p>{t("description")}</p>
        <div className="faq-contact">
          <div className="faq-contact-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 8.4 8.4 0 0 1-3.6-.8L4 20l.8-4.8a8.5 8.5 0 1 1 16.2-3.7Z"/><path d="M8.5 11.5h.01M12.5 11.5h.01M16.5 11.5h.01" strokeWidth="2.5"/></svg>
          </div>
          <h3>{t("more")}</h3>
          <p>{t("help")}</p>
          <div className="faq-contact-action">
            <Link className="btn-p" href="/contact">{t("contactUs")} <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </div>
      <div className="faq-list">
        {questions.map((question) => (
          <details className="faq-item" name="jguard-faq" key={question}>
            <summary>
              <span>{t(`${question}.question`)}</span>
              <svg className="faq-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg>
            </summary>
            <p>
              {t.rich(`${question}.answer`, {
                policy: (text) => <PrivacyTrigger>{text}</PrivacyTrigger>,
                stores: (text) => <a href="#download" target="_blank" rel="noopener noreferrer">{text}</a>,
                contact: (text) => <Link href="/contact">{text}</Link>,
                phone: (text) => <a href={company.phoneHref}>{text}</a>,
                email: (text) => <a href={`mailto:${company.email}`}>{text}</a>,
                number: company.phone,
                address: company.email,
              })}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
