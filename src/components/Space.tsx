"use client";

import ScrollReveal from "./ScrollReveal";

export default function Space() {
  return (
    <section className="space">
      <div className="space-img">
        <div className="space-scrim" />
        <div className="space-caption">
          <ScrollReveal>
            <h2>A floor built for strength</h2>
            <p>Full racks &middot; free weights &middot; functional zone &middot; recovery corner</p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
