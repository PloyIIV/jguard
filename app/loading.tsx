import { HomeLoadingMark } from "./_components/landing-hero";

export default function Loading() {
  return (
    <main className="home-loading">
      <div role="status">
        <HomeLoadingMark />
        <span className="skeleton-sr-only">กำลังโหลดหน้าแรก JGUARD</span>
      </div>
    </main>
  );
}
