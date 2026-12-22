import { StoreRating } from "./download-section";
import { useTranslations } from "next-intl";
import type { CSSProperties } from 'react';

// Coordinates in the blueprint viewBox. The three branches join the avenue at different points.
const viewBox = [1314, 817];
const gate = [570, 635];
const stops = [
  { position: [551, 511], junction: [751, 547], arrival: 0.30 },
  { position: [1008, 574], junction: [795, 525], arrival: 0.61 },
  { position: [959, 404], junction: [1001, 418], arrival: 0.93 },
];
const checkpoints = [{ position: gate, arrival: 0 }, ...stops];
// Percentages resolve against the SVG viewBox, not the comet's rendered bounds.
// This keeps the route in the same coordinate system as the map at every size.
const patrolPosition = ([x, y]: number[]) =>
  `${x / viewBox[0] * 100}% ${y / viewBox[1] * 100}%`;

const patrolPositions = {
  '--patrol-gate': patrolPosition(gate),
  ...Object.fromEntries(stops.flatMap(({ position, junction }, index) => [
    [`--patrol-stop-${index + 1}`, patrolPosition(position)],
    [`--patrol-junction-${index + 1}`, patrolPosition(junction)],
  ])),
} as CSSProperties;

// Delayed samples follow the same road as the head, including the tight turns.
const trail = Array.from({ length: 20 }, (_, i) => (i + 1) / 20);

function PatrolComet() {
  return (
    <g
      className="patrol-comet"
      style={patrolPositions}
    >
      {trail.map((age) => (
        <ellipse
          key={age}
          className="patrol-trail"
          rx="13"
          ry={6 - 5 * age}
          fill="url(#patrol-white)"
          fillOpacity={(1 - age) * .65}
          style={{ animationDelay: `calc(var(--patrol-cycle) * ${age * .055})` }}
        />
      ))}
      <circle className="patrol-light" r="15" fill="url(#patrol-white)" />
    </g>
  );
}

function PatrolArtwork() {
  return (
    <svg
      className="landing-hero-artwork"
      viewBox={`0 0 ${viewBox.join(" ")}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        {/* Native SVG masks avoid browser-specific CSS mask compositing on SVG images. */}
        <linearGradient id="patrol-dark-fade-x">
          <stop offset=".006" stopColor="white" stopOpacity="0" />
          <stop offset=".20" stopColor="white" />
          <stop offset=".975" stopColor="white" />
          <stop offset=".994" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="patrol-dark-fade-y" x2="0%" y2="100%">
          <stop offset=".006" stopColor="white" stopOpacity="0" />
          <stop offset=".09" stopColor="white" />
          <stop offset=".94" stopColor="white" />
          <stop offset=".994" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="patrol-light-fade-x">
          <stop offset=".006" stopColor="white" stopOpacity="0" />
          <stop offset=".02" stopColor="white" />
          <stop offset=".975" stopColor="white" />
          <stop offset=".994" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="patrol-light-fade-y" x2="0%" y2="100%">
          <stop offset=".006" stopColor="white" stopOpacity="0" />
          <stop offset=".12" stopColor="white" />
          <stop offset=".94" stopColor="white" />
          <stop offset=".994" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <mask id="patrol-dark-mask-x" maskUnits="userSpaceOnUse" x=".5" y="1" width="1314" height="817">
          <rect x=".5" y="1" width="1314" height="817" fill="url(#patrol-dark-fade-x)" />
        </mask>
        <mask id="patrol-dark-mask-y" maskUnits="userSpaceOnUse" x=".5" y="1" width="1314" height="817">
          <rect x=".5" y="1" width="1314" height="817" fill="url(#patrol-dark-fade-y)" />
        </mask>
        <mask id="patrol-light-mask-x" maskUnits="userSpaceOnUse" x="254" y="23" width="1036" height="753">
          <rect x="254" y="23" width="1036" height="753" fill="url(#patrol-light-fade-x)" />
        </mask>
        <mask id="patrol-light-mask-y" maskUnits="userSpaceOnUse" x="254" y="23" width="1036" height="753">
          <rect x="254" y="23" width="1036" height="753" fill="url(#patrol-light-fade-y)" />
        </mask>
        {/* Hide the moving light as it passes under the canopy and guard booth. */}
        <clipPath id="patrol-street">
          <path clipRule="evenodd" d="M0 0H1314V817H0Z M479 548L511 535L696 569L690 610L618 610V580L479 553Z" />
        </clipPath>
        <linearGradient id="pin-orange" x2="0%" y2="100%">
          <stop stopColor="#ffa408" />
          <stop offset=".65" stopColor="#f80" />
          <stop offset="1" stopColor="#ffa426" />
        </linearGradient>
        <g id="patrol-marker">
          <path fill="url(#pin-orange)" d="M0 -3C-5 -12 -22 -22 -22 -36a22 22 0 1 1 44 0C22 -22 5 -12 0 -3Z" />
          <path d="M-17 -41Q-13 -53 -1 -54" stroke="white" strokeWidth="1.4" strokeLinecap="round" fill="none" />
        </g>
        <radialGradient id="patrol-white">
          <stop offset=".34" stopColor="#fff" />
          <stop offset=".5" stopColor="#fff9ed" stopOpacity=".9" />
          <stop offset=".72" stopColor="#ffd493" stopOpacity=".26" />
          <stop offset="1" stopColor="#ffb554" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g>
        <g className="patrol-map-dark" mask="url(#patrol-dark-mask-y)">
          <image href="/assets/patrol/blueprint-dark.webp" x=".5" y="1" width="1314" height="817" mask="url(#patrol-dark-mask-x)" />
        </g>
        <g className="patrol-map-light" mask="url(#patrol-light-mask-y)">
          <image href="/assets/patrol/blueprint-light.webp" x="254" y="23" width="1036" height="753" mask="url(#patrol-light-mask-x)" />
        </g>
      </g>
      <g clipPath="url(#patrol-street)">
        <PatrolComet />
      </g>
      {checkpoints.map(({ position: [x, y], arrival }, index) => (
        <g
          key={x}
          transform={`translate(${x} ${y})`}
          style={{ '--arrival': `calc(var(--patrol-cycle) * ${arrival})` } as CSSProperties}
        >
          <ellipse className="patrol-radar" rx="48" ry="20" />
          <ellipse className="patrol-radar patrol-radar-echo" rx="42" ry="17" />
          <g className="patrol-pin" fill="white">
            <use href="#patrol-marker" />
            {index === 0 ? (
              <path d="M0 -48Q5 -44 10 -45V-34Q10 -30 0 -24Q-10 -30 -10 -34V-45Q-5 -44 0 -48Z"
                fill="none" stroke="white" strokeWidth="2.5" strokeLinejoin="round" />
            ) : (
              <text y="-28" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="29" fontWeight="600">
                {index}
              </text>
            )}
          </g>
        </g>
      ))}
    </svg>
  );
}

export function LandingHero() {
  const t = useTranslations("Hero");
  return (
    <section className="landing-hero">
      <div className="landing-hero-inner">
        <h1>
          {t("title")} <span>{t("teams")}</span>
        </h1>
        <p>{t("description")}</p>
        <div className="landing-hero-actions">
          <a className="landing-hero-download" href="#download" target="_blank" rel="noopener noreferrer">
            {t("download")}
            <svg width="1.15em" height="1.15em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M9 2h6v7h5l-8 8-8-8h5zM2 16h3v3h14v-3h3v6H2z" />
            </svg>
          </a>
          <div className="hero-feature-group">
            <a className="landing-hero-features" href="#features">
              <span className="hero-features-label">
                {t("features")}
                <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </span>
            </a>
            <StoreRating compact />
          </div>
        </div>
      </div>
      <PatrolArtwork />
    </section>
  );
}
