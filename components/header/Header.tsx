"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaChevronDown, FaBars, FaTimes, FaArrowUp } from "react-icons/fa";
import styles from "./Header.module.css";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className={styles.headerWrapper}>
      <div className="container-fluid px-3 px-md-5 mx-auto" style={{ maxWidth: "1320px" }}>
        <div className={`d-flex align-items-center justify-content-between ${styles.headerPillBg}`}>
          <Link href="/" className="d-flex align-items-center text-decoration-none">
            <Image
              src="/images/headerlogo.png"
              alt="Abhiwan Logo"
              width={58}
              height={36}
              priority
              className={`img-fluid ${styles.headerLogo}`}
            />
          </Link>

          <nav className="d-none d-lg-flex align-items-center gap-4 mx-auto">
            <Link href="/" className={styles.headerNavLink}>
              Home
            </Link>
            <div className={`d-flex align-items-center gap-1 cursor-pointer ${styles.headerNavLink}`}>
              <span>Services</span>
              <FaChevronDown style={{ fontSize: "10px" }} />
            </div>
            <div className={`d-flex align-items-center gap-1 cursor-pointer ${styles.headerNavLink}`}>
              <span>Case Study</span>
              <FaChevronDown style={{ fontSize: "10px" }} />
            </div>
            <Link href="#" className={styles.headerNavLink}>
              Portfolio
            </Link>
            <Link href="#" className={styles.headerNavLink}>
              About Us
            </Link>
            <Link href="#contact" className={styles.headerNavLink}>
              Contact Us
            </Link>
          </nav>

          <div className="d-none d-lg-flex align-items-center">
            <Link
              href="#contact"
              className={`d-flex align-items-center gap-2 ${styles.btnStartProject}`}
            >
              <span>Start a project</span>
              <FaArrowUp style={{ transform: "rotate(45deg)", fontSize: "11px" }} />
            </Link>
          </div>

          <button
            className="d-lg-none btn text-white p-2 border-0 bg-transparent"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <FaTimes size={24} color="#FFFFFF" /> : <FaBars size={24} color="#FFFFFF" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className={`d-lg-none ${styles.mobileMenu} border border-secondary border-opacity-25`}>
            <nav className="d-flex flex-column gap-3">
              <Link
                href="/"
                className={`${styles.headerNavLink} py-2 fs-6 border-bottom border-secondary border-opacity-25`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              <div className={`d-flex justify-content-between align-items-center ${styles.headerNavLink} py-2 fs-6 border-bottom border-secondary border-opacity-25`}>
                <span>Services</span>
                <FaChevronDown style={{ fontSize: "12px" }} />
              </div>
              <div className={`d-flex justify-content-between align-items-center ${styles.headerNavLink} py-2 fs-6 border-bottom border-secondary border-opacity-25`}>
                <span>Case Study</span>
                <FaChevronDown style={{ fontSize: "12px" }} />
              </div>
              <Link
                href="#"
                className={`${styles.headerNavLink} py-2 fs-6 border-bottom border-secondary border-opacity-25`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Portfolio
              </Link>
              <Link
                href="#"
                className={`${styles.headerNavLink} py-2 fs-6 border-bottom border-secondary border-opacity-25`}
                onClick={() => setMobileMenuOpen(false)}
              >
                About Us
              </Link>
              <Link
                href="#contact"
                className={`${styles.headerNavLink} py-2 fs-6 border-bottom border-secondary border-opacity-25`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact Us
              </Link>

              <div className="pt-2">
                <Link
                  href="#contact"
                  className={`w-100 justify-content-center d-flex align-items-center gap-2 ${styles.btnStartProject}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span>Start a project</span>
                  <FaArrowUp style={{ transform: "rotate(45deg)", fontSize: "12px" }} />
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
