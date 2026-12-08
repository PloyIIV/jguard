import { SiteHeader } from "./site-header";
import { AboutStory } from "./about-story";
import { AboutMission } from "./about-mission";

export function AboutHero() {
  return (
    <>
      <section id={"top"} style={{ position: "relative", overflow: "hidden" }}>
        <div
          aria-hidden={"true"}
          style={{
            position: "absolute",
            inset: "0",
            background:
              "radial-gradient(ellipse 50% 60% at 50% 0%,rgba(255,162,11,.16),rgba(255,162,11,0) 70%)",
          }}
        ></div>
        <div
          style={{
            position: "relative",
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "72px 32px 96px",
            display: "flex",
            flexDirection: "column",
            gap: "56px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "24px",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <h1
              style={{
                margin: "0",
                fontSize: "52px",
                lineHeight: "1.25",
                fontWeight: "600",
                letterSpacing: "-.01em",
                textWrap: "balance",
                maxWidth: "880px",
              }}
            >
              {"เกี่ยวกับบริษัท ยัวร์ โซลูชั่น จำกัด"}
            </h1>
            <p
              style={{
                margin: "0",
                fontSize: "18px",
                color: "#a9afbd",
                maxWidth: "680px",
                textWrap: "pretty",
              }}
            >
              {
                "ผู้พัฒนาแอพพลิเคชัน JGUARD เพื่อตอบโจทย์และแก้ไขปัญหาให้กลุ่มบริษัทรักษาความปลอดภัย"
              }
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export function AboutVision() {
  return (
    <>
      <section
        id={"vision"}
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 32px 104px",
        }}
      >
        <div
          className={"card"}
          style={{
            position: "relative",
            overflow: "hidden",
            padding: "64px 48px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "24px",
            textAlign: "center",
          }}
        >
          <div
            aria-hidden={"true"}
            style={{
              position: "absolute",
              inset: "0",
              background:
                "radial-gradient(ellipse 50% 70% at 50% 100%,rgba(255,162,11,.16),rgba(255,162,11,0) 70%)",
            }}
          ></div>
          <div className={"tile"} style={{ position: "relative" }}>
            <svg className={"ico"} viewBox={"0 0 24 24"} aria-hidden={"true"}>
              <path
                d={
                  "M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"
                }
              ></path>
              <circle cx={"12"} cy={"12"} r={"3"}></circle>
            </svg>
          </div>
          <h2
            style={{
              position: "relative",
              margin: "0",
              fontSize: "44px",
              lineHeight: "1.25",
              fontWeight: "600",
              letterSpacing: "-.01em",
            }}
          >
            {"วิสัยทัศน์"}
          </h2>
          <p
            style={{
              position: "relative",
              margin: "0",
              fontSize: "24px",
              lineHeight: "1.6",
              color: "#d3d7e0",
              maxWidth: "820px",
              textWrap: "balance",
            }}
          >
            {
              "เรามุ่งมั่นที่จะเป็นผู้นำด้านการพัฒนาแอพพลิเคชันสำหรับพนักงานรักษาความปลอดภัย และกลายเป็นแพลตฟอร์มที่มีพนักงานรักษาความปลอดภัยใช้มากที่สุด"
            }
          </p>
        </div>
      </section>
    </>
  );
}

export function AboutContact() {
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
              {"สนใจ JGUARD และ JCenter สำหรับบริษัทของคุณ?"}
            </h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
              <a className={"btn-d"} href={"#contact"}>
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

export function About() {
  return (
    <main>
      <SiteHeader page="about" />
      <AboutHero />
      <AboutStory />
      <AboutVision />
      <AboutMission />
      <AboutContact />
    </main>
  );
}
