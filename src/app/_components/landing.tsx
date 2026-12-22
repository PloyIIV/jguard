import { PrivacyTrigger } from "./privacy-trigger";
import { useTranslations } from "next-intl";
import { RevealHeading } from "./reveal-heading";
import { BentoFeatures } from "@/components/ui/animated-bento-features";
import { LandingTestimonials } from "./landing-testimonials";
import { LandingFaq } from "./landing-faq";
import { SiteHeader } from "./site-header";
import { DownloadSection } from "./download-section";
import { LandingHero } from "./landing-hero";

export function LandingAppOverview() {
  const t = useTranslations("Overview");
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
          {t("title")}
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
                color: "var(--color-copy)",
                textWrap: "pretty",
              }}
            >
              {t("description")}
            </p>
            <p
              style={{
                margin: "0",
                fontSize: "18px",
                color: "var(--color-muted-foreground)",
                textWrap: "pretty",
              }}
            >
              {t("details")}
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
              alt={t("logo")}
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
  const t = useTranslations("Features");
  return (
    <BentoFeatures
      id="features"
      heading={t("heading")}
      accent="#ffa20b"
      logo={<img src="/assets/c2ca6c203f732197.png" alt="" width="44" height="44" style={{ borderRadius: 10 }} />}
      attendanceLabels={[t("attendance.clockIn"), t("attendance.clockOut"), t("attendance.leave")]}
      liveLabel={t("liveLabel")}
      actionLabel={t("actionLabel")}
      privacyLabels={[t("assets.collection"), t("assets.use"), t("assets.storage")]}
      flowLabels={[t("steps.attendance"), t("steps.leave"), t("steps.reports"), t("steps.patrol"), t("steps.visitors")]}
      fontFamily="inherit"
      features={{
        connect: { title: t("connect.title"), description: t("connect.description") },
        performance: { title: t("performance.title"), description: t("performance.description") },
        action: { title: t("action.title"), description: t("action.description") },
        assets: {
          title: t("assets.title"),
          description: t.rich("assets.description", {
            policy: (text) => <PrivacyTrigger className="bf-policy">{text}</PrivacyTrigger>,
          }),
        },
        flow: { title: t("flow.title"), description: t("flow.description") },
      }}
    />
  );
}

export function Landing() {
  return (
    <main className="landing-page">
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
