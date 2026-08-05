"use client";

import React from "react";
import Image from "next/image";
import styles from "./BrandLogos.module.css";

interface BrandLogosProps {
  items?: Array<{ src: string; alt: string; isPhilips?: boolean }>;
}

export default function BrandLogos({ items }: BrandLogosProps) {
  const defaultLogos = [
    { src: "/images/logo1.png", alt: "Brand thet trust us " },
    { src: "/images/logo2 (2).png", alt: "Bajaj Finserv" },
    { src: "/images/logo3.png", alt: "Vaseline" },
    { src: "/images/logo4.png", alt: "Lotus" },
    { src: "/images/logo5.png", alt: "Stripto" },
    { src: "/images/logo6.png", alt: "Coca-Cola" },
    { src: "/images/logo7.png", alt: "Philips", isPhilips: true },
    { src: "/images/logo8.png", alt: "Ogilvy" },
    { src: "/images/logo9.png", alt: "Dainik Jagran" },
    { src: "/images/logo10.png", alt: "Philips", isPhilips: true },
  ];

  const logos = items && items.length > 0 ? items : defaultLogos;

  if (!logos || logos.length === 0) {
    return null;
  }

  const doubleLogos = [...logos, ...logos];

  return (
    <section data-aos="fade-up" className={styles.brandSection}>
      <div className="container-fluid px-3 px-md-5 mx-auto" style={{ maxWidth: "1320px" }}>
        <div className="d-flex flex-column flex-lg-row align-items-lg-center justify-content-between gap-4">

          <div className={`w-100 ${styles.logosRowContainer} d-none d-md-flex`}>
            {logos.map((logo, idx) => (
              <div key={idx} className="d-flex align-items-center justify-content-center px-2 flex-shrink-0">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={110}
                  height={47}
                  className={`${styles.brandLogoImg} ${logo.isPhilips ? styles.philipsLogo : ""}`}
                />
              </div>
            ))}
          </div>

          <div className={`w-100 ${styles.mobileMarqueeWrapper} d-md-none`}>
            <div className={styles.mobileMarqueeTrack}>
              {doubleLogos.map((logo, idx) => (
                <div key={idx} className={styles.mobileLogoItem}>
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={110}
                    height={47}
                    className={`${styles.brandLogoImg} ${logo.isPhilips ? styles.philipsLogo : ""}`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
