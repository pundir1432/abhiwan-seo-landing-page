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
      <div className="container-fluid px-3 px-md-5 mx-auto" style={{ maxWidth: "1320px" }}>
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

        <div className={`${styles.desktopGrid} d-none d-md-flex flex-column gap-4`}>
          {/* Row 1: 1 Card on Left, 2 Vertical Cards on Right */}
          {cards.length >= 3 && (
            <div className="row g-4">
              <div data-aos="fade-up" className="col-12 col-lg-6">
                {cards[0] && (
                  <div className={`${styles.bentoCard} ${styles.bentoCardFirst}`}>
                    <span className={styles.cardNum}>{cards[0].num}</span>
                    <div className="mt-auto">
                      <h3 className={styles.cardTitle}>{cards[0].title}</h3>
                      <p className={styles.cardDesc}>{cards[0].desc}</p>
                    </div>
                  </div>
                )}
              </div>
              <div className="col-12 col-lg-6 d-flex flex-column gap-4">
                {cards[1] && (
                  <div data-aos="fade-up" className={styles.bentoCard}>
                    <span className={styles.cardNum}>{cards[1].num}</span>
                    <div>
                      <h3 className={styles.cardTitle}>{cards[1].title}</h3>
                      <p className={styles.cardDesc}>{cards[1].desc}</p>
                    </div>
                  </div>
                )}
                {cards[2] && (
                  <div data-aos="fade-up" className={styles.bentoCard}>
                    <span className={styles.cardNum}>{cards[2].num}</span>
                    <div>
                      <h3 className={styles.cardTitle}>{cards[2].title}</h3>
                      <p className={styles.cardDesc}>{cards[2].desc}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Row 2: 3 Cards */}
          {cards.length > 3 && (
            <div className="row g-4">
              {cards.slice(3, 6).map((item, idx) => (
                <div data-aos="fade-up" key={idx} className="col-12 col-lg-4">
                  <div className={styles.bentoCard}>
                    <span className={styles.cardNum}>{item.num}</span>
                    <div>
                      <h3 className={styles.cardTitle}>{item.title}</h3>
                      <p className={styles.cardDesc}>{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Row 3: 2 Cards */}
          {cards.length > 6 && (
            <div className="row g-4">
              {cards.slice(6, 8).map((item, idx) => (
                <div data-aos="fade-up" key={idx} className="col-12 col-lg-6">
                  <div className={styles.bentoCard}>
                    <span className={styles.cardNum}>{item.num}</span>
                    <div>
                      <h3 className={styles.cardTitle}>{item.title}</h3>
                      <p className={styles.cardDesc}>{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Row 4: 2 Cards */}
          {cards.length > 8 && (
            <div className="row g-4">
              {cards.slice(8, 10).map((item, idx) => (
                <div data-aos="fade-up" key={idx} className="col-12 col-lg-6">
                  <div className={styles.bentoCard}>
                    <span className={styles.cardNum}>{item.num}</span>
                    <div>
                      <h3 className={styles.cardTitle}>{item.title}</h3>
                      <p className={styles.cardDesc}>{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Any remaining cards */}
          {cards.length > 10 && (
            <div className="row g-4">
              {cards.slice(10).map((item, idx) => (
                <div data-aos="fade-up" key={idx} className="col-12 col-lg-6">
                  <div className={styles.bentoCard}>
                    <span className={styles.cardNum}>{item.num}</span>
                    <div>
                      <h3 className={styles.cardTitle}>{item.title}</h3>
                      <p className={styles.cardDesc}>{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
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
