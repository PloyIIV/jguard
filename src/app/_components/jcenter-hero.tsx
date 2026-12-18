import { useTranslations } from "next-intl";
import Image from "next/image";
import { Link } from "@/i18n/navigation";

export function JcenterHero() {
  const t = useTranslations("JCenter");
  return (
    <section className="jcenter-hero">
      <div className="jcenter-hero-inner">
        <div className="jcenter-hero-copy">
          <h1><span>{t("title")}</span><span>{t("subtitle")}</span></h1>
          <p>{t("description")}</p>
          <div><Link className="btn-p" href="/contact">{t("contact")} <span aria-hidden="true">↗</span></Link></div>
        </div>
        <div className="jcenter-hero-visual">
          <Image src="/assets/dashboard-jcenter.webp" width={1920} height={1533} sizes="(max-width: 800px) 100vw, 560px" alt={t("dashboard")} preload />
        </div>
      </div>
    </section>
  );
}
