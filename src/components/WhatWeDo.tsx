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
    image: "/services/software-optimization.png",
    hasCircle: false, // white circle is embedded in the image itself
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
            return (
              <article
                key={idx}
                dir="ltr"
                className={`relative w-full rounded-[24px] sm:rounded-[32px] border-[3px] border-white bg-[#302451] overflow-hidden flex ${
                  isReversed ? "flex-row-reverse" : "flex-row"
                }`}
                style={{ height: "clamp(180px, 45vw, 430px)" }}
              >
                {/* Text Content - 56% */}
                <div
                  className="service-card-copy flex flex-col justify-center min-w-0 z-10"
                  style={{
                    width: "56%",
                    paddingTop: "clamp(10px, 2.5vw, 40px)",
                    paddingBottom: "clamp(10px, 2.5vw, 40px)",
                    paddingLeft: isReversed
                      ? "clamp(8px, 2vw, 24px)"
                      : "clamp(14px, 3.5vw, 52px)",
                    paddingRight: isReversed
                      ? "clamp(14px, 3.5vw, 52px)"
                      : "clamp(8px, 2vw, 24px)",
                  }}
                >
                  <h3
                    style={{ fontFamily: '"MedulaOne", serif' }}
                    className="text-[clamp(19px,4.4vw,72px)] text-white leading-tight mb-1 sm:mb-2"
                  >
                    {service.title}
                  </h3>

                  <p
                    style={{ fontFamily: 'var(--font-sans)' }}
                    className="text-[clamp(9px,1.9vw,24px)] text-white/90 mb-1.5 sm:mb-3 leading-snug"
                  >
                    {service.description}
                  </p>

                  <ul
                    className="flex flex-col"
                    style={{ gap: "clamp(2px, 0.7vw, 10px)" }}
                  >
                    {service.features.map((feat, fIdx) => (
                      <li
                        key={fIdx}
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: "clamp(9px, 1.7vw, 22px)",
                        }}
                        className="flex items-center gap-1.5 sm:gap-2.5 text-white font-semibold"
                      >
                        <svg
                          viewBox="0 0 14 14"
                          fill="none"
                          className="shrink-0"
                          style={{
                            width: "clamp(9px, 1.2vw, 14px)",
                            height: "clamp(9px, 1.2vw, 14px)",
                          }}
                        >
                          <path
                            d="M2 7.5L5 10.5L12 3"
                            stroke="white"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        {feat}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`${prefix}${service.href}`}
                    className="mt-2 inline-flex w-fit items-center border-b border-white/55 text-[clamp(8px,1.4vw,16px)] font-bold text-white sm:mt-4"
                  >
                    Learn more
                    <span className="sr-only"> about {service.linkLabel}</span>
                  </Link>
                </div>

                {/* Image Area - 44% */}
                <div
                  className="relative shrink-0 h-full"
                  style={{ width: "44%" }}
                >
                  {/* White Circle (only for cards 1-3, card 4 has it embedded) */}
                  {service.hasCircle && (
                    <div
                      className="absolute rounded-full bg-white"
                      style={{
                        width: "clamp(150px, 38vw, 365px)",
                        height: "clamp(150px, 38vw, 365px)",
                        top: "50%",
                        left: isReversed ? "41%" : "59%",
                        transform: "translate(-50%, -50%)",
                      }}
                    />
                  )}

                  {/* Image */}
                  <div
                    className="absolute z-10"
                    style={
                      service.href === "/services/ui-ux-design"
                        ? { width: "188%", height: "157%", left: "-52%", bottom: "-18%" }
                        : service.hasCircle
                        ? {
                            width: isReversed ? "96%" : "104%",
                            height: "86%",
                            bottom: "0",
                            ...(isReversed
                              ? { left: "calc(2% + 50px)" }
                              : { right: "-5%" }),
                          }
                        : {
                            width: "88%",
                            height: "84%",
                            top: "50%",
                            left: "50%",
                            transform: "translate(-50%, -50%)",
                          }
                    }
                  >
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes={service.href === "/services/ui-ux-design" ? "(max-width: 1100px) 83vw, 910px" : "(max-width: 640px) 40vw, 480px"}
                      className={`object-contain ${
                        service.href === "/services/web-development"
                          ? "max-sm:origin-bottom-right max-sm:scale-[1.28]"
                          : service.href === "/services/ui-ux-design"
                          ? "max-sm:origin-[50%_88%] max-sm:scale-[1.2]"
                          : ""
                      } ${
                        service.hasCircle
                          ? isReversed
                            ? "object-left-bottom"
                            : "object-right-bottom"
                          : "object-center"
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
