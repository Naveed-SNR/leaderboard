"use client";

import { useEffect } from "react";

export function FirefoxDetector() {
  useEffect(() => {
    if (typeof navigator !== "undefined" && /Firefox/i.test(navigator.userAgent)) {
      document.documentElement.classList.add("browser-firefox");
    }
  }, []);
  return null;
}
