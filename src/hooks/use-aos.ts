import { useEffect } from "react";

export function useAOS() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".aos");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const el = e.target as HTMLElement;
            const delay = el.dataset.delay;
            if (delay) el.style.animationDelay = `${delay}ms`;
            el.classList.add("in-view");
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}
