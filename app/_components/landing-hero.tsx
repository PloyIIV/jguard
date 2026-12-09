import Image from 'next/image';
import ShinyText from '../../components/ui/ShinyText';
import SpecularButton from '../../components/ui/SpecularButton';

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
              style={{ whiteSpace: 'pre-line' }}
            />
          </h1>
          <p>จัดการงาน ตรวจสอบเหตุการณ์ และออกรายงาน ครบในแอพเดียว ด้วยเทคโนโลยีที่ทันสมัยและมีความปลอดภัยสูงสุด</p>
          <div>
            <SpecularButton
              href="#download"
              size="md"
              radius={24}
              tint="#ffa20b"
              tintOpacity={0.22}
              lineColor="#ffce73"
              baseColor="#a86a06"
            >
              ดาวน์โหลดเลย
              <svg className="ico" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
            </SpecularButton>
          </div>
        </div>
        <div className="landing-hero-image">
          <Image src="/assets/security-team.webp" alt="พนักงานรักษาความปลอดภัยสองคนถือโทรศัพท์" width={2048} height={2048} priority sizes="(max-width: 800px) 100vw, (max-width: 940px) 620px, (max-width: 1264px) 60vw, 720px" />
        </div>
      </div>
    </section>
  );
}
