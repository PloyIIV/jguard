import { useTranslations } from "next-intl";
import { ContactBanner } from "./contact-banner";
import { RevealHeading } from "./reveal-heading";
import { JcenterHero } from "./jcenter-hero";
import { SiteHeader } from "./site-header";

export function JcenterOverview() {
  const t = useTranslations("JCenter");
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
        <RevealHeading
          style={{
            margin: "0",
            fontSize: "44px",
            lineHeight: "1.25",
            textAlign: "center",
            letterSpacing: "-.01em",
          }}
        >
          {t("overview")}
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
                color: "var(--color-copy)",
                textWrap: "pretty",
              }}
            >
              {t("overviewDetails")}
            </p>
            <p
              style={{
                margin: "0",
                fontSize: "18px",
                color: "var(--color-muted-foreground)",
                textWrap: "pretty",
              }}
            >
              {t("audience")}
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
                  color: "var(--color-copy)",
                  paddingTop: "10px",
                }}
              >
                {t("staffing")}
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
                  color: "var(--color-copy)",
                  paddingTop: "10px",
                }}
              >
                {t("history")}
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
                  color: "var(--color-copy)",
                  paddingTop: "10px",
                }}
              >
                {t("records")}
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
                  color: "var(--color-copy)",
                  paddingTop: "10px",
                }}
              >
                {t("hours")}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ReportShot({ name, alt }: { name: "visitors" | "patrol" | "attendance" | "leave" | "daily"; alt: string }) {
  return (
    <img
      className="shot"
      src={`/assets/jcenter-${name}-report.webp`}
      alt={alt}
      loading="lazy"
    />
  );
}

export function JcenterFeatures() {
  const t = useTranslations("JCenter");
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
        <RevealHeading
          style={{
            margin: "0",
            fontSize: "44px",
            lineHeight: "1.25",
            textAlign: "center",
            letterSpacing: "-.01em",
          }}
        >
          {t("features")}
        </RevealHeading>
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
            <ReportShot name="visitors" alt={t("visitors.title")} />
            <div
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              <h3
                style={{
                  margin: "0",
                  fontSize: "22px",
                  lineHeight: "1.4",
                }}
              >
                {t("visitors.title")}
              </h3>
              <p style={{ margin: "0", color: "var(--color-muted-foreground)", fontSize: "15px" }}>
                {t("visitors.body")}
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
            <ReportShot name="patrol" alt={t("patrol.title")} />
            <div
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              <h3
                style={{
                  margin: "0",
                  fontSize: "22px",
                  lineHeight: "1.4",
                }}
              >
                {t("patrol.title")}
              </h3>
              <p style={{ margin: "0", color: "var(--color-muted-foreground)", fontSize: "15px" }}>
                {t("patrol.body")}
              </p>
            </div>
          </div>
          <div className="report-bento">
            <div
              className="card daily-report"
              style={{
                minWidth: "0",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <ReportShot name="daily" alt={t("daily.title")} />
              <div
                style={{ display: "flex", flexDirection: "column", gap: "10px" }}
              >
                <h3
                  style={{
                    margin: "0",
                    fontSize: "22px",
                    lineHeight: "1.4",
                  }}
                >
                  {t("daily.title")}
                </h3>
                <p style={{ margin: "0", color: "var(--color-muted-foreground)", fontSize: "15px" }}>
                  {t("daily.body")}
                </p>
              </div>
            </div>
            <div
              className={"card"}
              style={{
                minWidth: "0",
                padding: "24px",
                display: "flex",
                flexDirection: "column-reverse",
                justifyContent: "space-between",
                gap: "20px",
              }}
            >
              <ReportShot name="attendance" alt={t("attendance.title")} />
              <div
                style={{ display: "flex", flexDirection: "column", gap: "10px" }}
              >
                <h3
                  style={{
                    margin: "0",
                    fontSize: "22px",
                    lineHeight: "1.4",
                  }}
                >
                  {t("attendance.title")}
                </h3>
                <p style={{ margin: "0", color: "var(--color-muted-foreground)", fontSize: "15px" }}>
                  {t("attendance.body")}
                </p>
              </div>
            </div>
            <div
              className={"card"}
              style={{
                minWidth: "0",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <ReportShot name="leave" alt={t("leave.title")} />
              <div
                style={{ display: "flex", flexDirection: "column", gap: "10px" }}
              >
                <h3
                  style={{
                    margin: "0",
                    fontSize: "22px",
                    lineHeight: "1.4",
                  }}
                >
                  {t("leave.title")}
                </h3>
                <p style={{ margin: "0", color: "var(--color-muted-foreground)", fontSize: "15px" }}>
                  {t("leave.body")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function Jcenter() {
  const t = useTranslations("JCenter");
  return (
    <main className="jcenter-page">
      <SiteHeader page="jcenter" />
      <JcenterHero />
      <JcenterOverview />
      <JcenterFeatures />
      <ContactBanner>{t("cta")}</ContactBanner>
    </main>
  );
}
