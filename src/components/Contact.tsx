"use client";

import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap contact-grid">
        <ScrollReveal>
          <div className="eyebrow">Visit us</div>
          <h2>Come see the hive</h2>
          
          <div className="info-row">
            <div className="info-label">Address</div>
            <div className="info-val">
              Plot no. 04, 2nd Floor, Shree Radhe Govind, Mankapur Ring Rd, Ward No. 3, Trimurti Nagar, Nagpur, Maharashtra 440022
            </div>
          </div>

          <div className="info-row">
            <div className="info-label">Phone</div>
            <div className="info-val">
              <a href="tel:+919145733453" className="hover:text-green-400 transition-colors">
                091457 33453
              </a>
            </div>
          </div>

          <div className="info-row">
            <div className="info-label">Hours</div>
            <div className="info-val">Open daily &mdash; message us for current timings</div>
          </div>

          <div className="social-row">
            <a
              href="https://www.instagram.com/fhivefitness/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com/FhiveFitness/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
            >
              Facebook
            </a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Fhive+Fitness+Trimurti+Nagar+Nagpur"
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
            >
              Get directions
            </a>
          </div>
        </ScrollReveal>

        <ScrollReveal className="contact-figure">
          <Image
            src="/images/storefront-night.png"
            alt="Fhive Fitness storefront at night, Trimurti Nagar Nagpur"
            width={520}
            height={400}
            className="w-full h-auto object-cover rounded-[2px]"
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
