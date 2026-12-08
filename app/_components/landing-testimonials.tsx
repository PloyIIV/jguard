const reviews = [
  { name: "Paweena wong", date: "2 กันยายน 2568", quote: "ใช้ง่ายมาก สะดวกขึ้นเยอะมาก" },
  { name: "Sane Trikasem", date: "5 เมษายน 2569", quote: "ใช้ในหน้างานได้ดี" },
  { name: "มะยูตี สุหลง", date: "27 ธันวาคม 2568", quote: "ใช้ดีมากครับ" },
];

export function LandingTestimonials() {
  return (
    <section className="testimonials-section" aria-labelledby="testimonials-title">
      <h2 id="testimonials-title">เสียงจากผู้ใช้งานจริง</h2>
      <div className="testimonials-grid">
        {reviews.map((review) => (
          <figure className="card testimonial-card" key={review.name}>
            <div className="testimonial-stars" aria-label="5 จาก 5 ดาว">★★★★★</div>
            <blockquote>“{review.quote}”</blockquote>
            <figcaption><strong>{review.name}</strong><span>{review.date} · Google Play</span></figcaption>
          </figure>
        ))}
      </div>
      <a className="testimonials-source" href="https://play.google.com/store/apps/details?id=com.yoursolution.jguard" target="_blank" rel="noopener noreferrer">ดูรีวิวทั้งหมดบน Google Play <span aria-hidden="true">↗</span></a>
    </section>
  );
}
