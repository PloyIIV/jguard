"use client";

import { useEffect, useRef } from "react";
import type { ComponentPropsWithoutRef } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";

const wordBreak = "\u200b";

export function RevealHeading({ children, ...props }: ComponentPropsWithoutRef<"h2">) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const heading = headingRef.current;
    if (!heading || !("IntersectionObserver" in window)) return;

    gsap.registerPlugin(SplitText);
    const media = gsap.matchMedia();
    let revealed = false;

    media.add("(prefers-reduced-motion: no-preference)", () => {
      if (revealed) return;

      let split: SplitText | undefined;
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        revealed = true;

        // Thai words can wrap without spaces, so provide those break points to SplitText.
        const segmenter = typeof Intl.Segmenter === "function"
          ? new Intl.Segmenter("th", { granularity: "word" })
          : undefined;

        split = SplitText.create(heading, {
          type: "lines",
          tag: "span",
          mask: "lines",
          autoSplit: true,
          ...(segmenter && {
            wordDelimiter: wordBreak,
            prepareText: (text: string) => Array.from(
              segmenter.segment(text),
              ({ segment }) => segment,
            ).join(wordBreak),
          }),
          onSplit(lines) {
            return gsap.from(lines.lines, {
              yPercent: 100,
              opacity: 0,
              duration: 0.6,
              delay: 0.2,
              stagger: 0.1,
              ease: "power3.out",
              onComplete: () => lines.revert(),
            });
          },
        });
      }, { threshold: 0.15 });

      observer.observe(heading);
      return () => {
        observer.disconnect();
        split?.revert();
      };
    });

    return () => media.revert();
  }, []);

  return <h2 ref={headingRef} {...props}>{children}</h2>;
}
