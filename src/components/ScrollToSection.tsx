import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollToSection() {
  const { pathname, hash, key } = useLocation();

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const frame = requestAnimationFrame(() => {
      if (hash) {
        const element = document.getElementById(
          hash.substring(1)
        );

        if (element) {
          element.scrollIntoView({
            behavior: prefersReducedMotion
              ? "instant"
              : "smooth",
            block: "start",
          });

          return;
        }
      }

      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant",
      });
    });

    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key]);

  return null;
}

export default ScrollToSection;