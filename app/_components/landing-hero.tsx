import Image from 'next/image';

export function HomeLoadingMark() {
  return (
    <span className="home-loading-mark" aria-hidden="true">
      <img src="/assets/c2ca6c203f732197.png" alt="" width={48} height={48} />
      <span>JGUARD</span>
    </span>
  );
}

export function LandingHero() {
  return (
    <section className="landing-hero">
      <div className="landing-hero-inner">
        <div className="landing-hero-copy">
          <h1>
            เครื่องมือประจำวันของ <span>รปภ. สายตรวจ และแม่บ้าน</span>
          </h1>
          <p>จัดการงาน ตรวจสอบเหตุการณ์ และออกรายงาน ครบในแอพเดียว ด้วยเทคโนโลยีที่ทันสมัยและมีความปลอดภัยสูงสุด</p>
          <div className="landing-hero-actions">
            <a className="landing-hero-download" href="#download">
              ดาวน์โหลดเลย <span className="landing-hero-download-icon" aria-hidden="true" />
            </a>
            <a className="landing-hero-features" href="#features">ดูฟีเจอร์</a>
          </div>
        </div>
        <figure className="landing-hero-patrol">
          <div className="landing-hero-map" aria-hidden="true">
            <div className="landing-hero-floor">
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="landing-hero-route">
              <span className="landing-hero-checkpoint">01</span>
              <span className="landing-hero-checkpoint">02</span>
              <span className="landing-hero-checkpoint">03</span>
              <span className="landing-hero-tracker" />
            </div>
          </div>
          <div className="landing-hero-phone">
            <div className="landing-hero-phone-screen">
              <Image
                src="/prototype/screens/230x499bb%20(7).webp"
                alt="หน้าจอแอป JGUARD แสดงรายการจุดตรวจและสถานะการเดินตรวจ"
                width={230}
                height={499}
                loading="eager"
                fetchPriority="high"
              />
            </div>
          </div>
          <figcaption>ตัวอย่างเส้นทางเดินตรวจ</figcaption>
        </figure>
      </div>
      <div className="landing-hero-intro" aria-hidden="true">
        <HomeLoadingMark />
      </div>
    </section>
  );
}
