import React from "react";

const Footer = () => (
  <footer
    className="
    w-full
    flex
    items-center
    justify-center
    px-4
    py-3
    shadow-md
    text-center
  "
    style={{
      backgroundColor: "var(--color-primary-700)",
      color: "var(--color-text-light)",
    }}
  >
    <p className="text-xs sm:text-sm md:text-base leading-relaxed">
      &copy; 2026 Bansari Panchal. All Rights Reserved.
    </p>
  </footer>
);

export default Footer;
