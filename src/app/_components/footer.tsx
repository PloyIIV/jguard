import { PrivacyTrigger } from "./privacy-trigger";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { company } from "./company-info";

export function Footer() {
  const t = useTranslations("Footer");
  const business = useTranslations("Company");
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-columns">
          <div>
            <div className="site-footer-brand">
              <img src="/assets/c2ca6c203f732197.png" alt="" width="51" height="51" />
              <strong>JGUARD</strong>
            </div>
            <p>{t("description")}</p>
          </div>
          <div>
            <strong>{t("product")}</strong>
            <Link href={{ pathname: "/", hash: "features" }}>{t("features")}</Link>
            <Link href={{ pathname: "/", hash: "faq" }}>{t("faq")}</Link>
          </div>
          <div>
            <strong>{t("company")}</strong>
            <Link href="/about">{t("about")}</Link>
            <Link href="/contact">{t("contactUs")}</Link>
            <PrivacyTrigger>{t("privacy")}</PrivacyTrigger>
          </div>
          <div>
            <strong>{t("contact")}</strong>
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <a href={company.phoneHref}>{company.phone}</a>
            <p>{business("address")}</p>
          </div>
        </div>
        <div className="site-footer-legal">
          <span>© {company.copyrightYear} {business("name")}</span>
        </div>
      </div>
    </footer>
  );
}
