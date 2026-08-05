"use client";

import React from "react";
import Image from "next/image";
import styles from "./ClientVoices.module.css";
import { SeoPageData } from "@/lib/getSeoPage";

interface ClientVoicesProps {
  items?: SeoPageData['testimonials'];
}

export default function ClientVoices({ items }: ClientVoicesProps) {
  const defaultTestimonials = [
    {
      quote: "Abhiwan delivered a Vision Pro experience our internal team thought was years away. The fidelity is genuinely best-in-class.",
      role: "VP Innovation, Fortune 100 retailer"
    },
    {
      quote: "From technical art to netcode — every senior we worked with raised the bar. Our launch metrics speak for themselves.",
      role: "Studio Director, AAA publisher"
    },
    {
      quote: "They re-architected our simulator on UE5 and shipped a flawless build to 14 markets in six months.",
      role: "Head of Training, Global airline"
    }
  ];

  const testimonials = items && items.length > 0
    ? items.map(t => ({
        quote: t.text,
        role: `${t.name}${t.role ? ` (${t.role})` : ""}${t.location ? ` - ${t.location}` : ""}`
      }))
    : defaultTestimonials;

  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  return (
    <section className={styles.sectionWrapper}>
      <div className="container-fluid px-3 px-md-5 mx-auto position-relative z-2" style={{ maxWidth: "1320px" }}>
        <div data-aos="fade-up" className="mb-5">
          <span className={`${styles.chapterSubtitle} mb-3 d-block`}>CLIENT VOICES</span>
          <h2 className={styles.headingText}>
            Quietly trusted by some of <br className="d-none d-md-inline" />
            <span className={styles.headingSubColor}>the world&apos;s most demanding teams.</span>
          </h2>
        </div>

        <div className="row g-4">
          {testimonials.map((item, index) => (
            <div data-aos="fade-up" key={index} className="col-12 col-md-6 col-lg-4">
              <div className={styles.testimonialCard}>
                <div className={styles.cardRightGlow} />

                <div>
                  <Image
                    src="/images/cardicon.png"
                    alt="Card Icon"
                    width={20}
                    height={12}
                    className={styles.cardIconImg}
                  />
                  <p className={styles.quoteText}>{item.quote}</p>
                </div>

                <div className={styles.cardFooter}>
                  <div className={styles.roleDivider} />
                  <div className="d-flex align-items-center">
                    <span className={styles.roleDot}></span>
                    <span className={styles.roleText}>{item.role}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
