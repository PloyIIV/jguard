import { LineLink } from "./line-link";
import { company } from "./company-info";
import { PrivacyModal } from "./privacy-modal";
import type { Locale } from "@/i18n/routing";

export async function PrivacyDialog({ locale }: { locale: Locale }) {
  const policy = locale === "th"
    ? (await import("../../../messages/pdpa_th.json")).default
    : (await import("../../../messages/pdpa_en.json")).default;

  return (
    <PrivacyModal>
      <form method="dialog" className="privacy-header">
        <h2 id="privacy-title">{policy.sections[0].title}</h2>
        <button type="submit" aria-label={locale === "th" ? "ปิด" : "Close"}>×</button>
      </form>
      <div className="privacy-body">
        {policy.sections.map(({ title, blocks }, index) => (
          <div key={title}>
            {index > 0 && <h3>{title}</h3>}
            {blocks.map((block, i) => "text" in block ? (
              <p key={i}>{block.text}</p>
            ) : (
              <ul key={i}>
                {block.bullets.map((item, j) => (
                  <li key={j}>
                    {item === `LINE ID: ${company.lineId}` ? <>LINE ID: <LineLink /></> : item}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        ))}
      </div>
    </PrivacyModal>
  );
}
