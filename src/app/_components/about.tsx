import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { RevealHeading } from "./reveal-heading";
import { SiteHeader } from "./site-header";
import { AboutStory } from "./about-story";
import { AboutMission } from "./about-mission";

export function AboutHero() {
  const t = useTranslations("About");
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
                letterSpacing: "-.01em",
                textWrap: "balance",
                maxWidth: "880px",
              }}
            >
              {t("title")}
            </h1>
            <p
              style={{
                margin: "0",
                fontSize: "18px",
                color: "var(--color-muted-foreground)",
                maxWidth: "680px",
                textWrap: "pretty",
              }}
            >
              {t("description")}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export function AboutVision() {
  const t = useTranslations("About");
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
          <RevealHeading
            style={{
              position: "relative",
              margin: "0",
              fontSize: "44px",
              lineHeight: "1.25",
              letterSpacing: "-.01em",
            }}
          >
            {t("vision")}
          </RevealHeading>
          <p
            style={{
              position: "relative",
              margin: "0",
              fontSize: "24px",
              lineHeight: "1.6",
              color: "var(--color-copy)",
              maxWidth: "820px",
              textWrap: "balance",
            }}
          >
            {t("visionDetails")}
          </p>
        </div>
      </section>
    </>
  );
}

export function AboutContact() {
  const t = useTranslations("About");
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
          className="contact-banner"
          style={{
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
            <RevealHeading
              style={{
                margin: "0",
                fontSize: "40px",
                lineHeight: "1.3",
                textWrap: "balance",
              }}
            >
              {t("cta")}
            </RevealHeading>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
              <Link className={"btn-d"} href={"/contact"}>
                {t("contact")}
                <svg
                  className={"ico"}
                  style={{ width: "18px", height: "18px" }}
                  viewBox={"0 0 24 24"}
                  aria-hidden={"true"}
                >
                  <path d={"M7 17 17 7M8 7h9v9"}></path>
                </svg>
              </Link>
              <Link className={"btn-d"} href={"/"}>
                {t("app")}
                <svg
                  className={"ico"}
                  style={{ width: "18px", height: "18px" }}
                  viewBox={"0 0 24 24"}
                  aria-hidden={"true"}
                >
                  <path d={"M7 17 17 7M8 7h9v9"}></path>
                </svg>
              </Link>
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
