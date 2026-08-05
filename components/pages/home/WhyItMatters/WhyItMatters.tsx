"use client";

import React from "react";
import styles from "./WhyItMatters.module.css";
import { SeoPageData } from "@/lib/getSeoPage";

interface WhyItMattersProps {
  data?: SeoPageData['whyItMatters'];
}

export default function WhyItMatters({ data }: WhyItMattersProps) {
  const chapter = data?.chapter || "CHAPTER 03";
  const subtitle = data?.subtitle || "WHY IT MATTERS";
  const title = data?.title || "Importance of Virtual Showroom for Automotive Industry";

  const defaultItems = [
    { num: "01", title: "Helps customers explore multiple vehicle models in 3D without visiting a physical showroom", desc: "" },
    { num: "02", title: "Allows detailed visualization of interiors, features, and specifications", desc: "" },
    { num: "03", title: "Reduces the need for large physical showroom spaces", desc: "" },
    { num: "04", title: "Enables automotive brands to provide personalized and immersive experiences", desc: "" },
    { num: "05", title: "Improves customer engagement through interactive virtual walkthroughs", desc: "" },
    { num: "06", title: "Supports remote buying decisions with better accessibility", desc: "" },
    { num: "07", title: "Speeds up the decision-making process with better product clarity", desc: "" },
    { num: "08", title: "Enhances brand positioning with modern and innovative digital experiences", desc: "" },
    { num: "09", title: "Delivers scalable and future-ready digital solutions for automotive retail", desc: "" }
  ];

  const items = data?.items && data.items.length > 0 ? data.items : defaultItems;

  return (
    <section className={styles.sectionWrapper}>
      <div className={styles.topLine} />
      <div className={styles.topGlowDot} />
      <div className={styles.bottomLine} />
      <div className={styles.bottomGlowDot} />

      <div className="container-fluid px-3 px-md-5 mx-auto position-relative z-2" style={{ maxWidth: "1320px" }}>
        <div data-aos="fade-up" className="mb-5">
          <div className="d-flex align-items-center gap-2 mb-3">
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "#C47BFF", display: "inline-block" }}></span>
            <span className={styles.chapterSubtitle}>
              {chapter} <span className={styles.chapterDivider}></span> {subtitle}
            </span>
          </div>

          <h2 className={styles.headingText}>
            {title}
          </h2>
        </div>

        <div className="row g-4 pb-4">
          {items.map((item, index) => (
            <div data-aos="fade-up" key={index} className="col-12 col-md-6 col-lg-4">
              <div className={styles.benefitCard}>
                <div>
                  <span className={styles.numberPill}>{item.num}</span>
                  <p className={styles.cardText}>
                    <strong>{item.title}</strong>
                    {item.desc ? `: ${item.desc}` : ""}
                  </p>
                </div>
                <span className={styles.cardDot}></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
