import Image from 'next/image';
import ShinyText from '../../components/ui/ShinyText';

export function LandingHero() {
  return (
    <section className="landing-hero">
      <div className="landing-hero-inner">
        <div className="landing-hero-copy">
          <h1>
            <ShinyText
              text={"เครื่องมือประจำวันของ\nรปภ. สายตรวจ และแม่บ้าน"}
              children={null}
              color="#b5b5b5"
              shineColor="#ffffff"
              speed={3.5}
              shineWidth={33}
              softness={1}
              trigger="loop"
              direction="right"
              followPointer
              style={{ whiteSpace: 'pre' }}
            />
          </h1>
          <p>จัดการงาน ตรวจสอบเหตุการณ์ และออกรายงาน ครบในแอพเดียว ด้วยเทคโนโลยีที่ทันสมัยและมีความปลอดภัยสูงสุด</p>
          <div>
            <a className="landing-hero-download" href="#download">
              ดาวน์โหลดเลย
              <span className="landing-hero-download-icon" aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="landing-hero-image">
          <Image src="/assets/security-team.webp" alt="พนักงานรักษาความปลอดภัยสองคนถือโทรศัพท์" width={2048} height={2048} priority sizes="(max-width: 800px) 100vw, (max-width: 940px) 620px, (max-width: 1264px) 60vw, 720px" />
        </div>
      </div>
    </section>
  );
}
