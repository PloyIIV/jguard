import { LandingTestimonials } from "./landing-testimonials";
import { LandingFaq } from "./landing-faq";
import { SiteHeader } from "./site-header";
import { DownloadSection } from "./download-section";
import { LandingHero } from "./landing-hero";

export function LandingAppOverview() {
  return (
    <>
      <section
        id={"about"}
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "40px 32px 104px",
          display: "flex",
          flexDirection: "column",
          gap: "48px",
          position: "relative",
        }}
      >
        <h2
          style={{
            margin: "0",
            fontSize: "44px",
            lineHeight: "1.25",
            fontWeight: "600",
            textAlign: "center",
            letterSpacing: "-.01em",
            position: "relative",
          }}
        >
          {"เกี่ยวกับแอพ JGUARD"}
        </h2>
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
    <>
      <section
        id={"core"}
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 32px 104px",
          display: "flex",
          flexDirection: "column",
          gap: "48px",
        }}
      >
        <h2
          style={{
            margin: "0",
            fontSize: "44px",
            lineHeight: "1.25",
            fontWeight: "600",
            textAlign: "center",
            letterSpacing: "-.01em",
          }}
        >
          {"ฟีเจอร์หลัก"}
        </h2>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "24px",
            position: "relative",
          }}
        >
          <div
            className={"card"}
            style={{
              flex: "1 1 340px",
              minWidth: "0",
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <div className={"shot"}>
              <svg
                className={"ico"}
                style={{ width: "36px", height: "36px" }}
                viewBox={"0 0 24 24"}
                aria-hidden={"true"}
              >
                <circle cx={"9"} cy={"8"} r={"3.5"}></circle>
                <path
                  d={
                    "M2.5 20c0-3.5 3-6 6.5-6s6.5 2.5 6.5 6M16 5a3.5 3.5 0 0 1 0 6.5M18 14.5c2 .7 3.5 2.6 3.5 5.5"
                  }
                ></path>
              </svg>
              <span>{"ภาพหน้าจอ"}</span>
            </div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              <h3
                style={{
                  margin: "0",
                  fontSize: "22px",
                  lineHeight: "1.4",
                  fontWeight: "600",
                }}
              >
                {"บันทึกผู้มาติดต่อ"}
              </h3>
              <p style={{ margin: "0", color: "#a9afbd", fontSize: "15px" }}>
                {
                  "บันทึกผู้มาติดต่อแบบใช้งานง่าย รวดเร็ว ทั้งบันทึกเข้า พิมพ์บัตรผ่าน และสแกน QR Code ขาออก รวมถึงสรุปจำนวนผู้มาติดต่อและจำนวนผู้ที่ค้างอยู่ในโครงการอย่างชัดเจน"
                }
              </p>
            </div>
          </div>
          <div
            className={"card"}
            style={{
              flex: "1 1 340px",
              minWidth: "0",
              padding: "24px",
              display: "flex",
              flexDirection: "column-reverse",
              justifyContent: "space-between",
              gap: "20px",
            }}
          >
            <div className={"shot"}>
              <svg
                className={"ico"}
                style={{ width: "36px", height: "36px" }}
                viewBox={"0 0 24 24"}
                aria-hidden={"true"}
              >
                <rect x={"3"} y={"3"} width={"7"} height={"7"} rx={"1"}></rect>
                <rect x={"14"} y={"3"} width={"7"} height={"7"} rx={"1"}></rect>
                <rect x={"3"} y={"14"} width={"7"} height={"7"} rx={"1"}></rect>
                <path d={"M14 14h3v3h-3zM20 14v.01M14 20h3M20 17v4"}></path>
              </svg>
              <span>{"ภาพหน้าจอ"}</span>
            </div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              <h3
                style={{
                  margin: "0",
                  fontSize: "22px",
                  lineHeight: "1.4",
                  fontWeight: "600",
                }}
              >
                {"เดินตรวจจุด"}
              </h3>
              <p style={{ margin: "0", color: "#a9afbd", fontSize: "15px" }}>
                {
                  "เดินตรวจจุด QR Code ตามรอบเวลาที่ส่วนกลางกำหนดให้ มีการถ่ายภาพทุกจุด สามารถกดข้ามจุดในกรณีฉุกเฉิน พร้อมอธิบายเหตุผลในการข้ามจุด ส่วนกลางยังสามารถสร้างรอบเดินตรวจและสร้างจุดตรวจได้อย่างไม่จำกัด รวมถึงการแก้ไข เปลี่ยนแปลง หรือพิมพ์ QR Code จุดตรวจใหม่ได้ทันที"
                }
              </p>
            </div>
          </div>
          <div
            className={"card"}
            style={{
              flex: "1 1 340px",
              minWidth: "0",
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <div className={"shot"}>
              <svg
                className={"ico"}
                style={{ width: "36px", height: "36px" }}
                viewBox={"0 0 24 24"}
                aria-hidden={"true"}
              >
                <circle cx={"12"} cy={"12"} r={"9"}></circle>
                <path d={"M12 7v5l3 2"}></path>
              </svg>
              <span>{"ภาพหน้าจอ"}</span>
            </div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              <h3
                style={{
                  margin: "0",
                  fontSize: "22px",
                  lineHeight: "1.4",
                  fontWeight: "600",
                }}
              >
                {"ลงเวลาเข้า-ออกงาน"}
              </h3>
              <p style={{ margin: "0", color: "#a9afbd", fontSize: "15px" }}>
                {
                  "ลงเวลาเข้า-ออกงานแบบ Real-Time มีการล็อกพิกัด (Location) ของแต่ละหน่วยงาน มีการถ่ายภาพสดขณะลงเวลาเข้าและออกงาน และครอบคลุมถึงการลืมลงเวลาหรือการย้ายหน่วยงานของเจ้าหน้าที่"
                }
              </p>
            </div>
          </div>
          <div
            className={"card"}
            style={{
              flex: "1 1 440px",
              minWidth: "0",
              padding: "24px",
              display: "flex",
              flexDirection: "column-reverse",
              justifyContent: "space-between",
              gap: "20px",
            }}
          >
            <div className={"shot"}>
              <svg
                className={"ico"}
                style={{ width: "36px", height: "36px" }}
                viewBox={"0 0 24 24"}
                aria-hidden={"true"}
              >
                <rect
                  x={"3"}
                  y={"5"}
                  width={"18"}
                  height={"16"}
                  rx={"2"}
                ></rect>
                <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"}></path>
              </svg>
              <span>{"ภาพหน้าจอ"}</span>
            </div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              <h3
                style={{
                  margin: "0",
                  fontSize: "22px",
                  lineHeight: "1.4",
                  fontWeight: "600",
                }}
              >
                {"ลางาน ลาป่วย ลากิจ"}
              </h3>
              <p style={{ margin: "0", color: "#a9afbd", fontSize: "15px" }}>
                {
                  "ส่งใบลาล่วงหน้าพร้อมแจ้งเหตุผลหรือหลักฐานประกอบการลา เพื่อให้ฝ่ายบุคคลตรวจสอบและอนุมัติ ส่วนกลางสามารถจำกัดจำนวนการส่งใบลาต่อวันตามจำนวนตัวสำรองได้"
                }
              </p>
            </div>
          </div>
          <div
            className={"card"}
            style={{
              flex: "1 1 440px",
              minWidth: "0",
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <div className={"shot"}>
              <svg
                className={"ico"}
                style={{ width: "36px", height: "36px" }}
                viewBox={"0 0 24 24"}
                aria-hidden={"true"}
              >
                <path
                  d={
                    "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h6"
                  }
                ></path>
              </svg>
              <span>{"ภาพหน้าจอ"}</span>
            </div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              <h3
                style={{
                  margin: "0",
                  fontSize: "22px",
                  lineHeight: "1.4",
                  fontWeight: "600",
                }}
              >
                {"รายงานประจำวัน"}
              </h3>
              <p style={{ margin: "0", color: "#a9afbd", fontSize: "15px" }}>
                {
                  "เขียนรายงานประจำวัน (รองรับการพิมพ์ด้วยเสียง) พร้อมแนบรูปถ่ายประกอบได้หลายรูป รวมถึงสามารถแยกประเภทของรายงานได้"
                }
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function Landing() {
  return (
    <main>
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
