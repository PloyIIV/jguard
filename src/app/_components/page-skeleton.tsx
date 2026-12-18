import { useTranslations } from "next-intl";
import { SiteHeader } from "./site-header";

type Page = "home" | "about" | "jcenter" | "contact";

export function PageSkeleton({ page }: { page: Page }) {
  const t = useTranslations("Loading");
  const centered = page === "about" || page === "contact";

  return (
    <>
      <SiteHeader page={page} />
      <main className="page-skeleton" role="status" aria-label={t("page")}>
        <span className="skeleton-sr-only">{t("page")}</span>
        <div className={`skeleton-hero${centered ? " skeleton-hero-centered" : ""}`} aria-hidden="true">
          <div className="skeleton-copy">
            <div className="skeleton-block skeleton-title" />
            <div className="skeleton-block skeleton-title skeleton-short" />
            <div className="skeleton-block skeleton-line" />
            <div className="skeleton-block skeleton-line skeleton-short" />
            {!centered && <div className="skeleton-block skeleton-button" />}
          </div>
          {!centered && <div className="skeleton-block skeleton-hero-art" />}
        </div>
        <div className={`skeleton-content skeleton-content-${page}`} aria-hidden="true">
          {page === "about" ? (
            <>
              <div className="skeleton-block skeleton-photo" />
              <div className="skeleton-content-columns"><div className="skeleton-block skeleton-heading" /><div className="skeleton-block skeleton-paragraph" /></div>
            </>
          ) : page === "contact" ? (
            <div className="skeleton-content-columns"><div className="skeleton-block skeleton-paragraph" /><div className="skeleton-block skeleton-form" /></div>
          ) : (
            <>
              <div className="skeleton-block skeleton-heading" />
              <div className="skeleton-block skeleton-panel" />
            </>
          )}
        </div>
      </main>
    </>
  );
}
