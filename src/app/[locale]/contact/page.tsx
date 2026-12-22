import { LineLink } from "@/app/_components/line-link";
import { getTranslations } from 'next-intl/server';
import { useTranslations } from "next-intl";
import { RevealHeading } from "@/app/_components/reveal-heading";
import type { Metadata } from 'next';
import { SiteHeader } from '@/app/_components/site-header';
import { ContactForm } from '@/app/_components/contact-form';
import { company } from '@/app/_components/company-info';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('Metadata');
  return {title: t('contact')};
}

export default function ContactPage() {
  const t = useTranslations("Contact");
  const business = useTranslations("Company");
  return (
    <>
      <SiteHeader page="contact" />
      <main>
        <section className="contact-hero">
          <div className="contact-hero-inner">
            <h1>{t("title")}</h1>
            <p>{t("intro")}</p>
          </div>
        </section>
        <section className="contact-section" aria-labelledby="contact-heading">
          <div className="contact-intro">
            <RevealHeading id="contact-heading">{t("help")}<br />{t("start")}</RevealHeading>
            <p>{t("questions")}</p>
            <dl className="contact-details">
              <div><dt>LINE ID</dt><dd><LineLink /></dd></div>
              <div><dt>{t("phone")}</dt><dd><a href={company.phoneHref}>{company.phone}</a></dd></div>
              <div><dt>{t("email")}</dt><dd><a href={`mailto:${company.email}`}>{company.email}</a></dd></div>
              <div><dt>{t("address")}</dt><dd>{business("address")}</dd></div>
            </dl>
          </div>
          <ContactForm />
        </section>
      </main>
    </>
  );
}
