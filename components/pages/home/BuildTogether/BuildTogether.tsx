"use client";

import React, { useState } from "react";
import { FaArrowRight, FaCheckCircle } from "react-icons/fa";
import styles from "./BuildTogether.module.css";

export default function BuildTogether() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    details: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for reaching out! A senior architect will get back to you shortly.");
  };

  return (
    <section id="contact" className={styles.sectionWrapper}>
      <div className={styles.topLine} />
      <div className={styles.topGlowDot} />
      <div className={styles.bottomLine} />
      <div className={styles.bottomGlowDot} />

      <div className="container-fluid px-3 px-md-5 mx-auto position-relative z-2" style={{ maxWidth: "1320px" }}>
        <div data-aos="fade-up" className={styles.cardContainer}>
          <div className="row gy-5 align-items-center">
            <div className="col-12 col-lg-6">
              <div className="d-flex align-items-center gap-2 mb-3">
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "#C47BFF", display: "inline-block" }}></span>
                <span className={styles.chapterSubtitle}>
                  CHAPTER 08 <span className={styles.chapterDivider}></span> LET&apos;S BUILD TOGETHER
                </span>
              </div>

              <h2 className={`${styles.headingText} mb-4`}>
                <span className="d-none d-md-inline">
                  Let&apos;s build <br />
                  the future of <br />
                  <span className={styles.purpleGradientText}>interactive</span> <br />
                  <span className={styles.purpleGradientText}> experiences.</span>
                </span>
                <span className="d-md-none">
                  Let&apos;s build together
                </span>
              </h2>

              <p className={`${styles.descriptionText} d-none d-md-block mb-4 pe-lg-4`}>
                Tell us about your product. A senior architect will respond within
                one business day with a tailored plan, timeline and team.
              </p>

              <div className={`${styles.featureList} d-none d-md-flex`}>
                <div className={styles.featureItem}>
                  <FaCheckCircle className={styles.checkIcon} />
                  <span>NDA-first conversations</span>
                </div>
                <div className={styles.featureItem}>
                  <FaCheckCircle className={styles.checkIcon} />
                  <span>Senior architects, not account managers</span>
                </div>
                <div className={styles.featureItem}>
                  <FaCheckCircle className={styles.checkIcon} />
                  <span>Fixed scope or embedded pods</span>
                </div>
              </div>
            </div>

            <div className="col-12 col-lg-6">
              <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
                <div className="row g-3">
                  <div className="col-12 col-sm-6">
                    <input
                      type="text"
                      className={styles.formInput}
                      placeholder="First name"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      required
                    />
                  </div>
                  <div className="col-12 col-sm-6">
                    <input
                      type="text"
                      className={styles.formInput}
                      placeholder="Last name"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div>
                  <input
                    type="email"
                    className={styles.formInput}
                    placeholder="Work email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <input
                    type="text"
                    className={styles.formInput}
                    placeholder="Company"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  />
                </div>

                <div>
                  <textarea
                    rows={4}
                    className={styles.formInput}
                    placeholder="What are you building?"
                    value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <button type="submit" className={styles.btnSubmit}>
                    <span>Request a conversation</span>
                    <FaArrowRight style={{ fontSize: "12px" }} />
                  </button>
                  <p className={styles.formSubtext}>Reply within 48 hours. NDA on request.</p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
