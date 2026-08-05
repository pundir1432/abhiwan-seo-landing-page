"use client";

import React from "react";
import styles from "./TheImpact.module.css";
import { SeoPageData } from "@/lib/getSeoPage";

interface TheImpactProps {
  data?: SeoPageData['theImpact'];
}

export default function TheImpact({ data }: TheImpactProps) {
  const chapter = data?.chapter || "CHAPTER 05";
  const subtitle = data?.subtitle || "THE IMPACT";
  const title = data?.title || "How Virtual Reality Adds Value To Automotive Industry";
  const description = data?.description || (
    "Virtual Reality is transforming the Automotive Industry by offering immersive and interactive experiences to customers. It allows users to explore vehicles in a detailed virtual environment, helping them understand features, design, and functionality more clearly. This technology reduces the need for physical visits while improving convenience and accessibility. It also enhances customer engagement by providing a realistic feel of the product. As a result, automotive brands can build stronger connections with buyers, improve decision-making, and deliver a modern, technology-driven experience that meets evolving customer expectations."
  );

  return (
    <section className={styles.sectionWrapper}>
      <div className={styles.topLine} />
      <div className={styles.topGlowDot} />
      <div className={styles.bottomLine} />
      <div className={styles.bottomGlowDot} />
      <div className={styles.heroGlow} />

      <div className="container-fluid px-3 px-md-5 mx-auto position-relative z-2" style={{ maxWidth: "1320px" }}>
        <div data-aos="fade-up" className="d-flex align-items-center justify-content-center gap-2 mb-4">
          <span style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "#C47BFF", display: "inline-block" }}></span>
          <span className={styles.chapterSubtitle}>
            {chapter} <span className={styles.chapterDivider}></span> {subtitle}
          </span>
        </div>

        <h2 data-aos="fade-up" className={`${styles.headingText} mb-4`}>
          {title}
        </h2>

        <p data-aos="fade-up" className={styles.paragraphText}>
          {description}
        </p>
      </div>
    </section>
  );
}
