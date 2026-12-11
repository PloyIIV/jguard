export function HomeLoadingMark() {
  return (
    <div className="home-loading-indicator" aria-hidden="true">
      <span className="home-loading-mark">
        <img src="/assets/c2ca6c203f732197.png" alt="" width={48} height={48} />
        <span>JGUARD</span>
      </span>
      <div className="home-loading-track"><span className="home-loading-fill" /></div>
    </div>
  );
}

// The illustration and route share one SVG coordinate space so they crop together.
const patrolPath =
  'M 490 351 L 354 299 Q 333 291 352 275 L 411 239 Q 422 233 423 218 L 425 207 Q 427 198 444 193 L 485 176 Q 498 170 514 177 L 690 232 Q 731 246 712 267 L 636 321 Q 628 327 617 321 L 597 312 Q 587 307 575 315 L 515 351 Q 503 357 490 351 Z';

const checkpoints = [
  { x: 490, y: 351, label: '1', className: 'patrol-pin-one' },
  { x: 500, y: 174, label: '2', className: 'patrol-pin-two' },
  { x: 719, y: 254, label: '3', className: 'patrol-pin-three' },
];

function PatrolArtwork() {
  return (
    <svg
      className="landing-hero-artwork"
      viewBox="0 0 900 506"
      preserveAspectRatio="xMaxYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        {/* Render the grayscale details as light over the actual hero background.
            The raster's dark edge (luma 22/255 and below) becomes transparent. */}
        <filter id="jguard-patrol-map-tone" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="0 0 0 0 1
                                              0 0 0 0 1
                                              0 0 0 0 1
                                              0.2327 0.7827 0.0790 0 -0.0944" />
        </filter>
      </defs>
      <image
        href="/assets/jguard-patrol-hero.webp"
        width="900"
        height="506"
        filter="url(#jguard-patrol-map-tone)"
      />
      <g className="patrol-route-lines" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path className="patrol-route-glow" d={patrolPath} />
        <path className="patrol-route-base" d={patrolPath} />
        <path className="patrol-route-sweep" d={patrolPath} pathLength="100" />
      </g>
      {checkpoints.map(({ x, y, label, className }) => (
        <g key={label} transform={`translate(${x} ${y})`}>
          <g className={`patrol-pin ${className}`}>
            <ellipse className="patrol-pin-halo" rx="14" ry="6" />
            <ellipse className="patrol-pin-foot" rx="8" ry="3.5" />
            <path
              className="patrol-pin-body"
              d="M0 -4 C-4 -11 -13 -19 -13 -29 A13 13 0 0 1 13 -29 C13 -19 4 -11 0 -4Z"
            />
            <text className="patrol-pin-label" x="0" y="-24">{label}</text>
          </g>
        </g>
      ))}
    </svg>
  );
}

export function LandingHero() {
  return (
    <section className="landing-hero">
      <PatrolArtwork />
      <div className="landing-hero-inner">
        <div className="landing-hero-copy">
          <h1>
            เครื่องมือประจำวันของ <span>รปภ. สายตรวจ และแม่บ้าน</span>
          </h1>
          <p>จัดการงาน ตรวจสอบเหตุการณ์ และออกรายงาน ครบในแอพเดียว ด้วยเทคโนโลยีที่ทันสมัยและมีความปลอดภัยสูงสุด</p>
          <div className="landing-hero-actions">
            <a className="landing-hero-download" href="#download">
              ดาวน์โหลดเลย <span className="landing-hero-download-icon" aria-hidden="true" />
            </a>
            <a className="landing-hero-features" href="#features">ดูฟีเจอร์</a>
          </div>
        </div>
        <div className="landing-hero-patrol-spacer" aria-hidden="true" />
      </div>
    </section>
  );
}
