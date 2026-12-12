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
