"use client";

import { RevealHeading } from "./reveal-heading";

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

function ReviewCards() {
  return reviews.map((review) => (
    <figure className="card testimonial-card" key={review.name}>
      <figcaption>
        <span className="testimonial-avatar" aria-hidden="true">
          {review.name.slice(0, 1)}
          <img src={review.avatar} alt="" width={44} height={44} loading="lazy" referrerPolicy="no-referrer" onError={(event) => { event.currentTarget.hidden = true; }} />
        </span>
        <div>
          <strong>{review.name}</strong>
          <span>{review.date} · Google Play</span>
        </div>
      </figcaption>
      <blockquote>“{review.quote}”</blockquote>
    </figure>
  ));
}

export function LandingTestimonials() {
  return (
    <section className="testimonials-section" aria-labelledby="testimonials-title">
      <RevealHeading id="testimonials-title">เสียงจากผู้ใช้งานจริง</RevealHeading>
      <p className="testimonials-intro">รีวิวจากผู้ใช้แอป JGUARD บน Google Play</p>
      <div className="testimonials-window">
        <div className="testimonials-track">
          <div className="testimonials-group"><ReviewCards /></div>
          <div className="testimonials-group testimonials-copy" aria-hidden="true"><ReviewCards /></div>
        </div>
      </div>
      <div className="testimonials-actions">
        <a className="testimonials-source" href="https://play.google.com/store/apps/details?id=com.yoursolution.jguard" target="_blank" rel="noopener noreferrer">ดูรีวิวทั้งหมดบน Google Play <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  );
}
