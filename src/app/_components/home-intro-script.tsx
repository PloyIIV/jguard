'use client';

import { useLayoutEffect, useSyncExternalStore } from "react";
import { applyTheme, resolveTheme, THEME_STORAGE_KEY } from "./theme";
import type { Locale } from "@/i18n/routing";

const homeIntroScript = (locale: Locale) => `
(() => {
  // Apply the same theme as SiteHeader before first paint on every route.
  const root = document.documentElement;
  let dark = matchMedia("(prefers-color-scheme: dark)").matches;
  try {
    const saved = localStorage.getItem("${THEME_STORAGE_KEY}");
    if (saved === "light" || saved === "dark") dark = saved === "dark";
  } catch {
    // Use the system preference if storage is unavailable.
  }
  root.classList.toggle("dark", dark);

  try {
    const key = "jguard:visited";
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
  } catch {
    return;
  }

  if (location.pathname !== "/${locale}" || location.hash ||
      matchMedia("(prefers-reduced-motion: reduce)").matches) return;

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
  // The locale segment owns <html>, so React can clear its attributes when
  // replacing that layout. Restore the saved theme after DOM mutations but
  // before paint, including when the destination is still showing a skeleton.
  useLayoutEffect(() => {
    applyTheme(resolveTheme());
  }, [locale]);

  // Keep the pre-paint script for initial HTML and hydration only.
  // Changing locale remounts this layout without loading a new document.
  const initialDocument = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
  if (!initialDocument) return null;

  return <script dangerouslySetInnerHTML={{ __html: homeIntroScript(locale) }} />;
}
