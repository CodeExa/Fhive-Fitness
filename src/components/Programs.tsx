"use client";

import ScrollReveal from "./ScrollReveal";
import TiltCard from "./TiltCard";

interface ProgramItem {
  num: string;
  title: string;
  desc: string;
}

const programsList: ProgramItem[] = [
  {
    num: "01",
    title: "Strength training",
    desc: "Structured lifting programs to build raw strength, with load and form tracked every session.",
  },
  {
    num: "02",
    title: "HIIT & conditioning",
    desc: "High-output circuits that build endurance, burn fat, and keep every session different.",
  },
  {
    num: "03",
    title: "Personal coaching",
    desc: "One-on-one attention for beginners and lifters who want a plan built around them specifically.",
  },
  {
    num: "04",
    title: "Nutrition guidance",
    desc: "A free diet and workout plan mapped to your goal, reviewed and adjusted as you progress.",
  },
];

export default function Programs() {
  return (
    <section className="programs" id="programs">
      <div className="wrap">
        <ScrollReveal>
          <div className="sec-head">
            <div className="eyebrow" style={{ justifyContent: "center" }}>
              What we train
            </div>
            <h2>Programs built around your goal</h2>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="prog-grid">
            {programsList.map((prog) => (
              <div key={prog.num} className="h-full">
                <TiltCard className="h-full">
                  <div className="prog-card">
                    <div className="hex">
                      <span>{prog.num}</span>
                    </div>
                    <h3>{prog.title}</h3>
                    <p>{prog.desc}</p>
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
