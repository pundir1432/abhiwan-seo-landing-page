"use client";

import React from "react";
import Image from "next/image";
import styles from "./SelectedWork.module.css";

export default function SelectedWork() {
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
              CHAPTER 07 <span className={styles.chapterDivider}></span> PROOF OF WORK
            </span>
          </div>

          <h2 className={styles.headingText}>Selected Work</h2>
          <p className={`${styles.subHeadingText} d-none d-md-block`}>What we&apos;ve built for studios and enterprises.</p>
        </div>

        <div data-aos="fade-up" className="row g-4 d-none d-lg-flex">
          <div className="col-12 col-lg-6 d-flex flex-column gap-4">
            <div className={`${styles.workCard} ${styles.cardMain}`}>
              <Image
                src="/images/selectedworkimg.png"
                alt="Automotive 3D Showroom Experience"
                width={700}
                height={560}
                className={styles.workImg}
                priority
              />
            </div>
            <div className={`${styles.workCard} ${styles.cardBelowMain}`}>
              <Image
                src="/images/work4.png"
                alt="3D Interactive Product Display Store"
                width={700}
                height={302}
                className={styles.workImg}
              />
            </div>
          </div>

          <div className="col-12 col-lg-6 d-flex flex-column gap-4">
            <div className={`${styles.workCard} ${styles.cardRight}`}>
              <Image
                src="/images/work2.png"
                alt="Metaverse Virtual Lobby & Environment"
                width={700}
                height={280}
                className={styles.workImg}
              />
            </div>
            <div className={`${styles.workCard} ${styles.cardRight}`}>
              <Image
                src="/images/work3.png"
                alt="3D Retail Store Visualizer"
                width={700}
                height={280}
                className={styles.workImg}
              />
            </div>
            <div className={`${styles.workCard} ${styles.cardRight}`}>
              <Image
                src="/images/work5.png"
                alt="Metaverse City Dome"
                width={700}
                height={280}
                className={styles.workImg}
              />
            </div>
          </div>
        </div>

        <div className="d-flex d-lg-none flex-column gap-4">
          <div className={`${styles.workCard} ${styles.mobileCardMain}`}>
            <Image
              src="/images/selectedworkimg.png"
              alt="Automotive 3D Showroom Experience"
              width={700}
              height={243}
              className={styles.workImg}
              priority
            />
          </div>
          <div className={`${styles.workCard} ${styles.mobileCardSub}`}>
            <Image
              src="/images/selectwoekmobileimg1.png"
              alt="Selected Work Mobile 1"
              width={700}
              height={182}
              className={styles.workImg}
            />
          </div>
          <div className={`${styles.workCard} ${styles.mobileCardSub}`}>
            <Image
              src="/images/selectwoekmobileimg2.png"
              alt="Selected Work Mobile 2"
              width={700}
              height={182}
              className={styles.workImg}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
