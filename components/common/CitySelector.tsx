"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { FaSearch, FaExclamationTriangle, FaCheckCircle } from "react-icons/fa";
import { isSupportedCity, SUPPORTED_CITIES } from "@/lib/getSeoPage";
import styles from "./CitySelector.module.css";

interface CitySelectorProps {
  currentCategory?: string;
  onSelectCity?: (city: string) => void;
}

export default function CitySelector({
  currentCategory = "telegram-game-development",
  onSelectCity,
}: CitySelectorProps) {
  const router = useRouter();
  const [inputCity, setInputCity] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const featuredCities = [
    { name: "Noida", slug: "noida" },
    { name: "Mumbai", slug: "mumbai" },
    { name: "Delhi", slug: "delhi" },
    { name: "Bengaluru", slug: "bengaluru" },
    { name: "Hyderabad", slug: "hyderabad" },
    { name: "Gurgaon", slug: "gurgaon" },
    { name: "India", slug: "india" },
    { name: "London", slug: "london" },
    { name: "Dubai", slug: "dubai" },
  ];

  const handleValidateAndNavigate = (cityToTest: string) => {
    setErrorMsg(null);
    setSuccessMsg(null);

    const trimmed = cityToTest.trim();
    if (!trimmed) {
      setErrorMsg("Please enter a city or location name to check availability.");
      return;
    }

    const normalized = trimmed.toLowerCase().replace(/\s+/g, "-");
    const isAvailable = isSupportedCity(normalized);

    if (!isAvailable) {
      setErrorMsg(
        `Services are currently not available in "${trimmed}". Please select from our supported locations below.`
      );
      return;
    }

    setSuccessMsg(`Services available in "${trimmed}"! Redirecting...`);
    if (onSelectCity) {
      onSelectCity(normalized);
    } else {
      setTimeout(() => {
        router.push(`/${currentCategory}/${normalized}`);
      }, 600);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleValidateAndNavigate(inputCity);
    }
  };

  return (
    <div className={styles.selectorWrapper}>
      <div className={styles.titleLabel}>Check Location & Service Availability</div>
      <div className={styles.inputGroup}>
        <div className={styles.inputWrapper}>
          <FaSearch className={styles.searchIcon} />
          <input
            type="text"
            className={styles.searchInput}
            placeholder="Enter city (e.g. Noida, Mumbai, London, Dubai)..."
            value={inputCity}
            onChange={(e) => {
              setInputCity(e.target.value);
              if (errorMsg) setErrorMsg(null);
              if (successMsg) setSuccessMsg(null);
            }}
            onKeyDown={handleKeyDown}
          />
        </div>
        <button
          type="button"
          className={styles.checkBtn}
          onClick={() => handleValidateAndNavigate(inputCity)}
        >
          Check City
        </button>
      </div>

      {errorMsg && (
        <div className={styles.errorBanner} role="alert">
          <FaExclamationTriangle className={styles.errorIcon} />
          <span>{errorMsg}</span>
        </div>
      )}

      {successMsg && (
        <div className={styles.successBanner} role="status">
          <FaCheckCircle style={{ color: "#22C55E", fontSize: "16px" }} />
          <span>{successMsg}</span>
        </div>
      )}

      <div className={styles.chipSection}>
        <div className={styles.chipSectionTitle}>Available Cities in Dataset:</div>
        <div className={styles.chipsContainer}>
          {featuredCities.map((c) => (
            <button
              key={c.slug}
              type="button"
              className={styles.cityChip}
              onClick={() => {
                setInputCity(c.name);
                handleValidateAndNavigate(c.name);
              }}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
