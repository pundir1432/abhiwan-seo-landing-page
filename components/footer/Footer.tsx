"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaPhone, FaEnvelope, FaFacebook, FaLinkedin } from "react-icons/fa";
import { FaInstagram, FaXTwitter } from "react-icons/fa6";
import { MdOutlineArrowOutward } from "react-icons/md";
import styles from "./Footer.module.css";

export default function Footer() {
  const globalPresence = [
    {
      country: "INDIA",
      icon: "/images/footericon1.png",
      address: "301, Syadwad Business Park, H32, Sector 63, Noida,",
      isHeadOffice: true
    },
    {
      country: "UNITED STATES",
      icon: "/images/footericon2.png",
      address: "711 S Glendora Ave West Covina, CA",
      isHeadOffice: false
    },
    {
      country: "UNITED KINGDOM",
      icon: "/images/footericon3.png",
      address: "86-90, Paul Street, London, EC2A 4NE England",
      isHeadOffice: false
    },
    {
      country: "UAE",
      icon: "/images/footericon4.png",
      address: "Ontario Tower Dubai, UAE",
      isHeadOffice: false
    },
    {
      country: "CANADA",
      icon: "/images/footericon5.png",
      address: "7168 179 ST, Surrey BC, V3S8C5",
      isHeadOffice: false
    }
  ];

  return (
    <footer data-aos="fade-up" className={styles.footerWrapper}>
      <div className="container-fluid px-3 px-md-5 mx-auto" style={{ maxWidth: "1320px" }}>
        <div className={styles.brandLogoWrapper}>
          <Image
            src="/images/abhiwanimg.png"
            alt="ABHIWAN"
            width={950}
            height={160}
            className={styles.brandLogoImg}
            priority
          />
        </div>

        <h3 className={styles.globalPresenceTitle}>OUR GLOBAL PRESENCE</h3>

        <div className={`row g-4 justify-content-center d-none d-md-flex ${styles.desktopGlobalGrid}`}>
          {globalPresence.map((loc, idx) => (
            <div key={idx} className={`col-12 col-sm-6 col-lg ${styles.locationCol}`}>
              <Image
                src={loc.icon}
                alt={loc.country}
                width={50}
                height={50}
                className={styles.locationIconImg}
              />
              <h4 className={styles.countryTitle}>{loc.country}</h4>
              <p className={styles.addressText}>
                {loc.address}
                {loc.isHeadOffice && <span className={styles.headOfficeLabel}>(Head Office)</span>}
              </p>
            </div>
          ))}
        </div>

        <div className="d-block d-md-none">
          <div className={styles.indiaCard}>
            <Image
              src={globalPresence[0].icon}
              alt={globalPresence[0].country}
              width={50}
              height={50}
              className={styles.locationIconImg}
            />
            <h4 className={styles.countryTitle}>{globalPresence[0].country}</h4>
            <p className={styles.addressText}>
              {globalPresence[0].address}
              <span className={styles.headOfficeLabel}>(Head Office)</span>
            </p>
          </div>

          <div className={styles.grid2x2}>
            {globalPresence.slice(1).map((loc, idx) => (
              <div key={idx} className={styles.gridCard}>
                <Image
                  src={loc.icon}
                  alt={loc.country}
                  width={40}
                  height={40}
                  className={styles.locationIconImg}
                />
                <h4 className={styles.countryTitle}>{loc.country}</h4>
                <p className={styles.addressText}>{loc.address}</p>
              </div>
            ))}
          </div>
        </div>

        <div className={`row gy-4 justify-content-between ${styles.linksRow}`}>
          <div className="col-6 col-lg-2">
            <h4 className={styles.colHeaderTitle}>OUR COMPANY</h4>
            <ul className={styles.linkList}>
              <li><Link href="#" className={styles.footerLink}>Home</Link></li>
              <li><Link href="#" className={styles.footerLink}>Services</Link></li>
              <li><Link href="#" className={styles.footerLink}>Portfolio</Link></li>
              <li><Link href="#" className={styles.footerLink}>Blogs</Link></li>
              <li><Link href="#" className={styles.footerLink}>About Us</Link></li>
              <li><Link href="#" className={styles.footerLink}>Contact Us</Link></li>
              <li><Link href="#" className={styles.footerLink}>Careers ↗</Link></li>
            </ul>
          </div>

          <div className="col-6 col-lg-2">
            <h4 className={styles.colHeaderTitle}>SERVICES</h4>
            <ul className={styles.linkList}>
              <li><Link href="#" className={styles.footerLink}>Esports Games</Link></li>
              <li><Link href="#" className={styles.footerLink}>Adver Gaming</Link></li>
              <li><Link href="#" className={styles.footerLink}>3D Game Art</Link></li>
              <li><Link href="#" className={styles.footerLink}>3D Product Modelling</Link></li>
              <li><Link href="#" className={styles.footerLink}>Digital Twin</Link></li>
              <li><Link href="#" className={styles.footerLink}>Augmented Reality</Link></li>
              <li><Link href="#" className={styles.footerLink}>Virtual Reality</Link></li>
            </ul>
          </div>

          <div className="col-12 col-md-4 col-lg-3">
            <h4 className={styles.colHeaderTitle}>SERVICES</h4>
            <ul className={styles.linkList}>
              <li><Link href="#" className={styles.footerLink}>Blockchain Development</Link></li>
              <li><Link href="#" className={styles.footerLink}>Interactive Kiosks</Link></li>
              <li><Link href="#" className={styles.footerLink}>AI / ML</Link></li>
              <li><Link href="#" className={styles.footerLink}>Digital Marketing</Link></li>
              <li><Link href="#" className={styles.footerLink}>Website Development</Link></li>
              <li><Link href="#" className={styles.footerLink}>App Development</Link></li>
              <li><Link href="#" className={styles.footerLink}>Web3 Games Development</Link></li>
            </ul>
          </div>

          <div className="col-12 col-md-4 col-lg-2">
            <h4 className={styles.colHeaderTitle}>FOLLOW US ON</h4>
            <div className={styles.socialGridMobile}>
              <a href="https://www.facebook.com/abhiwantechnology/" target="_blank" rel="noopener noreferrer" className={styles.socialPill}>
                <FaFacebook size={18} color="white" /> Facebook
              </a>
              <a href="https://www.instagram.com/abhiwantechnology/" target="_blank" rel="noopener noreferrer" className={styles.socialPill}>
                <FaInstagram size={18} color="white" /> Instagram
              </a>
              <a href="https://x.com/abhiwantech" target="_blank" rel="noopener noreferrer" className={styles.socialPill}>
                <FaXTwitter size={18} color="white" /> X
              </a>
              <a href="https://www.linkedin.com/company/abhiwan-technology-pvt-ltd/" target="_blank" rel="noopener noreferrer" className={styles.socialPill}>
                <FaLinkedin size={18} color="white" /> LinkedIn
              </a>
            </div>
          </div>

          <div className="col-12 col-md-4 col-lg-3">
            <h4 className={styles.colHeaderTitle}>CONTACT US</h4>
            <div>
              <a href="tel:+919599145850" className={`${styles.contactItem} text-decoration-none`}>
                <FaPhone className={styles.contactIcon} />
                <span><strong>For Sales :</strong> +91 - 9599145850</span>
              </a>
              <a href="tel:+919910655805" className={`${styles.contactItem} text-decoration-none`}>
                <FaPhone className={styles.contactIcon} />
                <span><strong>For HR :</strong> +91 - 9910655805</span>
              </a>
              <a href="mailto:sales@abhiwan.com" className={`${styles.contactItem} text-decoration-none`}>
                <FaEnvelope className={styles.contactIcon} />
                <span><strong>Mail Us :</strong> sales@abhiwan.com</span>
              </a>
            </div>
          </div>
        </div>

        <div className={`${styles.bottomBar}`}>
          <div className="d-flex flex-column flex-md-row align-items-center justify-content-between justify-content-md-start gap-3 gap-md-4 w-100">
            <div className="d-flex justify-content-between justify-content-md-start gap-4 w-100 w-md-auto align-items-center">
              <Link href="#" className={`${styles.bottomLink} ${styles.underlinedLink} d-flex align-items-center gap-1`}>
                Privacy Policy <MdOutlineArrowOutward />
              </Link>
              <Link href="#" className={`${styles.bottomLink} ${styles.underlinedLink} d-flex align-items-center gap-1`}>
                Terms &amp; Conditions <MdOutlineArrowOutward />
              </Link>
              <div className={`${styles.copyrightText} d-none d-md-block`}>
                ©2026 All Rights Reserved by Abhiwan Technology
              </div>
            </div>
            <hr className={`${styles.mobileHr} d-md-none w-100 my-2`} />
            <div className={`${styles.copyrightText}  d-md-none`}>
              ©2026 All Rights Reserved by Abhiwan Technology
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
