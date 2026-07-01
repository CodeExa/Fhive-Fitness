"use client";

import ScrollReveal from "./ScrollReveal";
import TiltCard from "./TiltCard";

export default function Membership() {
  return (
    <section className="membership" id="membership">
      <div className="wrap">
        <ScrollReveal>
          <div className="sec-head">
            <div className="eyebrow" style={{ justifyContent: "center" }}>
              Membership
            </div>
            <h2>Pick your access level</h2>
            <p style={{ color: "var(--ink-soft)", marginTop: "14px" }}>
              Plans are tailored per member &mdash; message us on Instagram and we&apos;ll set up what fits you best.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="mem-grid">
            <div className="h-full">
              <TiltCard className="h-full">
                <div className="mem-card">
                  <h3>Essential</h3>
                  <p className="mem-note">Full gym access, done right</p>
                  <ul className="mem-list">
                    <li>Unlimited access to the full training floor</li>
                    <li>Group class access</li>
                    <li>Guided orientation on joining</li>
                    <li>Community support &amp; motivation</li>
                  </ul>
                  <a
                    href="https://www.instagram.com/fhivefitness/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost text-center w-full"
                  >
                    Message us on Instagram
                  </a>
                </div>
              </TiltCard>
            </div>

            <div className="h-full">
              <TiltCard className="h-full">
                <div className="mem-card featured">
                  <div className="mem-tag">Most preferred</div>
                  <h3>Premium</h3>
                  <p className="mem-note">Full access plus personal coaching</p>
                  <ul className="mem-list">
                    <li>Everything in Essential</li>
                    <li>Dedicated one-on-one coaching</li>
                    <li>Personalised diet &amp; workout plan</li>
                    <li>Priority training hours</li>
                  </ul>
                  <a
                    href="https://www.instagram.com/fhivefitness/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-solid text-center w-full"
                  >
                    Message us on Instagram
                  </a>
                </div>
              </TiltCard>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
