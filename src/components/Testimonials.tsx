"use client";

import ScrollReveal from "./ScrollReveal";
import TiltCard from "./TiltCard";

interface TestimonialItem {
  stars: string;
  quote: string;
  name: string;
  role: string;
}

const reviewsList: TestimonialItem[] = [
  {
    stars: "★★★★★",
    quote: '"Never been to a gym before this. Within two weeks I already felt comfortable and motivated &mdash; the environment and the trainers made the difference."',
    name: "Muktanjali K.",
    role: "Member",
  },
  {
    stars: "★★★★★",
    quote: '"Great equipment, and the trainers genuinely help correct your form. Flexible plans, plus a free diet and workout plan included."',
    name: "Vansh P.",
    role: "Member",
  },
  {
    stars: "★★★★★",
    quote: '"Clean, well-maintained, and fully equipped. The trainers guide you properly based on your goals. Overall atmosphere is genuinely motivating."',
    name: "Anuja D.",
    role: "Member",
  },
];

export default function Testimonials() {
  return (
    <section className="testi" id="reviews">
      <div className="wrap">
        <ScrollReveal>
          <div className="sec-head">
            <div className="eyebrow" style={{ justifyContent: "center" }}>
              Reviews
            </div>
            <h2>What the hive is saying</h2>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="testi-grid">
            {reviewsList.map((rev, index) => (
              <div key={index} className="h-full">
                <TiltCard className="h-full">
                  <div className="testi-card">
                    <div className="stars">{rev.stars}</div>
                    <p dangerouslySetInnerHTML={{ __html: rev.quote }} />
                    <div className="testi-name">{rev.name}</div>
                    <div className="testi-role">{rev.role}</div>
                  </div>
                </TiltCard>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
