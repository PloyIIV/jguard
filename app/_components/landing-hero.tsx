import Image from 'next/image';

export function LandingHero() {
  return (
    <section className="landing-hero">
      <div className="landing-hero-inner">
        <div className="landing-hero-copy">
          <h1>เครื่องมือประจำวันของ รปภ. สายตรวจ และแม่บ้าน</h1>
          <p>จัดการงาน ตรวจสอบเหตุการณ์ และออกรายงาน ครบในแอพเดียว ด้วยเทคโนโลยีที่ทันสมัยและมีความปลอดภัยสูงสุด</p>
          <div>
            <a className="btn-p" href="#download">
              ดาวน์โหลดแอพ
              <svg className="ico" style={{ stroke: '#14161b', width: 18, height: 18 }} viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
            </a>
          </div>
        </div>
        <div className="landing-hero-image">
          <Image src="/assets/security-team.webp" alt="พนักงานรักษาความปลอดภัยสองคนถือโทรศัพท์" width={2048} height={2048} priority sizes="(max-width: 800px) 90vw, 520px" />
        </div>
      </div>
    </section>
  );
}
