import { useTranslations } from "next-intl";
import { RevealHeading } from "./reveal-heading";
import Image from 'next/image';

export function AboutStory() {
  const t = useTranslations("About");
  return (
    <section id="story" className="about-story">
      <Image className="about-story-photo" src="/assets/office-background.jpg" width={639} height={360} alt={t("photo")} sizes="(max-width: 800px) 100vw, 1136px" />
      <div className="about-story-content">
        <RevealHeading>{t("story")}</RevealHeading>
        <div>
          <p>{t("founding")}</p>
          <p>{t("problem")}</p>
          <p>{t("solution")}</p>
        </div>
      </div>
    </section>
  );
}
