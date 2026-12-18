import { useTranslations } from "next-intl";
import { RevealHeading } from "./reveal-heading";

const missions = ["daily", "operations", "team", "development"] as const;

export function AboutMission() {
  const t = useTranslations("Mission");
  return (
    <section id="mission" className="about-mission">
      <RevealHeading>{t("title")}</RevealHeading>
      <div className="about-mission-list">
        {missions.map((mission) => (
          <article className="about-mission-row" key={mission}>
            <h3>{t(`${mission}.title`)}</h3>
            <p>{t(`${mission}.description`)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
