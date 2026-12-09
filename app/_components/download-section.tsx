import { RevealHeading } from "./reveal-heading";
const stores = [
  { name: 'App Store', image: '/prototype/screens/appstore.svg', alt: 'Download on the App Store', href: 'https://apps.apple.com/th/app/jguard/id6744638151?l=th', score: 5, count: 3 },
  { name: 'Google Play', image: '/prototype/screens/googleplay.svg', alt: 'Get it on Google Play', href: 'https://play.google.com/store/apps/details?id=com.yoursolution.jguard&pcampaignid=web_share', score: 4.4, count: 111 },
];

const totalRatings = stores.reduce((total, store) => total + store.count, 0);
const weightedScore = stores.reduce((total, store) => total + store.score * store.count, 0) / totalRatings;
const displayScore = weightedScore.toFixed(1);

const screens = [
  { position: 'side', image: '/prototype/screens/230x499bb%20(6).webp', alt: 'หน้าจอลงเวลาเข้าออกงาน' },
  { position: 'center', image: '/prototype/screens/230x499bb%20(5).webp', alt: 'หน้าจอบันทึกผู้มาติดต่อ' },
  { position: 'side', image: '/prototype/screens/230x499bb%20(7).webp', alt: 'หน้าจอเดินตรวจจุด' },
];

export function DownloadSection() {
  return (
    <section id="download" className="download-seven">
      <div className="download-seven-inner">
        <RevealHeading revealLines={false}>ดาวน์โหลด JGUARD{" "}<br />แล้วเริ่มจัดการงานได้ง่ายขึ้น</RevealHeading>
        <p className="download-description">
          ลงเวลาเข้าออกงาน บันทึกผู้มาติดต่อ และส่งรายงานประจำวันได้ในแอปเดียว
        </p>
        <div className="download-store-actions">
          <div className="download-seven-stores">
            {stores.map((store) => (
              <a key={store.name} href={store.href}><img src={store.image} alt={store.alt} /></a>
            ))}
          </div>
          <div className="download-rating">
            <span className="download-rating-stars" aria-hidden="true">
              <span>★★★★★</span>
              <span className="download-rating-fill" style={{ width: `${Number(displayScore) * 20}%` }}>★★★★★</span>
            </span>
            <span>{displayScore} จาก 5 · {totalRatings} คะแนนจากทั้งสองสโตร์</span>
          </div>
        </div>
        <div className="download-seven-phones">
          {screens.map((screen) => (
            <div className={`download-phone ${screen.position}`} key={screen.image}>
              <img src={screen.image} alt={screen.alt} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
