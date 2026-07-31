"use client";

import React from "react";
import styles from "./WhyChooseAbhiwan.module.css";
import { SeoPageData } from "@/lib/getSeoPage";

interface WhyChooseAbhiwanProps {
  data?: SeoPageData['whyChooseAbhiwan'];
}

export default function WhyChooseAbhiwan({ data }: WhyChooseAbhiwanProps) {
  const defaultCards = [
    { num: "01", title: "Proven Expertise", desc: "Proven expertise in Virtual Showroom Development solutions tailored for high-growth enterprise brands." },
    { num: "02", title: "Local Insight", desc: "Deep understanding of business environments in Noida." },
    { num: "03", title: "User-First", desc: "Focus on creating user-friendly and interactive platforms." },
    { num: "04", title: "Industry Fit", desc: "Experience in working with industries like Automotive Industry." },
    { num: "05", title: "Advanced Tech", desc: "Use of advanced technologies such as 3D and VR." },
    { num: "06", title: "Tailored", desc: "Customized solutions tailored for businesses in Noida." },
    { num: "07", title: "High Standards", desc: "High-quality design and development standards across all platforms." },
    { num: "08", title: "On Time", desc: "Timely delivery for projects across Noida and global markets." },
    { num: "09", title: "Always On", desc: "Strong support and maintenance services for uninterrupted uptime." },
    { num: "10", title: "End to End", desc: "Dedicated team for complete end-to-end strategy, design, and development." },
  ];

  const cards = data?.cards && data.cards.length > 0 ? data.cards : defaultCards;
  const mobileCardsData = cards.slice(0, 3);
  const chapter = data?.chapter || "CHAPTER 06";
  const subtitle = data?.subtitle || "WHY ABHIWAN";
  const title = data?.title || "Why Choose Abhiwan";

  return (
    <section className={styles.sectionWrapper}>
      <div className="container-fluid px-0">
        <div data-aos="fade-up" className="mb-5">
          <div className="d-flex align-items-center gap-2 mb-3">
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "#C47BFF", display: "inline-block" }}></span>
            <span className={styles.chapterSubtitle}>
              {chapter} <span className={styles.chapterDivider}></span> {subtitle}
            </span>
          </div>

          <h2 className={styles.headingText}>
            <span className="d-none d-md-inline">{title}</span>
            <span className="d-md-none">{title}</span>
          </h2>
        </div>

        <div className={`row g-4 ${styles.desktopGrid} d-none d-md-flex`}>
          {cards.map((item, idx) => (
            <div data-aos="fade-up" key={idx} className={idx === 0 ? "col-12 col-lg-6" : "col-12 col-md-6 col-lg-3"}>
              <div className={`${styles.bentoCard} ${idx === 0 ? styles.bentoCardFirst : ""}`}>
                <span className={styles.cardNum}>{item.num}</span>
                <div className={idx === 0 ? "mt-auto" : ""}>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardDesc}>{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="d-flex flex-column gap-3 d-md-none">
          {mobileCardsData.map((item, idx) => (
            <div key={idx} className={styles.bentoCard}>
              <span className={styles.cardNum}>{item.num}</span>
              <div>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardDesc}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
