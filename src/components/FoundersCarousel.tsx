"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { useDrag } from "@use-gesture/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import {
  FacebookIcon,
  InstagramIcon,
  socialIconButtonClass,
} from "@/components/SocialIcons";

export type FounderMember = {
  name: string;
  nameAr: string;
  jobTitle: string;
  jobTitleAr: string;
  instagram: string;
  facebook: string;
};

export default function FoundersCarousel({
  members,
}: {
  members: FounderMember[];
}) {
  const { isArabic } = useLanguage();
  const count = members.length;
  const stageRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [spreadPhase, setSpreadPhase] = useState<"stacked" | "fanned" | "settled">("stacked");
  const [reducedMotion, setReducedMotion] = useState(false);
  const spreadRef = useRef(0);
  const targetRef = useRef(0);
  const manualOpenRef = useRef(false);
  const rafRef = useRef(0);

  const syncStageSpread = useCallback((value: number) => {
    stageRef.current?.style.setProperty("--spread", value.toFixed(4));
    const nextPhase = value >= 0.995 ? "settled" : value >= 0.5 ? "fanned" : "stacked";
    setSpreadPhase((current) => (current === nextPhase ? current : nextPhase));
  }, []);

  const stepTo = useCallback(
    (nextIndex: number) => {
      if (!count) return;
      manualOpenRef.current = true;
      targetRef.current = 1;
      if (spreadRef.current < 0.995) {
        spreadRef.current = 1;
        syncStageSpread(1);
      }
      setActive(((nextIndex % count) + count) % count);
    },
    [count, syncStageSpread]
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const applyMotionPref = () => {
      setReducedMotion(media.matches);
      if (media.matches) {
        spreadRef.current = 1;
        targetRef.current = 1;
        syncStageSpread(1);
      }
    };
    applyMotionPref();
    media.addEventListener("change", applyMotionPref);
    return () => media.removeEventListener("change", applyMotionPref);
  }, [syncStageSpread]);

  useEffect(() => {
    if (reducedMotion) return;

    const animate = () => {
      const diff = targetRef.current - spreadRef.current;
      if (Math.abs(diff) <= 0.004) {
        spreadRef.current = targetRef.current;
        syncStageSpread(targetRef.current);
        rafRef.current = 0;
        return;
      }
      spreadRef.current += diff * 0.16;
      syncStageSpread(spreadRef.current);
      rafRef.current = window.requestAnimationFrame(animate);
    };

    const kick = () => {
      if (!rafRef.current) {
        rafRef.current = window.requestAnimationFrame(animate);
      }
    };

    const updateTarget = () => {
      const stage = stageRef.current;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const startTop = vh * 0.94;
      const endTop = Math.max(24, Math.min(vh * 0.44, vh - rect.height - 24));

      if (rect.top > startTop) {
        manualOpenRef.current = false;
      }

      if (manualOpenRef.current) {
        targetRef.current = 1;
      } else {
        const raw = (startTop - rect.top) / Math.max(120, startTop - endTop);
        targetRef.current = Math.max(0, Math.min(1, raw));
      }
      kick();
    };

    updateTarget();
    window.addEventListener("scroll", updateTarget, { passive: true });
    window.addEventListener("resize", updateTarget);
    const observer = new ResizeObserver(updateTarget);
    if (stageRef.current) observer.observe(stageRef.current);

    return () => {
      window.removeEventListener("scroll", updateTarget);
      window.removeEventListener("resize", updateTarget);
      observer.disconnect();
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, [reducedMotion, syncStageSpread]);

  const bindDrag = useDrag(
    ({ last, movement: [x], swipe: [swipeX], canceled }) => {
      if (last && !canceled && (Math.abs(x) > 40 || swipeX)) {
        const direction = (x || swipeX) < 0 ? 1 : -1;
        stepTo(active + direction);
      }
    },
    { axis: "x", filterTaps: true, threshold: 10, pointer: { touch: true } }
  );

  function getRadialOffset(index: number) {
    let offset = index - active;
    if (offset > Math.floor(count / 2)) offset -= count;
    if (offset < -Math.floor(count / 2)) offset += count;
    return offset;
  }

  const isStacked = spreadPhase === "stacked";
  const isSettled = spreadPhase === "settled";

  return (
    <div
      dir="ltr"
      className="founders-radial-carousel mt-8 sm:mt-10"
      role="region"
      aria-roledescription="carousel"
      aria-label={isArabic ? "المؤسسون" : "Founders"}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          stepTo(active + 1);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          stepTo(active - 1);
        }
      }}
    >
      <div
        ref={stageRef}
        {...bindDrag()}
        data-settled={isSettled ? "true" : "false"}
        className="founders-radial-stage relative mx-auto max-w-[960px]"
      >
        {members.map((member, index) => {
          const offset = getRadialOffset(index);
          const isCenter = offset === 0;
          const zIndex = isStacked
            ? count - index
            : isCenter
              ? count + 2
              : count - Math.abs(offset);

          return (
            <article
              key={member.name}
              dir={isArabic ? "rtl" : "ltr"}
              data-active={isCenter ? "true" : "false"}
              onClick={() => {
                if (!isCenter || isStacked) stepTo(index);
              }}
              style={
                {
                  "--stack-depth": index,
                  "--radial-slot": offset,
                  "--radial-abs": Math.abs(offset),
                  zIndex,
                } as CSSProperties
              }
              className={`founders-radial-card flex min-w-0 flex-col items-center justify-between rounded-[22px] border p-6 text-center sm:rounded-[26px] sm:p-7 ${
                isCenter
                  ? "border-white/30 bg-[#463670] shadow-[0_24px_48px_rgba(12,6,28,0.45)]"
                  : "cursor-pointer border-white/15 bg-[#382a5c] shadow-[0_14px_30px_rgba(12,6,28,0.34)]"
              }`}
            >
              <div>
                <h3 className="break-words text-lg font-bold text-white sm:text-xl">
                  {isArabic ? member.nameAr : member.name}
                </h3>
                <p className="mt-2 text-xs leading-5 text-white/80 sm:text-sm">
                  {isArabic ? member.jobTitleAr : member.jobTitle}
                </p>
              </div>

              <nav
                aria-label="Social media"
                className={`mt-6 flex items-center justify-center gap-4 ${
                  isCenter && !isStacked ? "" : "pointer-events-none"
                }`}
              >
                <a
                  href={member.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  tabIndex={isCenter && !isStacked ? undefined : -1}
                  className={socialIconButtonClass}
                >
                  <InstagramIcon />
                </a>
                <a
                  href={member.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  tabIndex={isCenter && !isStacked ? undefined : -1}
                  className={socialIconButtonClass}
                >
                  <FacebookIcon />
                </a>
              </nav>
            </article>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => stepTo(active - 1)}
          aria-label={isArabic ? "المؤسس السابق" : "Previous founder"}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white hover:text-[#302451]"
        >
          <ChevronLeft size={18} />
        </button>

        <div className="flex items-center gap-2">
          {members.map((member, index) => (
            <button
              key={member.name}
              type="button"
              onClick={() => stepTo(index)}
              aria-label={isArabic ? member.nameAr : member.name}
              aria-current={active === index ? "true" : undefined}
              className={`h-2 rounded-full transition-all duration-300 ${
                active === index ? "w-7 bg-white" : "w-2.5 bg-white/35 hover:bg-white/60"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => stepTo(active + 1)}
          aria-label={isArabic ? "المؤسس التالي" : "Next founder"}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white hover:text-[#302451]"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
