"use client";

import { useEffect } from "react";
import AOS from "aos";

import "aos/dist/aos.css";
export default function AosAnimate() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    AOS.init({
      duration: prefersReducedMotion ? 0 : 650,
      easing: "ease-out-cubic",
      offset: 32,
      once: true,
      disable: prefersReducedMotion,
    });
  }, []);

  return null;
}
