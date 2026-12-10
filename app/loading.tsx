import { HomeLoadingMark } from "./_components/landing-hero";
import { SiteHeader } from "./_components/site-header";

export default function Loading() {
  return (
    <>
      <SiteHeader page="home" />
      <main className="home-loading">
        <div role="status">
          <HomeLoadingMark />
          <span className="skeleton-sr-only">กำลังโหลดหน้าแรก JGUARD</span>
        </div>
      </main>
    </>
  );
}
