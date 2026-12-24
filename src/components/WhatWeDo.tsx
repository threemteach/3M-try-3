"use client";

import Image from "next/image";
import Link from "next/link";
import ServiceCarousel from "@/components/ServiceCarousel";
import { useLanguage } from "@/components/LanguageProvider";

const services = [
  {
    title: "Web Development",
    description:
      "E-Commerce, Digital Platforms, Portfolio scalable websites built for performance and business growth.",
    features: [
      "Admin Dashboards",
      "Responsive Design",
      "SEO Optimized",
      "Fast Loading",
      "CMS Integration",
    ],
    image: "/services/web-development.png",
    hasCircle: true,
    href: "/services/web-development",
    linkLabel: "Web Development",
  },
  {
    title: "UI/UX Design",
    description: "Creating intuitive and engaging digital experiences.",
    features: [
      "User Research",
      "Wireframing",
      "Interactive Prototypes",
      "Design Systems",
    ],
    image: "/services/uiux-design.png",
    hasCircle: true,
    href: "/services/ui-ux-design",
    linkLabel: "UI/UX Design",
  },
  {
    title: "Maintenance & Support",
    description:
      "Keeping your products secure, updated, and running smoothly.",
    features: [
      "Performance Optimization",
      "Security Updates",
      "Bug Fixes",
      "Technical Support",
    ],
    image: "/services/maintenance.png",
    hasCircle: true,
    href: "/services/digital-platforms",
    linkLabel: "Digital Platforms",
  },
  {
    title: "Software Optimization",
    description: "Software tailored to your unique business needs.",
    features: [
      "Business Automation",
      "Management Systems",
      "Internal Tools",
      "API Integrations",
    ],
    image: "/services/software-optimization-laptop.png",
    hasCircle: true,
    href: "/services/digital-platforms",
    linkLabel: "Digital Platforms",
  },
];

export default function WhatWeDo() {
  const { isArabic } = useLanguage();
  const prefix = isArabic ? "/ar" : "";

  return (
    <>
    <section className="services-stack-section services-stack-intro relative w-full overflow-clip bg-[#f0edf5] px-4 py-16 sm:py-20 lg:py-24">
      <div className="max-w-[1100px] mx-auto">
        {/* Section Header */}
        <div className="mb-1 flex items-center justify-center gap-3 sm:gap-5">
          <span className="h-[2px] w-9 bg-[#302451]/65 sm:w-16" />
          <h2
            style={{ fontFamily: '"MedulaOne", serif' }}
            className="whitespace-nowrap text-center text-[38px] font-normal leading-none text-[#302451] sm:text-[48px]"
          >
            What We Do
          </h2>
          <span className="h-[2px] w-9 bg-[#302451]/65 sm:w-16" />
        </div>

        <p
          style={{ fontFamily: 'var(--font-sans)' }}
          className="mx-auto max-w-[500px] text-center text-[13px] font-semibold text-[#302451]/80 sm:text-[16px]"
        >
          Everything you need to bring your ideas to life.
        </p>

        <nav aria-label="Featured digital services" className="mt-5 flex flex-wrap justify-center gap-2">
          <Link href={`${prefix}/services/ecommerce-development`} className="rounded-full border border-[#302451]/15 bg-white/60 px-4 py-2 text-xs font-bold text-[#302451] transition-colors hover:bg-white sm:text-sm">
            E-Commerce Development
          </Link>
          <Link href={`${prefix}/services/digital-platforms`} className="rounded-full border border-[#302451]/15 bg-white/60 px-4 py-2 text-xs font-bold text-[#302451] transition-colors hover:bg-white sm:text-sm">
            Digital Platforms
          </Link>
          <Link href={`${prefix}/services/educational-platforms`} className="rounded-full border border-[#302451]/15 bg-white/60 px-4 py-2 text-xs font-bold text-[#302451] transition-colors hover:bg-white sm:text-sm">
            Educational Platforms
          </Link>
        </nav>

        <article className="method-feature">
          <h3>Our approach</h3>
          <div className="method-art">
            <Image
              src="/what we do char.png"
              alt=""
              fill
              sizes="(max-width: 639px) calc(100vw - 2rem), (max-width: 992px) 43vw, 414px"
              className="object-contain"
            />
          </div>
          <p>
            No random AI design directions—every product decision is intentional,
            researched, and connected to the client&apos;s business.
          </p>
        </article>

        {/* Service Cards */}
      </div>
    </section>
        <div>
        <div className="service-stack-panel">
        <section className="service-cards-region bg-[#f0edf5] px-4 pb-16 sm:pb-20 lg:pb-24">
        <div className="mx-auto max-w-[1100px]">
        <ServiceCarousel arabic={isArabic}>
          {services.map((service, idx) => {
            const isReversed = idx % 2 !== 0;
            const stepNumber = String(idx + 1).padStart(2, "0");
            return (
              <article
                key={idx}
                className={`service-card-maximal group relative w-full rounded-[24px] sm:rounded-[32px] border border-white/35 overflow-hidden flex flex-col md:flex-row transition-colors duration-300 hover:border-white/55 ${
                  isReversed ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* On-Brand Maximalist Decorative Layers */}
                <div aria-hidden="true" className="service-maximal-grid pointer-events-none absolute inset-0" />

                {/* Text Content */}
                <div className="service-card-copy relative z-10 flex flex-1 flex-col items-center justify-between gap-3 p-4 text-center md:items-start md:text-start sm:gap-4 sm:p-8 lg:p-11 md:w-[56%]">
                  <div className="flex flex-col items-center md:items-start">
                    <div className="mb-2 flex items-center justify-center gap-2.5 md:justify-start sm:mb-3">
                      <span
                        data-preserve-font="true"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-2.5 py-0.5 text-[10.5px] font-bold tracking-[0.16em] text-white sm:px-3 sm:py-1 sm:text-xs"
                      >
                        <span className="text-[#d8caff]">✦</span>
                        <span>{stepNumber}</span>
                      </span>
                      <span className="h-px w-8 bg-white/30 sm:w-10" />
                      <span aria-hidden="true" className="text-xs text-white/50">✦</span>
                    </div>

                    <h3
                      style={{ fontFamily: '"MedulaOne", serif' }}
                      className="bg-gradient-to-b from-white to-white/80 bg-clip-text text-transparent text-[24px] leading-[1.08] sm:text-[40px] lg:text-[56px] mb-1.5 sm:mb-2.5"
                    >
                      {service.title}
                    </h3>

                    <p
                      style={{ fontFamily: 'var(--font-sans)' }}
                      className="max-w-[46ch] text-[12.5px] leading-snug text-white/80 sm:text-[15.5px] sm:leading-relaxed lg:text-[17px]"
                    >
                      {service.description}
                    </p>
                  </div>

                  {/* On-Brand Feature Chips */}
                  <ul className="flex flex-wrap justify-center gap-1.5 md:justify-start sm:gap-2">
                    {service.features.map((feat, fIdx) => (
                      <li
                        key={fIdx}
                        style={{ fontFamily: 'var(--font-sans)' }}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.08] px-2.5 py-1 text-[11px] font-semibold text-white/95 backdrop-blur-sm transition-all duration-200 hover:border-white/30 hover:bg-white/[0.14] sm:gap-2 sm:px-3.5 sm:py-2 sm:text-[13px]"
                      >
                        <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-white/95 text-[#302451] sm:h-4 sm:w-4">
                          <svg
                            viewBox="0 0 14 14"
                            fill="none"
                            className="h-2 w-2 sm:h-2.5 sm:w-2.5"
                            aria-hidden="true"
                          >
                            <path
                              d="M2.5 7.5L5.2 10.2L11.5 3.5"
                              stroke="currentColor"
                              strokeWidth="2.3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-0.5 sm:pt-1">
                    <Link
                      href={`${prefix}${service.href}`}
                      className="group/btn inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-bold text-[#302451] shadow-[0_10px_25px_-6px_rgba(0,0,0,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#f0edf5] hover:shadow-[0_14px_30px_-6px_rgba(255,255,255,0.28)] sm:px-7 sm:py-3 sm:text-sm"
                    >
                      <span>Learn more</span>
                      <span className="sr-only"> about {service.linkLabel}</span>
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        className="rtl-arrow h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-1"
                        aria-hidden="true"
                      >
                        <path
                          d="M3.5 8H12.5M9 4.5L12.5 8L9 11.5"
                          stroke="currentColor"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </Link>
                  </div>
                </div>

                {/* Image Area */}
                <div className="relative flex h-[170px] w-full shrink-0 items-center justify-center sm:h-[250px] md:h-auto md:w-[44%]">
                  {/* Concentric Orbital Rings */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute rounded-full border border-dashed border-white/25 transition-transform duration-700 ease-out group-hover:rotate-12 group-hover:scale-105"
                    style={{
                      width: "clamp(155px, 38vw, 390px)",
                      height: "clamp(155px, 38vw, 390px)",
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute rounded-full border border-white/15"
                    style={{
                      width: "clamp(172px, 41vw, 420px)",
                      height: "clamp(172px, 41vw, 420px)",
                    }}
                  />

                  {/* Brand Starburst Accents */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3 end-6 text-base text-white/60 transition-transform duration-500 group-hover:rotate-45 group-hover:scale-125 sm:top-6 sm:end-8 sm:text-xl"
                  >
                    ✦
                  </span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-4 start-5 text-sm text-[#d8caff]/70 transition-transform duration-500 group-hover:-rotate-45 group-hover:scale-125 sm:bottom-7 sm:start-6 sm:text-base"
                  >
                    ✦
                  </span>

                  {/* White Circle (cards 1-3) */}
                  {service.hasCircle && (
                    <div
                      className="service-card-circle absolute rounded-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      style={{
                        width: "clamp(135px, 34vw, 345px)",
                        height: "clamp(135px, 34vw, 345px)",
                        background: "radial-gradient(circle at 35% 30%, #ffffff 0%, #f5f2fb 78%, #eae3f7 100%)",
                        boxShadow: "0 0 0 10px rgba(255,255,255,0.06), 0 24px 48px rgba(14,8,30,0.42), inset 0 -8px 18px rgba(120,96,184,0.1)",
                      }}
                    />
                  )}

                  {/* Mockup Image */}
                  <div
                    className={`relative z-10 transition-transform duration-500 ease-out ${
                      service.image === "/services/maintenance.png"
                        ? "origin-bottom group-hover:scale-[1.03]"
                        : "group-hover:-translate-y-1.5 group-hover:scale-[1.03]"
                    }`}
                    style={
                      service.href === "/services/ui-ux-design"
                        ? {
                            position: "absolute",
                            width: "160%",
                            height: "150%",
                            left: "50%",
                            top: "50%",
                            transform: "translate(-57.2%, -64%)",
                          }
                        : service.image === "/services/maintenance.png"
                        ? {
                            position: "absolute",
                            width: "92%",
                            height: "96%",
                            bottom: "0",
                            left: "50%",
                            transform: "translateX(-50%)",
                          }
                        : { width: "88%", height: "86%" }
                    }
                  >
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes={service.href === "/services/ui-ux-design" ? "(max-width: 1100px) 83vw, 910px" : "(max-width: 640px) 80vw, 480px"}
                      className={`object-contain drop-shadow-[0_18px_28px_rgba(18,10,36,0.35)] ${
                        service.image === "/services/maintenance.png" ? "object-bottom" : "object-center"
                      }`}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </ServiceCarousel>
        </div>
        </section>
        </div>
        </div>
    </>
  );
}
