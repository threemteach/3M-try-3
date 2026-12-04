"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import styles from "./StudioStatement.module.css";

const copy = {
  ar: [
    "أكثر من مجرد شركة برمجيات. نحن الشريك التقني الذي يحوّل رؤيتك إلى واقع رقمي استثنائي.",
    { accent: "نبتكر، نصمم، ونطوّر حلولًا رقمية" }, "تجمع بين",
    { accent: "الإبداع والدقة الهندسية والأداء الفائق." },
    "رحلتنا معك لا تنتهي عند الإطلاق، بل تبدأ منه، لأن",
    { accent: "نجاحك" }, "هو امتداد", { accent: "لنجاحنا." },
  ],
  en: [
    "More than a software company. We’re the technology partner that brings your vision to life. We",
    { accent: "design and build digital products" }, "that combine",
    { accent: "creativity, precise engineering, and exceptional performance." },
    "Our partnership doesn’t end at launch. That’s where it begins, because",
    { accent: "your success" }, "is part of", { accent: "ours." },
  ],
};

export default function StudioStatement() {
  const { language } = useLanguage();
  const paragraph = useRef<HTMLParagraphElement>(null);
  const words = copy[language].flatMap(part =>
    (typeof part === "string" ? part : part.accent).split(" ").map(word => ({ word, accent: typeof part !== "string" }))
  );
  const count = words.length;

  useEffect(() => {
    const node = paragraph.current;
    if (!node) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = -1;
    const update = () => {
      frame = 0;
      const { top, bottom } = node.getBoundingClientRect();
      const viewport = document.documentElement.clientHeight;
      // Start revealing once the paragraph top reaches the middle of the viewport.
      const progress = Math.max(0, Math.min(1, (viewport * 0.5 - top) / Math.max(bottom - top, viewport * 0.35)));
      if (progress === last) return;
      last = progress;
      node.style.setProperty("--read-position", String(progress * (count + 3)));
    };
    const schedule = () => {
      if (!frame && !motion.matches) frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(node);
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, [count]);

  return (
    <div id="studio-statement" className={styles.band} lang={language} dir={language === "ar" ? "rtl" : "ltr"}>
      <div className={styles.stage}>
        <p ref={paragraph} className={styles.copy}>
          {words.map(({ word, accent }, index) => (
            <span key={index} className={accent ? styles.accent : undefined} style={{ "--word": index } as CSSProperties}>
              {word}{index < count - 1 ? " " : ""}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
