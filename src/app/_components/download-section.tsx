import { useTranslations } from "next-intl";
import { RevealHeading } from "./reveal-heading";
const stores = [
  { name: 'App Store', image: '/prototype/screens/appstore.svg', alt: 'ios', href: 'https://apps.apple.com/th/app/jguard/id6744638151?l=th', score: 5, count: 3 },
  { name: 'Google Play', image: '/prototype/screens/googleplay.svg', alt: 'android', href: 'https://play.google.com/store/apps/details?id=com.yoursolution.jguard&pcampaignid=web_share', score: 4.4, count: 111 },
] as const;

const totalRatings = stores.reduce((total, store) => total + store.count, 0);
const weightedScore = stores.reduce((total, store) => total + store.score * store.count, 0) / totalRatings;
const displayScore = weightedScore.toFixed(1);

const screens = [
  // Each mockup includes its own phone frame (600 x 1223, transparent corners).
  { position: 'side', image: '/assets/app-screens/attendance.webp', alt: 'attendance' },
  { position: 'center', image: '/assets/app-screens/visitor.webp', alt: 'visitor' },
  { position: 'side', image: '/assets/app-screens/patrol.webp', alt: 'patrol' },
] as const;

export function DownloadSection() {
  const t = useTranslations("Download");
  return (
    <section id="download" className="download-seven">
      <div className="download-seven-inner">
        <RevealHeading revealLines={false}>{t("title")}{" "}<br />{t("subtitle")}</RevealHeading>
        <p className="download-description">
          {t("description")}
        </p>
        <div className="download-store-actions">
          <div className="download-seven-stores">
            {stores.map((store) => (
              <a key={store.name} href={store.href}><img src={store.image} alt={t(store.alt)} /></a>
            ))}
          </div>
          <div className="download-rating">
            <span className="download-rating-stars" aria-hidden="true">
              <span>★★★★★</span>
              <span className="download-rating-fill" style={{ width: `${Number(displayScore) * 20}%` }}>★★★★★</span>
            </span>
            <span>{t("rating", { score: displayScore, count: totalRatings })}</span>
          </div>
        </div>
        <div className="download-seven-phones">
          {screens.map((screen) => (
            <div className={`download-phone ${screen.position}`} key={screen.image}>
              <img src={screen.image} alt={t(screen.alt)} width="600" height="1223" loading="lazy" decoding="async" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
