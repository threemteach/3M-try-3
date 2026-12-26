import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Code2, GraduationCap, Layers, MessageCircle, PenTool, ShoppingBag } from "lucide-react";
import Navbar from "@/components/Navbar";
import JsonLd from "@/components/JsonLd";
import { SITE_NAME, SITE_PHONE, SITE_URL } from "@/lib/constants";
import { SERVICES, type ServiceData } from "@/lib/serviceData";
import HeroLogoBackground from "@/components/HeroLogoBackground";

const serviceIcons = {
  "web-development": Code2,
  "ui-ux-design": PenTool,
  "ecommerce-development": ShoppingBag,
  "digital-platforms": Layers,
  "educational-platforms": GraduationCap,
};

export default function ServiceLandingPage({
  service,
  isArabic,
}: {
  service: ServiceData;
  isArabic: boolean;
}) {
  const copy = isArabic ? service.ar : service.en;
  const prefix = isArabic ? "/ar" : "";
  const pagePath = `${prefix}/services/${service.slug}`;
  const Arrow = isArabic ? ArrowLeft : ArrowRight;
  const whatsappNumber = SITE_PHONE.replace(/\D/g, "");
  const whatsappText = encodeURIComponent(
    isArabic
      ? `مرحبًا 3M tech، أريد معرفة المزيد عن خدمة ${copy.eyebrow}.`
      : `Hello 3M tech, I would like to know more about ${copy.eyebrow}.`
  );

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE_URL}${pagePath}#service`,
      name: copy.title,
      description: copy.description,
      url: `${SITE_URL}${pagePath}`,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: ["Egypt", "Saudi Arabia", "United Arab Emirates", "Kuwait", "Qatar", "Bahrain", "Oman"],
      availableLanguage: ["Arabic", "English"],
      serviceType: copy.eyebrow,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: isArabic ? "الرئيسية" : "Home",
          item: `${SITE_URL}${prefix || "/"}`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: copy.eyebrow,
          item: `${SITE_URL}${pagePath}`,
        },
      ],
    },
  ];

  return (
    <div dir={isArabic ? "rtl" : "ltr"} className="service-page bg-[#f0edf5] text-[#302451]">
      <JsonLd data={jsonLd} />
      <Navbar />
      <section className="relative isolate overflow-hidden bg-[#302451] px-4 pb-20 pt-36 text-white sm:px-8 sm:pb-28 sm:pt-44 lg:px-12 lg:pb-32">
        <HeroLogoBackground />
        <div className="relative mx-auto max-w-[1180px] text-center">
          <div>
          <Link href={prefix || "/"} className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-white/75 hover:text-white">
            <Arrow className="h-4 w-4 rotate-180" aria-hidden="true" />
            {isArabic ? "الرئيسية" : "Home"}
          </Link>
          <p className="mb-5 text-sm font-bold tracking-[0.16em] text-[#cbbbf1] sm:text-base">
            {copy.eyebrow}
          </p>
          <h1 className="mx-auto max-w-[950px] text-[42px] font-black leading-[1.08] sm:text-[62px] lg:text-[78px]">
            {copy.title}
          </h1>
          <p className="mx-auto mt-7 max-w-[760px] text-base font-semibold leading-8 text-white/78 sm:text-xl sm:leading-9">
            {copy.description}
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link
              href={`${prefix}/contact`}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-[#302451] transition-transform hover:-translate-y-0.5"
            >
              {isArabic ? "ابدأ مشروعك" : "Start your project"}
              <Arrow className="h-4 w-4" />
            </Link>
            <Link
              href={`${prefix}/projects`}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 py-3 font-bold text-white backdrop-blur-md transition-colors hover:bg-white/15"
            >
              {isArabic ? "شاهد أعمالنا" : "Explore our work"}
            </Link>
          </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto grid max-w-[1180px] items-center gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#302451]/15 bg-white/80 px-4 py-1.5 text-xs font-black tracking-wide text-[#6b4fa6] shadow-2xs">
              <span aria-hidden="true">✦</span>
              <span>{isArabic ? "من الفكرة إلى نتيجة واضحة" : "From an idea to a clear outcome"}</span>
            </span>
            <h2 className="mt-4 text-3xl font-black leading-[1.2] text-[#302451] sm:text-5xl">
              {isArabic ? "نبني الحل حول عملك، لا حول قالب جاهز" : "Built around your business—not a generic template"}
            </h2>
            <p className="mt-5 max-w-[54ch] text-base font-semibold leading-8 text-[#302451]/75 sm:text-lg">
              {copy.intro}
            </p>
          </div>

          <div className="service-card-maximal relative overflow-hidden rounded-[28px] border border-white/30 p-6 text-white shadow-[0_24px_60px_-16px_rgba(36,24,68,0.38)] sm:p-8">
            <div aria-hidden="true" className="service-maximal-grid pointer-events-none absolute inset-0 opacity-75" />
            <div className="relative z-10">
              <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-4">
                <h2 className="text-xl font-black text-white sm:text-2xl">
                  {isArabic ? "النتائج التي نستهدفها" : "Outcomes we design for"}
                </h2>
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-xs font-bold text-[#d8caff]">
                  ✦
                </span>
              </div>

              <ul className="mt-5 space-y-3">
                {copy.outcomes.map((item, idx) => (
                  <li
                    key={item}
                    className="relative flex items-center gap-3.5 overflow-hidden rounded-2xl border border-white/12 bg-white/[0.08] px-4 py-4 backdrop-blur-md transition-colors duration-200 hover:border-white/25 hover:bg-white/[0.13]"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[#302451] shadow-xs">
                      <Check className="h-4 w-4" strokeWidth={3} />
                    </span>
                    <span className="relative z-10 min-w-0 flex-1 text-sm font-bold leading-7 text-white sm:text-[15px]">
                      {item}
                    </span>
                    <span
                      aria-hidden="true"
                      data-preserve-font="true"
                      style={{ fontFamily: '"MedulaOne", serif' }}
                      className="pointer-events-none shrink-0 select-none text-[46px] leading-none text-white/15 sm:text-[54px]"
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white/55 px-4 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-[1180px]">
          <div className="max-w-[720px]">
            <p className="text-sm font-black uppercase tracking-[0.14em] text-[#765cad]">
              {isArabic ? "نطاق الخدمة" : "What is included"}
            </p>
            <h2 className="mt-4 text-3xl font-black sm:text-5xl">
              {isArabic ? "كل ما تحتاجه للانتقال بثقة إلى الإطلاق" : "Everything needed to move confidently toward launch"}
            </h2>
          </div>
          <div className="mt-16 grid gap-x-4 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {copy.deliverables.map((item, index) => (
              <article key={item} className="service-scope-card relative grid min-h-32 place-items-center rounded-[24px] border border-[#302451]/10 bg-white px-6 py-8 text-center shadow-[0_16px_45px_rgba(48,36,81,.07)]">
                <span className="service-scope-number" dir="ltr">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="text-center text-lg font-black leading-7">{item}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-[1180px]">
          <h2 className="text-center text-3xl font-black sm:text-5xl">
            {isArabic ? "خدمات تساعد مشروعك على النمو" : "Related services for your next stage"}
          </h2>
          <div className="mx-auto mt-7 grid max-w-[980px] gap-3 sm:grid-cols-2 sm:gap-4">
            {SERVICES.filter((item) => item.slug !== service.slug).map((item) => {
              const itemCopy = isArabic ? item.ar : item.en;
              const Icon = serviceIcons[item.slug];
              return (
                <Link
                  key={item.slug}
                  href={`${prefix}/services/${item.slug}`}
                  className="group flex min-h-20 items-center gap-3 rounded-2xl border border-[#302451]/10 bg-white px-4 py-3 text-start text-[#302451] transition-colors hover:border-[#9179b1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#765cad] sm:gap-4 sm:px-5"
                >
                  <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#302451] text-white"><Icon size={21} strokeWidth={1.7} /></span>
                  <h3 className="min-w-0 flex-1 font-bold">{itemCopy.eyebrow}</h3>
                  <Arrow aria-hidden="true" size={19} className="shrink-0 text-[#765cad] group-hover:text-[#302451]" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-8 sm:pb-28 lg:px-12">
        <div className="mx-auto flex max-w-[1180px] flex-col items-start justify-between gap-8 rounded-[32px] bg-[#302451] p-7 text-white shadow-[0_14px_0_#876dca] sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-sm font-bold text-[#cbbbf1]">{SITE_NAME}</p>
            <h2 className="mt-2 text-3xl font-black leading-tight sm:text-4xl">
              {isArabic ? "لديك مشروع وتبحث عن شريك تقني؟" : "Have a project and need the right digital partner?"}
            </h2>
          </div>
          <a
            href={`https://wa.me/${whatsappNumber}?text=${whatsappText}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 font-black text-[#302451]"
          >
            <MessageCircle className="h-5 w-5" />
            {isArabic ? "تواصل عبر واتساب" : "Talk to us on WhatsApp"}
          </a>
        </div>
      </section>
    </div>
  );
}
