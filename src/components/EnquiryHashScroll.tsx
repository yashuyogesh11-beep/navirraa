"use client";

import { useEffect } from "react";
import { scrollToSection } from "@/lib/scroll";

/**
 * When the contact page is opened with #enquiry (for example from Request a
 * Quote on another page), land directly on the form below the sticky header.
 */
export function EnquiryHashScroll() {
  useEffect(() => {
    if (window.location.hash !== "#enquiry") return;

    let secondFrame = 0;
    const firstFrame = requestAnimationFrame(() => {
      scrollToSection("enquiry", { smooth: false });
      secondFrame = requestAnimationFrame(() => {
        scrollToSection("enquiry", { smooth: false });
      });
    });

    return () => {
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(secondFrame);
    };
  }, []);

  return null;
}
