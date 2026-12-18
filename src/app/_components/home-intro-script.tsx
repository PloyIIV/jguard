'use client';

import { useSyncExternalStore } from "react";
import type { Locale } from "@/i18n/routing";

const homeIntroScript = (locale: Locale) => `
(() => {
  try {
    const key = "jguard:visited";
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
  } catch {
    return;
  }

  if (location.pathname !== "/${locale}" || location.hash ||
      matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const root = document.documentElement;
  root.dataset.homeIntro = "visible";

  const introTimer = setTimeout(() => {
    root.dataset.homeIntro = "leaving";
    setTimeout(() => delete root.dataset.homeIntro, 180);
  }, 1000);
  window.addEventListener("pagehide", () => {
    clearTimeout(introTimer);
    delete root.dataset.homeIntro;
  }, { once: true });
})();
`;

const subscribe = () => () => {};
const clientSnapshot = () => false;
const serverSnapshot = () => true;

export function HomeIntroScript({ locale }: { locale: Locale }) {
  // Keep the pre-paint script for initial HTML and hydration only.
  // Changing locale remounts this layout without loading a new document.
  const initialDocument = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
  if (!initialDocument) return null;

  return <script dangerouslySetInnerHTML={{ __html: homeIntroScript(locale) }} />;
}
