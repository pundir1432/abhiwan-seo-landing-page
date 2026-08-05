"use client";

import React from "react";
import styles from "./HowWeBuildIt.module.css";
import { SeoPageData } from "@/lib/getSeoPage";

interface HowWeBuildItProps {
  data?: SeoPageData['howWeBuildIt'];
}

export default function HowWeBuildIt({ data }: HowWeBuildItProps) {
  const chapter = data?.chapter || "CHAPTER 04";
  const subtitle = data?.subtitle || "HOW WE BUILD IT";
  const title = data?.title || "Our Virtual Showroom Development Process";

  const defaultSteps = [
    { num: "01", title: "Initial Consultation", desc: "Defining goals and scope of the virtual environment." },
    { num: "02", title: "Conceptualization", desc: "Visual storyboard and architectural planning." },
    { num: "03", title: "3D Modeling", desc: "Crafting high-fidelity digital twins of products." },
    { num: "04", title: "Texture & Lighting", desc: "Applying realistic materials and ambient lighting." },
    { num: "05", title: "Interactive Design", desc: "Programming user interactions and navigation.", active: true },
    { num: "06", title: "Integration", desc: "Backend connection and platform optimization." },
    { num: "07", title: "Testing", desc: "Rigorous QA across all devices and browsers." },
    { num: "08", title: "Launch", desc: "Final deployment and user onboarding." },
    { num: "09", title: "Maintenance", desc: "Continuous updates and analytics monitoring." }
  ];

  const steps = data?.steps && data.steps.length > 0 ? data.steps : defaultSteps;

  return (
    <section className={styles.sectionWrapper}>
      <div className="container-fluid px-3 px-md-5 mx-auto" style={{ maxWidth: "1320px" }}>
        <div data-aos="fade-up" className="mb-4">
          <div className="d-flex align-items-center gap-2 mb-3">
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "#8B5CF6", display: "inline-block" }}></span>
            <span className={styles.chapterSubtitle}>
              {chapter} <span className={styles.chapterDivider}></span> {subtitle}
            </span>
          </div>

          <h2 className={styles.headingText}>
            <span className="d-none d-md-inline">{title}</span>
            <span className="d-md-none">{title}</span>
          </h2>
        </div>

        <div data-aos="fade-up" className={`${styles.timelineContainer} d-none d-md-block`}>
          <div className={`d-none d-lg-block ${styles.timelineLine}`} />

          <div className="row g-4 position-relative z-2">
            {steps.map((step, idx) => (
              <div key={idx} className="col-12 col-sm-6 col-md-4 col-lg text-center">
                <div
                  className={`${styles.timelineNode} ${step.active ? styles.timelineNodeActive : ""
                    }`}
                >
                  {step.num}
                </div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className={`${styles.mobileCardList} d-md-none`}>
          {steps.slice(0, 3).map((step, idx) => (
            <div key={idx} className={styles.mobileCard}>
              <div className={styles.mobileNodeWrapper}>
                <div
                  className={`${styles.mobileNode} ${step.active ? styles.timelineNodeActive : ""
                    }`}
                >
                  {step.num}
                </div>
              </div>
              <div className={styles.mobileCardContent}>
                <h3 className={styles.mobileStepTitle}>{step.title}</h3>
                <p className={styles.mobileStepDesc}>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
