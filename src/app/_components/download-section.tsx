import { ReviewerStack } from "./landing-testimonials";
import { useTranslations } from "next-intl";
import { RevealHeading } from "./reveal-heading";
const stores = [
  { name: 'App Store', image: '/prototype/screens/appstore.svg', alt: 'ios', href: 'https://apps.apple.com/th/app/jguard/id6744638151?l=th', score: 5, count: 3 },
  { name: 'Google Play', image: '/prototype/screens/googleplay.svg', alt: 'android', href: 'https://play.google.com/store/apps/details?id=com.yoursolution.jguard&pcampaignid=web_share', score: 4.4, count: 111 },
] as const;

const heroUserLabel = "10K+"; // Based on the Google Play download milestone.
const totalRatings = stores.reduce((total, store) => total + store.count, 0);
const weightedScore = stores.reduce((total, store) => total + store.score * store.count, 0) / totalRatings;
const displayScore = weightedScore.toFixed(1);

export function StoreRating({ compact = false }: { compact?: boolean }) {
  const t = useTranslations("Download");
  const stars = (
    <span className="download-rating-stars" aria-hidden="true">
        <span>★★★★★</span>
        <span className="download-rating-fill" style={{ width: `${Number(displayScore) * 20}%` }}>★★★★★</span>
      </span>
  );
  if (compact) {
    // const ratingLabel = `${Math.floor(totalRatings / 10) * 10}+`;
    const ratingLabel = `${Math.floor(totalRatings / 10) * 10}+`;
    return (
      <div className="hero-rating">
        <ReviewerStack />
        <span className="hero-score" title={t("ratingCount", { count: ratingLabel })}>
          <span aria-hidden="true">{ratingLabel}</span>
          <span className="sr-only">{t("ratingCount", { count: ratingLabel })}</span>
        </span>
        <span className="hero-rating-copy">
          {stars}
          <span className="sr-only">{t("shortRating", { score: displayScore })} · </span>
          <span>{t("userCount", { count: heroUserLabel })}</span>
        </span>
      </div>
    );
  }
  return (
    <div className="download-rating">
      {stars}
      <span>{t("rating", { score: displayScore, count: totalRatings })}</span>
    </div>
  );
}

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
              <a key={store.name} href={store.href} target="_blank" rel="noopener noreferrer"><img src={store.image} alt={t(store.alt)} /></a>
            ))}
          </div>
          <StoreRating />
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
