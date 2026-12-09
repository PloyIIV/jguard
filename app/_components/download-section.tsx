import { RevealHeading } from "./reveal-heading";
const stores = [
  { name: 'App Store', image: '/prototype/screens/appstore.svg', alt: 'Download on the App Store', href: 'https://apps.apple.com/th/app/jguard/id6744638151?l=th', score: '5.0', count: '3 คะแนน' },
  { name: 'Google Play', image: '/prototype/screens/googleplay.svg', alt: 'Get it on Google Play', href: 'https://play.google.com/store/apps/details?id=com.yoursolution.jguard&pcampaignid=web_share', score: '4.4', count: '111 รีวิว' },
];

const screens = [
  { position: 'side', image: '/prototype/screens/230x499bb%20(6).webp', alt: 'หน้าจอลงเวลาเข้าออกงาน' },
  { position: 'center', image: '/prototype/screens/230x499bb%20(5).webp', alt: 'หน้าจอบันทึกผู้มาติดต่อ' },
  { position: 'side', image: '/prototype/screens/230x499bb%20(7).webp', alt: 'หน้าจอเดินตรวจจุด' },
];

export function DownloadSection() {
  return (
    <section id="download" className="download-seven">
      <div className="download-seven-inner">
        <RevealHeading>ดาวน์โหลด JGUARD{" "}<br />แล้วเริ่มจัดการงานได้ง่ายขึ้น</RevealHeading>
        <div className="download-seven-stores">
          {stores.map((store) => (
            <div className="download-store" key={store.name}>
              <a href={store.href}><img src={store.image} alt={store.alt} /></a>
              <p className="download-store-rating">
                <span aria-hidden="true">★</span> <strong>{store.score}/5</strong> · {store.count}
              </p>
            </div>
          ))}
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
