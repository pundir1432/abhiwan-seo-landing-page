"use client";

import React from "react";
import Image from "next/image";
import styles from "./DigitalShift.module.css";
import { SeoPageData } from "@/lib/getSeoPage";

interface DigitalShiftProps {
  data?: SeoPageData['digitalShift'];
}

export default function DigitalShift({ data }: DigitalShiftProps) {
  const chapter = data?.chapter || "CHAPTER 02";
  const subtitle = data?.subtitle || "THE DIGITAL SHIFT";
  const title = data?.title || "Virtual Showroom Development in Noida";
  const highlightText = data?.highlightText || "";
  const content = data?.content || [
    "Virtual Showroom Development in Noida is changing how businesses present their offerings and engage with customers. As Noida continues to grow as a major business and technology hub, companies are focusing on innovative ways to reach their audience. A virtual showroom allows businesses in Noida to showcase products and services in a visually rich and interactive environment without the limitations of physical space.",
    "For industries like the Automotive Industry, this shift is especially valuable in Noida, where customer expectations are evolving quickly. Buyers in Noida now prefer convenience, flexibility, and detailed information before making decisions. Virtual Showroom Development for the Automotive Industry supports this behavior by offering a platform where users can explore offerings anytime, from anywhere.",
    "This approach not only improves accessibility but also helps businesses in Noida expand their reach beyond traditional boundaries. With digital-first strategies becoming common in Noida, virtual showrooms are playing a key role in enhancing brand perception and customer trust."
  ];
  const imageSrc = data?.image || "/images/DigitalShiftimg.png";

  return (
    <section className={styles.sectionWrapper}>
      <div className="container-fluid px-3 px-md-5 mx-auto" style={{ maxWidth: "1320px" }}>
        <div className="row align-items-center gy-5">
          <div data-aos="fade-up" className="col-12 col-lg-6">
            <div className="d-flex align-items-center gap-2 mb-3">
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "#8B5CF6", display: "inline-block" }}></span>
              <span className={styles.chapterSubtitle}>
                {chapter} <span className={styles.chapterDivider}></span> {subtitle}
              </span>
            </div>
            <div className={styles.leftContentBox}>
              <h2 className={`${styles.headingText} mb-4`}>
                {title}{" "}
                {highlightText && (
                  <span className="purple-gradient-text">{highlightText}</span>
                )}
              </h2>

              {content.map((paragraph, idx) => (
                <p key={idx} className={`${styles.paragraphText} ${idx < content.length - 1 ? "mb-3" : ""}`}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div data-aos="fade-up" className="col-12 col-lg-6 text-center text-lg-end d-flex justify-content-center justify-content-lg-end">
            <Image
              src={imageSrc}
              alt={title}
              width={596}
              height={715}
              priority
              className={`img-fluid ${styles.graphicImg}`}
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.onerror = null;
                target.src = "/images/DigitalShiftimg.png";
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
