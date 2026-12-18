import { useTranslations } from "next-intl";
import { HomeLoadingMark } from "@/app/_components/home-intro";
import { SiteHeader } from "@/app/_components/site-header";

export default function Loading() {
  const t = useTranslations("Loading");
  return (
    <div className="landing-page">
      <SiteHeader page="home" />
      <main className="landing-hero home-loading">
        <div className="home-loading-indicator" role="status">
          <span className="skeleton-sr-only">{t("home")}</span>
          <HomeLoadingMark />
          <div className="home-loading-track" aria-hidden="true">
            <span className="home-loading-fill" />
          </div>
        </div>
      </main>
    </div>
  );
}
