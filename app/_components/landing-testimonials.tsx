"use client";

import { RevealHeading } from "./reveal-heading";
import { useRef, useState } from "react";

const reviews = [
  {
    name: "Paweena wong",
    date: "2 กันยายน 2568",
    quote: "ใช้ง่ายมาก สะดวกขึ้นเยอะมาก",
    avatar: "https://play-lh.googleusercontent.com/a-/ALV-UjU3Z3tQtcd_r2yU15-Ci08zGbjryMo7gHt6d7P6Nv5mnwxyjmzE=s32-rw",
  },
  {
    name: "Sane Trikasem",
    date: "5 เมษายน 2569",
    quote: "ใช้ในหน้างานได้ดี",
    avatar: "https://play-lh.googleusercontent.com/a-/ALV-UjVrRj4DpeCsKz6jlp5BwMLHM5iB77AGv_pOSeoP98iOFEwR5Rm8dg=s32-rw",
  },
  {
    name: "มะยูตี สุหลง",
    date: "27 ธันวาคม 2568",
    quote: "ใช้ดีมากครับ",
    avatar: "https://play-lh.googleusercontent.com/a/ACg8ocIae_8a5qUqTM_QBDEvUy9i-ndtWM0wcbw6JLhRRKPDJZxhDg=s32-rw-mo",
  },
  {
    name: "met not",
    date: "6 พฤศจิกายน 2569",
    quote: "ส่งงานดีมากค่ะ",
    avatar: "https://play-lh.googleusercontent.com/a/ACg8ocLZbc_U4wuPWTytu-ycvp-JFIez1ktkGibpBzK1OYr4VbK6xg=s32-rw-mo",
  },
  {
    name: "Chatchawal Seemuang",
    date: "27 พฤษภาคม 2569",
    quote: "ใช้งานดีครับ",
    avatar: "https://play-lh.googleusercontent.com/a-/ALV-UjVKPAQ82-AzFxo7lJqr_Wd3iwHbpU98bObTxebW28bkMAzZrEKA=s32-rw",
  },
  {
    name: "Goodjob Opoje",
    date: "9 พฤษภาคม 2569",
    quote: "ใช้งานดีเยี่ยม",
    avatar: "https://play-lh.googleusercontent.com/a/ACg8ocL1_23CQoWtIPZvSxHfHE5aT6a7Nmh0VDREr6uaztKAe8HDPA=s32-rw-mo",
  },
];

export function LandingTestimonials() {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  function moveReviews(direction: -1 | 1) {
    const carousel = track.current;
    if (!carousel) return;
    carousel.scrollBy({ left: direction * carousel.clientWidth });
  }

  return (
    <section className="testimonials-section" aria-labelledby="testimonials-title">
      <RevealHeading id="testimonials-title">เสียงจากผู้ใช้งานจริง</RevealHeading>
      <div
        className="testimonials-track"
        id="testimonial-slides"
        ref={track}
        role="region"
        aria-label="รีวิวจาก Google Play"
        tabIndex={0}
        onScroll={(event) => {
          const carousel = event.currentTarget;
          const start = carousel.scrollLeft <= 1;
          const end = carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth - 1;
          setEdges((previous) => previous.start === start && previous.end === end ? previous : { start, end });
        }}
      >
        {reviews.map((review) => (
          <figure className="card testimonial-card" key={review.name}>
            <span className="testimonial-quote-mark" aria-hidden="true">❝</span>
            <blockquote>“{review.quote}”</blockquote>
            <figcaption>
              <span className="testimonial-avatar" aria-hidden="true">
                {review.name.slice(0, 1)}
                <img src={review.avatar} alt="" width={48} height={48} loading="lazy" referrerPolicy="no-referrer" onError={(event) => { event.currentTarget.hidden = true; }} />
              </span>
              <strong>{review.name}</strong>
              <span>{review.date} · Google Play</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="testimonials-controls" role="group" aria-label="เลื่อนรีวิว">
        <button type="button" aria-label="รีวิวก่อนหน้า" aria-controls="testimonial-slides" disabled={edges.start} onClick={() => moveReviews(-1)}>←</button>
        <button type="button" aria-label="รีวิวถัดไป" aria-controls="testimonial-slides" disabled={edges.end} onClick={() => moveReviews(1)}>→</button>
      </div>
      <a className="testimonials-source" href="https://play.google.com/store/apps/details?id=com.yoursolution.jguard" target="_blank" rel="noopener noreferrer">ดูรีวิวทั้งหมดบน Google Play <span aria-hidden="true">↗</span></a>
    </section>
  );
}
