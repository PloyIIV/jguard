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
