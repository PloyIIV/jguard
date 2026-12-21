import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { RevealHeading } from "./reveal-heading";

function Arrow() {
  return (
    <svg className="ico" style={{ width: 18, height: 18 }} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function ContactBanner({ children }: { children: ReactNode }) {
  const t = useTranslations("JCenter");

  return (
    <section id="contact" className="mx-auto max-w-[1200px] px-4 pb-[104px] sm:px-8">
      <div className="contact-banner">
        <RevealHeading>{children}</RevealHeading>
        <div className="flex flex-wrap gap-4">
          <Link className="btn-p" href="/contact">
            {t("contact")} <Arrow />
          </Link>
          <Link className="btn-d" href="/">
            {t("app")} <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
