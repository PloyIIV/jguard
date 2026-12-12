import { HomeLoadingMark } from "./_components/home-intro";
import { SiteHeader } from "./_components/site-header";

export default function Loading() {
  return (
    <div className="landing-page">
      <SiteHeader page="home" />
      <main className="landing-hero home-loading">
        <div className="home-loading-indicator" role="status">
          <span className="skeleton-sr-only">กำลังโหลดหน้าแรก JGUARD</span>
          <HomeLoadingMark />
          <div className="home-loading-track" aria-hidden="true">
            <span className="home-loading-fill" />
          </div>
        </div>
      </main>
    </div>
  );
}
