"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { company } from "./company-info";

export function LineLink() {
  const t = useTranslations("Contact");
  const [status, setStatus] = useState<"copied" | "copyFailed" | null>(null);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copyLineId() {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(company.lineId);
      setStatus("copied");
    } catch {
      setStatus("copyFailed");
    }
    timer.current = window.setTimeout(() => setStatus(null), 3000);
  }

  return (
    <>
      <button type="button" className="privacy-trigger" onClick={copyLineId}
        aria-label={t("copyLine", { id: company.lineId })} title={t("copyLine", { id: company.lineId })}>
        {company.lineId}
      </button>
      <small role="status">{status && <> · {t(status)}</>}</small>
    </>
  );
}
