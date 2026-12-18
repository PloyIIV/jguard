"use client";

import { useEffect, useRef } from "react";
import type { ComponentPropsWithoutRef } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";

const wordBreak = "\u200b";
const thaiSegmenter = typeof Intl.Segmenter === "function"
  ? new Intl.Segmenter("th", { granularity: "word" })
  : undefined;
const wordSplitOptions = thaiSegmenter && {
  wordDelimiter: wordBreak,
  prepareText: (text: string) => Array.from(
    thaiSegmenter.segment(text),
    ({ segment }) => segment,
  ).join(wordBreak),
};

function observeCards(section: HTMLElement, revealed: WeakSet<Element>) {
  const isOverview = section.matches(".landing-overview");
  const revealText = !section.matches(".jcenter-page section, .bf-root, .testimonials-section, .faq-section");
  const textDuration = isOverview ? 1.5 : 5;

  const active = new Set<() => void>();
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const target = entry.target;
      observer.unobserve(target);
      revealed.add(target);

      // Reveal both copies of the marquee together so its loop stays seamless.
      const cards = target.matches(".testimonials-window")
        ? target.querySelectorAll(".testimonial-card")
        : [target];

      for (const card of cards) {
        const animation = card.animate(
          [
            { transform: `translateY(${isOverview ? 32 : 16}px)`, opacity: 0 },
            { transform: "translateY(0)", opacity: 1 },
          ],
          { duration: isOverview ? 1200 : 480, easing: "cubic-bezier(0.23, 1, 0.32, 1)" },
        );
        let split: SplitText | undefined;
        const cleanup = () => {
          split?.revert();
          animation.cancel();
        };
        active.add(cleanup);
        animation.onfinish = () => {
          if (!split?.isSplit) active.delete(cleanup);
        };
        if (!revealText) {
          continue;
        }

        const text = card.querySelectorAll("h3, p");
        split = SplitText.create(text, {
          type: isOverview ? "words" : "lines",
          tag: "span",
          autoSplit: true,
          ...wordSplitOptions,
          onSplit(parts) {
            const elements = isOverview ? parts.words : parts.lines;
            if (!isOverview) gsap.set(elements, { display: "block" });
            return gsap.fromTo(elements, {
              opacity: 0,
              ...(isOverview && { filter: "blur(4px)" }),
            }, {
              opacity: 1,
              ...(isOverview && { filter: "blur(0px)" }),
              duration: elements.length > 1 ? 0.4 : textDuration,
              stagger: { amount: textDuration - 0.4 },
              ease: "power3.out",
              onComplete: () => {
                parts.revert();
                if (animation.playState === "finished") active.delete(cleanup);
              },
            });
          },
        });
      }
    }
  }, { threshold: 0.12 });

  const targets = section.querySelectorAll(
    ".card:not(.testimonial-card), .bf-root article, .faq-contact, .testimonials-window",
  );
  for (const target of targets) {
    if (!revealed.has(target)) observer.observe(target);
  }

  return () => {
    observer.disconnect();
    for (const cleanup of active) cleanup();
  };
}

type RevealHeadingProps = ComponentPropsWithoutRef<"h2"> & { revealLines?: boolean };

export function RevealHeading({ children, revealLines = true, ...props }: RevealHeadingProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const heading = headingRef.current;
    if (!heading || !("IntersectionObserver" in window)) return;

    gsap.registerPlugin(SplitText);
    const media = gsap.matchMedia();
    const section = heading.closest("section");
    const revealedCards = new WeakSet<Element>();
    let sectionRevealed = false;
    let revealed = false;

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const stopCards = section && observeCards(section, revealedCards);
      let sectionAnimation: Animation | undefined;
      const sectionObserver = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting || !section) return;
        sectionObserver.disconnect();
        sectionRevealed = true;
        sectionAnimation = section.animate(
          [
            { transform: "translateY(20px)", opacity: 0.75 },
            { transform: "translateY(0)", opacity: 1 },
          ],
          { duration: 480, easing: "cubic-bezier(0.23, 1, 0.32, 1)" },
        );
      }, { rootMargin: "0px 0px -48px 0px" });

      // Prepare only headings below the viewport so already visible text never flashes away.
      const prepareHeading = revealLines && !revealed
        && heading.getBoundingClientRect().top >= document.documentElement.clientHeight;
      const originalOpacity = heading.style.opacity;
      let split: SplitText | undefined;
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        revealed = true;
        heading.style.opacity = originalOpacity;

        split = SplitText.create(heading, {
          type: "lines",
          tag: "span",
          mask: "lines",
          autoSplit: true,
          ...wordSplitOptions,
          onSplit(lines) {
            gsap.set([...lines.lines, ...lines.masks], { display: "block" });
            return gsap.from(lines.lines, {
              yPercent: 100,
              opacity: 0,
              duration: lines.lines.length > 1 ? 0.4 : 0.5,
              stagger: { amount: 0.1 },
              ease: "power3.out",
              onComplete: () => lines.revert(),
            });
          },
        });
      }, { threshold: 0.15 });

      if (section && !sectionRevealed) sectionObserver.observe(section);
      if (prepareHeading) {
        heading.style.opacity = "0";
        observer.observe(heading);
      }
      return () => {
        stopCards?.();
        sectionObserver.disconnect();
        sectionAnimation?.cancel();
        observer.disconnect();
        split?.revert();
        if (prepareHeading) heading.style.opacity = originalOpacity;
      };
    });

    return () => media.revert();
  }, [revealLines]);

  return <h2 ref={headingRef} {...props}>{children}</h2>;
}
