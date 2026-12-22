"use client";

import { useTranslations } from "next-intl";
import { RevealHeading } from "./reveal-heading";

const reviews = [
  {
    name: "Paweena wong",
    id: "paweena",
    avatar: "https://play-lh.googleusercontent.com/a-/ALV-UjU3Z3tQtcd_r2yU15-Ci08zGbjryMo7gHt6d7P6Nv5mnwxyjmzE=s32-rw",
  },
  {
    name: "Sane Trikasem",
    id: "sane",
    avatar: "https://play-lh.googleusercontent.com/a-/ALV-UjVrRj4DpeCsKz6jlp5BwMLHM5iB77AGv_pOSeoP98iOFEwR5Rm8dg=s32-rw",
  },
  {
    name: "มะยูตี สุหลง",
    id: "mayuti",
    avatar: "https://play-lh.googleusercontent.com/a/ACg8ocIae_8a5qUqTM_QBDEvUy9i-ndtWM0wcbw6JLhRRKPDJZxhDg=s32-rw-mo",
  },
  {
    name: "met not",
    id: "met",
    avatar: "https://play-lh.googleusercontent.com/a/ACg8ocLZbc_U4wuPWTytu-ycvp-JFIez1ktkGibpBzK1OYr4VbK6xg=s32-rw-mo",
  },
  {
    name: "Chatchawal Seemuang",
    id: "chatchawal",
    avatar: "https://play-lh.googleusercontent.com/a-/ALV-UjVKPAQ82-AzFxo7lJqr_Wd3iwHbpU98bObTxebW28bkMAzZrEKA=s32-rw",
  },
  {
    name: "Goodjob Opoje",
    id: "goodjob",
    avatar: "https://play-lh.googleusercontent.com/a/ACg8ocL1_23CQoWtIPZvSxHfHE5aT6a7Nmh0VDREr6uaztKAe8HDPA=s32-rw-mo",
  },
] as const;

function ReviewAvatar({ review }: { review: (typeof reviews)[number] }) {
  return (
    <span className="testimonial-avatar" aria-hidden="true">
          {review.name.slice(0, 1)}
          <img src={review.avatar} alt="" width={44} height={44} loading="lazy" referrerPolicy="no-referrer" onError={(event) => { event.currentTarget.hidden = true; }} />
        </span>
  );
}

export function ReviewerStack() {
  return (
    <span className="reviewer-stack" aria-hidden="true">
      {[reviews[0], reviews[1], reviews[4]].map(review => (
        <ReviewAvatar key={review.id} review={review} />
      ))}
    </span>
  );
}

function ReviewCards() {
  const t = useTranslations("Reviews");
  return reviews.map((review) => (
    <figure className="card testimonial-card" key={review.name}>
      <figcaption>
        <ReviewAvatar review={review} />
        <div>
          <strong>{review.name}</strong>
          <span>{t(`${review.id}.date`)} · Google Play</span>
        </div>
      </figcaption>
      <blockquote>“{t(`${review.id}.quote`)}”</blockquote>
    </figure>
  ));
}

export function LandingTestimonials() {
  const t = useTranslations("Reviews");
  return (
    <section className="testimonials-section" aria-labelledby="testimonials-title">
      <RevealHeading id="testimonials-title">{t("title")}</RevealHeading>
      <p className="testimonials-intro">{t("description")}</p>
      <div className="testimonials-window">
        <div className="testimonials-track">
          <div className="testimonials-group"><ReviewCards /></div>
          <div className="testimonials-group testimonials-copy" aria-hidden="true"><ReviewCards /></div>
        </div>
      </div>
      <div className="testimonials-actions">
        <a className="testimonials-source" href="https://play.google.com/store/apps/details?id=com.yoursolution.jguard" target="_blank" rel="noopener noreferrer">{t("all")} <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  );
}
