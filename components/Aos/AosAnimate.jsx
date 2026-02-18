"use client";

import { useEffect } from "react";
import AOS from "aos";

import "aos/dist/aos.css";
export default function AosAnimate() {
  useEffect(() => {
    AOS.init({
      duration: 500,
      easing: "ease-out",
      offset: 20,
    });
  }, []);

  return <></>;
}
