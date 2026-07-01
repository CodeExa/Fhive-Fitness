"use client";

import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

export default function About() {
  return (
    <section className="about" id="about">
      <div className="wrap about-grid">
        <ScrollReveal>
          <div className="eyebrow">About Fhive</div>
          <h2>Built on the right environment, and the right people.</h2>
          <p>
            Most people don&apos;t quit training because of a bad plan. They quit because the space doesn&apos;t feel right and nobody&apos;s watching their form. Fhive was built to fix both.
          </p>
          <p>
            Every session here is backed by trainers who correct your technique in real time, a floor that&apos;s kept clean and fully stocked, and a community that makes two weeks in feel like two years in.
          </p>
          <div className="stat-row">
            <div className="stat">
              <b>5.0</b>
              <span>Average rating</span>
            </div>
            <div className="stat">
              <b>1:1</b>
              <span>Form coaching</span>
            </div>
            <div className="stat">
              <b>Free</b>
              <span>Diet guidance</span>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal className="about-figure">
          <Image
            src="/images/entrance-wall.png"
            alt="Fhive Fitness entrance lobby"
            width={520}
            height={580}
            className="w-full h-auto object-cover rounded-[2px]"
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
