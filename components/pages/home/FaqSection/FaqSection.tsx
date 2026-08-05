"use client";

import React, { useState } from "react";
import { FaChevronDown } from "react-icons/fa6";
import styles from "./FaqSection.module.css";
import { SeoPageData } from "@/lib/getSeoPage";

interface FaqItemData {
  question: string;
  mobileQuestion?: string;
  answer: string;
}

interface FaqSectionProps {
  items?: SeoPageData['faqs'];
}

export default function FaqSection({ items }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const defaultFaqs: FaqItemData[] = [
    {
      question: "Can Virtual Showroom Development help Automotive Industry reach more customers in Noida?",
      mobileQuestion: "Can Virtual Showroom help Auto brands in Noida?",
      answer: "Yes, virtual showrooms allow automotive brands in Noida to offer 360-degree interactive car configurations, realistic 3D walkthroughs, and virtual test drives to customers anywhere, expanding reach beyond physical dealership boundaries."
    },
    {
      question: "Why is Virtual Showroom Development for Automotive Industry important in Noida?",
      mobileQuestion: "Is it suitable for growing Noida markets?",
      answer: "Absolutely. Growing markets with high smartphone and internet penetration benefit greatly from web-based 3D virtual showrooms that require zero app downloads."
    },
    {
      question: "Is Virtual Showroom Development suitable for growing markets like Noida?",
      answer: "Noida is a rapidly growing tech and commercial hub. Immersive virtual showrooms allow automotive dealers to stand out, showcase full inventory without space constraints, and provide high-tech buyer experiences 24/7."
    },
    {
      question: "How do customers in Noida benefit from virtual showrooms in Automotive Industry?",
      answer: "Customers enjoy convenient home browsing, instant customization of car exterior colors, interiors, and trims in photorealistic 3D, saving time before visiting physical showrooms."
    },
    {
      question: "Do businesses in Noida need technical expertise to manage virtual showrooms?",
      answer: "No. Abhiwan provides fully managed, cloud-hosted 3D virtual showroom platforms with simple admin controls for updating vehicle models, pricing, and analytics."
    }
  ];

  const faqs: FaqItemData[] = items && items.length > 0
    ? items.map((f, idx) => ({
        question: f.q,
        mobileQuestion: idx === 0 ? "Can Virtual Showroom help Auto brands in Noida?" : idx === 1 ? "Is it suitable for growing Noida markets?" : f.q,
        answer: f.a
      }))
    : defaultFaqs;

  if (!faqs || faqs.length === 0) {
    return null;
  }

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className={styles.sectionWrapper}>
      <div className="container-fluid px-3 px-md-5 mx-auto" style={{ maxWidth: "1320px" }}>
        <div data-aos="fade-up" className="text-center">
          <span className={`${styles.chapterSubtitle} mb-2 d-block`}>FAQS</span>
          <h2 className={styles.headingText}>Frequently asked.</h2>
          <p className={styles.subHeadingText}>
            Can&apos;t find what you&apos;re looking for? Talk to our team.
          </p>
        </div>

        <div className={styles.faqList}>
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const isHiddenOnMobile = items && items.length > 0 ? (index >= 2) : (index >= 2);
            return (
              <div
                data-aos="fade-up"
                key={index}
                className={`${styles.faqItem} ${isHiddenOnMobile ? "d-none d-md-block" : ""}`}
                onClick={() => toggleFaq(index)}
              >
                <div className={styles.faqHeader}>
                  <h3 className={styles.faqQuestion}>
                    <span className="d-none d-md-inline">{faq.question}</span>
                    <span className="d-md-none">{faq.mobileQuestion || faq.question}</span>
                  </h3>
                  <FaChevronDown
                    className={`${styles.chevronIcon} ${isOpen ? styles.chevronOpen : ""}`}
                  />
                </div>

                {isOpen && (
                  <div className={styles.faqAnswer}>
                    <p className="mb-0">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
