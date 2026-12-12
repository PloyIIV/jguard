const homeIntroScript = `
(() => {
  try {
    const key = "jguard:visited";
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
  } catch {
    return;
  }

  if (location.pathname !== "/" || location.hash ||
      matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const root = document.documentElement;
  const started = performance.now();
  root.dataset.homeIntro = "visible";

  let deadline;
  function dismiss() {
    if (root.dataset.homeIntro !== "visible") return;
    clearTimeout(deadline);
    root.dataset.homeIntro = "leaving";
    setTimeout(() => delete root.dataset.homeIntro, 180);
  }

  deadline = setTimeout(dismiss, 800);
  document.addEventListener("DOMContentLoaded", () => {
    setTimeout(dismiss, Math.max(0, 300 - (performance.now() - started)));
  }, { once: true });
  window.addEventListener("pagehide", () => {
    clearTimeout(deadline);
    delete root.dataset.homeIntro;
  }, { once: true });
})();
`;

export function HomeIntroScript() {
  return <script dangerouslySetInnerHTML={{ __html: homeIntroScript }} />;
}

export function HomeLoadingMark() {
  return (
    <span className="home-loading-mark" aria-hidden="true">
      <img src="/assets/c2ca6c203f732197.png" alt="" width={48} height={48} />
      <span>JGUARD</span>
    </span>
  );
}

export function HomeIntro() {
  return (
    <div className="home-intro" aria-hidden="true">
      <HomeLoadingMark />
    </div>
  );
}
