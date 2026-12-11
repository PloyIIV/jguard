import { RevealHeading } from "./reveal-heading";
import { BentoFeatures } from "../../components/ui/animated-bento-features";
import { LandingTestimonials } from "./landing-testimonials";
import { LandingFaq } from "./landing-faq";
import { SiteHeader } from "./site-header";
import { DownloadSection } from "./download-section";
import { HomeLoadingMark, LandingHero } from "./landing-hero";

export function LandingAppOverview() {
  return (
    <>
      <section
        id={"about"}
        className="landing-overview"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "48px",
          position: "relative",
        }}
      >
        <RevealHeading
          style={{
            margin: "0",
            fontSize: "44px",
            lineHeight: "1.25",
            textAlign: "center",
            letterSpacing: "-.01em",
            position: "relative",
          }}
        >
          {"เกี่ยวกับแอพ JGUARD"}
        </RevealHeading>
        <div
          className={"card"}
          style={{
            position: "relative",
            overflow: "hidden",
            padding: "48px",
            display: "flex",
            flexWrap: "wrap",
            gap: "48px",
            alignItems: "center",
          }}
        >
          <div
            aria-hidden={"true"}
            style={{
              position: "absolute",
              inset: "0",
              background:
                "radial-gradient(ellipse 40% 70% at 85% 60%,rgba(255,162,11,.14),rgba(255,162,11,0) 70%)",
            }}
          ></div>
          <div
            style={{
              position: "relative",
              flex: "2 1 460px",
              minWidth: "0",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <p
              style={{
                margin: "0",
                fontSize: "18px",
                color: "#d3d7e0",
                textWrap: "pretty",
              }}
            >
              {
                "JGUARD เป็นแอพพลิเคชันสำหรับพนักงานรักษาความปลอดภัยสายตรวจและแม่บ้าน ถูกสร้างขึ้นเพื่อเป็นเครื่องมือสำคัญในการดำเนินงานประจำวัน ช่วยเรื่องการจัดการงานและการส่งเสริมความปลอดภัยในสถานที่ทำงานให้เป็นไปอย่างมีประสิทธิภาพ"
              }
            </p>
            <p
              style={{
                margin: "0",
                fontSize: "18px",
                color: "#a9afbd",
                textWrap: "pretty",
              }}
            >
              {
                "เริ่มต้นจากการบันทึกข้อมูลพนักงานและสถานที่ทำงาน สู่การตรวจสอบเหตุการณ์ และการออกรายงาน โดยใช้เทคโนโลยีที่ทันสมัยและมีความปลอดภัยสูงสุด"
              }
            </p>
          </div>
          <div
            style={{
              position: "relative",
              flex: "1 1 240px",
              minWidth: "0",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <img
              src={"/assets/c2ca6c203f732197.png"}
              alt={"โลโก้ JGUARD"}
              style={{
                width: "100%",
                maxWidth: "260px",
                aspectRatio: "1/1",
                borderRadius: "56px",
                boxShadow: "0 0 80px rgba(255,162,11,.3)",
                display: "block",
              }}
            />
          </div>
        </div>
      </section>
    </>
  );
}

export function LandingFeatures() {
  return (
    <BentoFeatures
      id="features"
      heading="ฟีเจอร์หลัก"
      accent="#ffa20b"
      logo={<img src="/assets/c2ca6c203f732197.png" alt="" width="44" height="44" style={{ borderRadius: 10 }} />}
      liveLabel="ลงเวลาแบบเรียลไทม์"
      actionLabel="เขียนรายงาน"
      flowLabels={["ตั้งรอบตรวจ", "สแกน QR", "ถ่ายภาพ", "ตรวจสอบ", "รายงาน"]}
      fontFamily="inherit"
      features={{
        connect: { title: "บันทึกผู้มาติดต่อ", description: "บันทึกผู้มาติดต่อแบบใช้งานง่าย รวดเร็ว ทั้งบันทึกเข้า พิมพ์บัตรผ่าน และสแกน QR Code ขาออก รวมถึงสรุปจำนวนผู้มาติดต่อและจำนวนผู้ที่ค้างอยู่ในโครงการอย่างชัดเจน" },
        performance: { title: "ลงเวลาเข้า-ออกงาน", description: "ลงเวลาเข้า-ออกงานแบบ Real-Time มีการล็อกพิกัด (Location) ของแต่ละหน่วยงาน มีการถ่ายภาพสดขณะลงเวลาเข้าและออกงาน และครอบคลุมถึงการลืมลงเวลาหรือการย้ายหน่วยงานของเจ้าหน้าที่" },
        action: { title: "รายงานประจำวัน", description: "เขียนรายงานประจำวัน (รองรับการพิมพ์ด้วยเสียง) พร้อมแนบรูปถ่ายประกอบได้หลายรูป รวมถึงสามารถแยกประเภทของรายงานได้" },
        assets: { title: "ลางาน ลาป่วย ลากิจ", description: "ส่งใบลาล่วงหน้าพร้อมแจ้งเหตุผลหรือหลักฐานประกอบการลา เพื่อให้ฝ่ายบุคคลตรวจสอบและอนุมัติ ส่วนกลางสามารถจำกัดจำนวนการส่งใบลาต่อวันตามจำนวนตัวสำรองได้" },
        flow: { title: "เดินตรวจจุด", description: "เดินตรวจจุด QR Code ตามรอบเวลาที่ส่วนกลางกำหนดให้ มีการถ่ายภาพทุกจุด สามารถกดข้ามจุดในกรณีฉุกเฉิน พร้อมอธิบายเหตุผลในการข้ามจุด ส่วนกลางยังสามารถสร้างรอบเดินตรวจและสร้างจุดตรวจได้อย่างไม่จำกัด รวมถึงการแก้ไข เปลี่ยนแปลง หรือพิมพ์ QR Code จุดตรวจใหม่ได้ทันที" },
      }}
    />
  );
}

export function Landing() {
  return (
    <main className="landing-page">
      <div className="landing-hero-intro" aria-hidden="true">
        <HomeLoadingMark />
      </div>
      <SiteHeader page="home" />
      <LandingHero />
      <LandingAppOverview />
      <LandingFeatures />
      <LandingTestimonials />
      <LandingFaq />
      <DownloadSection />
    </main>
  );
}
