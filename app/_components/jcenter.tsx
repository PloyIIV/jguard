import { JcenterHero } from "./jcenter-hero";
import { SiteHeader } from "./site-header";

export function JcenterOverview() {
  return (
    <>
      <section
        id={"about"}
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
          {"JCENTER คืออะไร"}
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
            alignItems: "flex-start",
          }}
        >
          <div
            aria-hidden={"true"}
            style={{
              position: "absolute",
              inset: "0",
              background:
                "radial-gradient(ellipse 40% 70% at 10% 90%,rgba(255,162,11,.12),rgba(255,162,11,0) 70%)",
            }}
          ></div>
          <div
            style={{
              position: "relative",
              flex: "1 1 380px",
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
                "ศูนย์ปฏิบัติการ JCenter คือระบบหลังบ้านส่วนกลางของบริษัทฯ ซึ่งเป็นหัวใจหลักที่ช่วยให้การบริหารจัดการพนักงานที่อยู่หน้าหน่วยงานเป็นเรื่องง่าย ครบ จบ ในที่เดียว"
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
                "เหมาะสำหรับบริษัทที่ดำเนินธุรกิจเกี่ยวกับรักษาความปลอดภัย หรือให้บริการรับทำความสะอาด เป็นต้น"
              }
            </p>
          </div>
          <div
            style={{
              position: "relative",
              flex: "1 1 420px",
              minWidth: "0",
              display: "flex",
              flexDirection: "column",
              gap: "24px",
            }}
          >
            <div
              style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}
            >
              <div
                className={"tile"}
                style={{ width: "48px", height: "48px", borderRadius: "14px" }}
              >
                <svg
                  className={"ico"}
                  viewBox={"0 0 24 24"}
                  aria-hidden={"true"}
                >
                  <rect
                    x={"3"}
                    y={"4"}
                    width={"18"}
                    height={"12"}
                    rx={"2"}
                  ></rect>
                  <path d={"M8 20h8M12 16v4"}></path>
                </svg>
              </div>
              <p
                style={{
                  margin: "0",
                  fontSize: "16px",
                  color: "#d3d7e0",
                  paddingTop: "10px",
                }}
              >
                {
                  "เช็กจำนวนพนักงานที่กำลังทำงานอยู่ที่หน่วยงานแบบ Real-Time ว่าครบหรือไม่"
                }
              </p>
            </div>
            <div
              style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}
            >
              <div
                className={"tile"}
                style={{ width: "48px", height: "48px", borderRadius: "14px" }}
              >
                <svg
                  className={"ico"}
                  viewBox={"0 0 24 24"}
                  aria-hidden={"true"}
                >
                  <path d={"M3 12a9 9 0 1 0 3-6.7M3 4v5h5M12 7v5l3 2"}></path>
                </svg>
              </div>
              <p
                style={{
                  margin: "0",
                  fontSize: "16px",
                  color: "#d3d7e0",
                  paddingTop: "10px",
                }}
              >
                {"ดึงรายงานการทำงานของพนักงานย้อนหลัง"}
              </p>
            </div>
            <div
              style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}
            >
              <div
                className={"tile"}
                style={{ width: "48px", height: "48px", borderRadius: "14px" }}
              >
                <svg
                  className={"ico"}
                  viewBox={"0 0 24 24"}
                  aria-hidden={"true"}
                >
                  <rect
                    x={"3"}
                    y={"5"}
                    width={"18"}
                    height={"14"}
                    rx={"2"}
                  ></rect>
                  <circle cx={"9"} cy={"11"} r={"2"}></circle>
                  <path
                    d={"M6 16c.6-1.5 1.8-2 3-2s2.4.5 3 2M14 10h4M14 14h4"}
                  ></path>
                </svg>
              </div>
              <p
                style={{
                  margin: "0",
                  fontSize: "16px",
                  color: "#d3d7e0",
                  paddingTop: "10px",
                }}
              >
                {"ตรวจสอบข้อมูลพนักงาน"}
              </p>
            </div>
            <div
              style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}
            >
              <div
                className={"tile"}
                style={{ width: "48px", height: "48px", borderRadius: "14px" }}
              >
                <svg
                  className={"ico"}
                  viewBox={"0 0 24 24"}
                  aria-hidden={"true"}
                >
                  <rect
                    x={"3"}
                    y={"6"}
                    width={"18"}
                    height={"13"}
                    rx={"2"}
                  ></rect>
                  <path d={"M3 10h18M16 15h2"}></path>
                </svg>
              </div>
              <p
                style={{
                  margin: "0",
                  fontSize: "16px",
                  color: "#d3d7e0",
                  paddingTop: "10px",
                }}
              >
                {"สรุปชั่วโมงการทำงานเพื่อจ่ายค่าจ้างพนักงาน"}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function JcenterFeatures() {
  return (
    <>
      <section
        id={"features"}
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
          {"5 ฟีเจอร์บน JCenter"}
        </h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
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
                {"รายงานผู้มาติดต่อ"}
              </h3>
              <p style={{ margin: "0", color: "#a9afbd", fontSize: "15px" }}>
                {
                  "แสดงรายงานและดึงรายงานผู้มาติดต่อย้อนหลัง โดยรายงานจะแสดงทะเบียนรถ รายละเอียดรถ ข้อมูลผู้ขับขี่ วันเวลาเข้า-ออก หรือสถานะของผู้มาติดต่อว่ายังอยู่ในหน่วยงานหรือไม่"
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
                {"รายงานการตรวจจุด"}
              </h3>
              <p style={{ margin: "0", color: "#a9afbd", fontSize: "15px" }}>
                {
                  "แสดงรายงานและดึงรายงานการตรวจจุดย้อนหลัง โดยรายงานจะแสดงชื่อผู้ตรวจ เวลาที่ตรวจ และสถานะการตรวจจุด เช่น ตรวจแล้ว-ปกติ, ตรวจแล้ว-ไม่ปกติ, ข้ามตรวจ หรือขาดตรวจ เป็นต้น"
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
                {"รายงานการเข้า-ออกงาน"}
              </h3>
              <p style={{ margin: "0", color: "#a9afbd", fontSize: "15px" }}>
                {
                  "แสดงรายงานและดึงรายงานการเข้า-ออกงานของพนักงานแต่ละคน เช่น ชื่อพนักงานพร้อมรูปถ่าย ชื่อหน่วยงาน วันที่และเวลาเข้า-ออกงาน สรุปเวลาทำงานของวันนั้น ๆ"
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
                {"รายงานการลา"}
              </h3>
              <p style={{ margin: "0", color: "#a9afbd", fontSize: "15px" }}>
                {
                  "แสดงข้อมูลการลางานของพนักงาน สามารถเลือกอนุมัติหรือปฏิเสธการลางานของพนักงานคนนั้น ๆ ได้ และสามารถจำกัดจำนวนการลาในแต่ละวันได้ รวมถึงการดึงรายงานเป็นไฟล์ Excel ได้"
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
                  "แสดงข้อมูลการเขียนรายงานประจำวันจากหน่วยงานต่าง ๆ แบ่งหัวข้อรายงานชัดเจน รองรับรูปถ่าย และแสดงชื่อผู้เขียนรายงาน"
                }
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function JcenterContact() {
  return (
    <>
      <section
        id={"contact"}
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 32px 104px",
        }}
      >
        <div
          style={{
            background: "#ffa20b",
            color: "#14161b",
            borderRadius: "32px",
            padding: "56px",
            display: "flex",
            flexWrap: "wrap",
            gap: "40px",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              flex: "1 1 420px",
              minWidth: "0",
              display: "flex",
              flexDirection: "column",
              gap: "28px",
            }}
          >
            <h2
              style={{
                margin: "0",
                fontSize: "40px",
                lineHeight: "1.3",
                fontWeight: "600",
                textWrap: "balance",
              }}
            >
              {"ให้ JCenter ช่วยบริหารพนักงานหน้าหน่วยงานของคุณแบบ Real-Time"}
            </h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
              <a className={"btn-d"} href={"/contact"}>
                {"ติดต่อสอบถาม [อีเมล / เบอร์โทร]\n"}
                <svg
                  className={"ico"}
                  style={{ width: "18px", height: "18px" }}
                  viewBox={"0 0 24 24"}
                  aria-hidden={"true"}
                >
                  <path d={"M7 17 17 7M8 7h9v9"}></path>
                </svg>
              </a>
              <a className={"btn-d"} href={"/"}>
                {"ดูแอพ JGUARD\n"}
                <svg
                  className={"ico"}
                  style={{ width: "18px", height: "18px" }}
                  viewBox={"0 0 24 24"}
                  aria-hidden={"true"}
                >
                  <path d={"M7 17 17 7M8 7h9v9"}></path>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function Jcenter() {
  return (
    <main>
      <SiteHeader page="jcenter" />
      <JcenterHero />
      <JcenterOverview />
      <JcenterFeatures />
      <JcenterContact />
    </main>
  );
}
