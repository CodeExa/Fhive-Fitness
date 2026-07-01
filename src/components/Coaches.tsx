"use client";

import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

export default function Coaches() {
  return (
    <section className="coach">
      <div className="wrap coach-grid">
        <ScrollReveal className="coach-figure">
          <Image
            src="/images/trainer-flex.png"
            alt="Fhive Fitness strength trainer"
            width={480}
            height={560}
            className="w-full h-auto object-cover rounded-[2px]"
          />
        </ScrollReveal>

        <ScrollReveal>
          <div className="eyebrow">Coaching</div>
          <h2>Trainers who correct, not just count reps</h2>
          <p>
            Form breaks down before motivation does. Our coaches are on the floor with you &mdash; fixing posture, adjusting load, and making sure every rep actually earns its place.
          </p>
          <p>
            Whether you&apos;ve never touched a gym before or you&apos;ve trained for years, you&apos;re coached at your level, not a generic one.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
