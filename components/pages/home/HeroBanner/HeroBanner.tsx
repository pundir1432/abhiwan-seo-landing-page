"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaPhoneAlt, FaArrowRight } from "react-icons/fa";
import styles from "./HeroBanner.module.css";
import { SeoPageData } from "@/lib/getSeoPage";

interface HeroBannerProps {
  data?: SeoPageData['hero'];
}

export default function HeroBanner({ data }: HeroBannerProps) {
  const defaultBulletPoints = [
    "Strengthens digital presence for businesses across Noida.",
    "Enables interactive product exploration for customers in Noida.",
    "Reduces dependency on expensive physical setups in Noida.",
    "Helps brands stand out in the competitive Noida market.",
    "Improves customer engagement and decision-making."
  ];

  const bullets = data?.bullets && data.bullets.length > 0 ? data.bullets : defaultBulletPoints;
  const imageSrc = data?.image || "/images/bannerimg.png";
  const ctaText = data?.cta?.text || "Schedule a call";
  const ctaLink = (data?.cta?.link && data.cta.link !== "#contact") ? data.cta.link : "tel:+919599145850";

  return (
    <section className={styles.bannerBgWrapper}>
      <div className={styles.heroGlow} />

      <div className="container-fluid px-3 px-md-5 mx-auto" style={{ maxWidth: "1320px" }}>
        <div className="row align-items-center gy-5">
          <div className={`col-12 col-lg-6 z-2 ${styles.bannerContentMobile}`}>
            <div data-aos="fade-up" className={`d-flex align-items-center gap-2 mb-3 ${styles.chapterSubtitleWrapper}`}>
              <span className={styles.bulletDashDot}></span>
              <span className={styles.chapterSubtitle}>
                {data?.chapter || "CHAPTER 01"} <span className={styles.chapterDivider}></span> {data?.subtitle || "THE OPPORTUNITY"}
              </span>
            </div>

            <h1 data-aos="fade-up" className={`${styles.gradientHeading} mb-4`}>
              {data?.title ? (
                <>
                  {data.title.includes("Automotive") ? (
                    <>
                      {data.title.replace("Automotive Industry", "").trim()}{" "}
                      Automotive <br className="d-md-none" />
                      Industry <br className="d-md-none" />
                    </>
                  ) : (
                    data.title
                  )}{" "}
                  {data.highlightText && (
                    <span className={styles.purpleGradientText}>{data.highlightText}</span>
                  )}
                </>
              ) : (
                <>
                  Virtual Showroom <br className="d-none d-sm-inline" />
                  <span className={styles.purpleGradientText}>Development for</span> <br className="d-none d-sm-inline" />
                  Automotive <br className="d-md-none" />
                  Industry <br className="d-md-none" />
                  in Noida
                </>
              )}
            </h1>

            <p data-aos="fade-up" className={`${styles.bannerDescription} mb-4 pe-lg-3`}>
              {data?.description || (
                "Businesses in Noida are rapidly moving towards immersive digital experiences to attract modern customers. Virtual Showroom Development is helping brands present their offerings more engagingly and interactively."
              )}
            </p>

            {bullets.length > 0 && (
              <ul data-aos="fade-up" className={`list-unstyled mb-4 d-none d-md-flex flex-column gap-3 ${styles.bulletListMobile}`}>
                {bullets.map((point, index) => (
                  <li key={index} className="d-flex align-items-start text-start">
                    <span className={styles.bulletDash}></span>
                    <span className={styles.bulletItem}>{point}</span>
                  </li>
                ))}
              </ul>
            )}

            <div data-aos="fade-up" className={`d-flex align-items-center gap-3 ${styles.ctaWrapperMobile}`}>
              <Link href={ctaLink} className={styles.btnSchedule}>
                <FaPhoneAlt style={{ fontSize: "13px" }} />
                <span>{ctaText}</span>
              </Link>

              <Link href="#services" className={styles.btnExplore}>
                <span>Explore services</span>
                <FaArrowRight style={{ fontSize: "12px" }} />
              </Link>
            </div>
          </div>

          <div data-aos="fade-up" className="col-12 col-lg-6 z-2 text-center">
            <div className="position-relative d-inline-block w-100">
              <Image
                src={imageSrc}
                alt={data?.title || "Virtual Showroom 3D Development Illustration"}
                width={757}
                height={436}
                priority
                className={`img-fluid rounded-4 ${styles.bannerImg}`}
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.onerror = null;
                  target.src = "/images/bannerimg.png";
                }}
              />
            </div>

            <div className={styles.trustBrandsSection}>
              <p className={styles.trustLabel}>Brands that trust us</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
