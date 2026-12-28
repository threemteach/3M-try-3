import Image from "next/image";
import { Check, MessageCircle, Sparkles } from "lucide-react";
import Navbar from "./Navbar";
import { getCatalog } from "@/lib/catalog";
import { getDefaultWhatsAppMessage, getWhatsAppUrl } from "@/lib/constants";
import PlanBillingFilter from "./PlanBillingFilter";
import { getPageVisibility } from "@/lib/page-visibility";
import { notFound } from "next/navigation";

export default async function CatalogPage({
  kind,
  arabic = false,
}: {
  kind: "plans" | "templates";
  arabic?: boolean;
}) {
  const visibility = await getPageVisibility();
  if (!visibility[kind]) notFound();
  const { items, unavailable } = await getCatalog(kind);
  const plans = kind === "plans";
  const title = plans
    ? arabic
      ? "خطط الاشتراك"
      : "Subscription Plans"
    : arabic
      ? "الثيمات الجاهزة"
      : "Themes";
  const subtitle = plans
    ? arabic
      ? "اختر الباقة المناسبة لمرحلة نمو مشروعك مع دعم فني وتطوير مستمر."
      : "Flexible packages tailored to launch, scale, and maintain your digital product."
    : arabic
      ? "ثيمات احترافية جاهزة للإطلاق السريع بأعلى جودة وتصميم متجاوب."
      : "Production-ready website themes crafted for speed, conversion, and polish.";
  const eyebrow = plans
    ? arabic
      ? "خطط مرنة لنمو أعمالك"
      : "Flexible Plans"
    : arabic
      ? "ثيمات جاهزة للإطلاق"
      : "Ready-to-Launch Themes";
  const GridWrapper = plans ? PlanBillingFilter : PlainGridWrapper;

  return (
    <div
      dir={arabic ? "rtl" : "ltr"}
      className={`catalog-page min-h-screen bg-[#f5f3f8] text-[#302451] ${
        plans ? "catalog-plans" : "catalog-templates"
      }`}
    >
      <Navbar />

      {/* Hero Header */}
      <section className="relative isolate overflow-hidden bg-[#302451] px-5 pb-16 pt-28 text-white sm:pb-24 sm:pt-40">
        <Image
          src="/project-logo-outline.svg"
          alt=""
          fill
          className="pointer-events-none -z-10 object-cover opacity-[0.08] sm:opacity-[0.14]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-[#8b5cf6]/25 blur-3xl"
        />
        <div className="relative z-10 mx-auto max-w-[1120px] text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold tracking-wide text-[#e6dcf8] backdrop-blur-md">
            <span aria-hidden="true">✦</span>
            <span>{eyebrow}</span>
          </span>
          <h1
            style={arabic ? undefined : { fontFamily: '"MedulaOne", serif' }}
            className={`mt-5 leading-tight text-white ${
              arabic
                ? "text-4xl font-black sm:text-6xl"
                : "text-[64px] tracking-tight sm:text-[108px]"
            }`}
          >
            {title}
          </h1>
          <p className="mx-auto mt-4 max-w-[56ch] text-sm leading-7 text-white/80 sm:text-base">
            {subtitle}
          </p>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="mx-auto max-w-[1180px] px-5 py-12 pb-[calc(6rem+env(safe-area-inset-bottom))] sm:py-16">
        {!items.length && (
          <div
            role="status"
            className="rounded-3xl border border-[#302451]/10 bg-white px-6 py-16 text-center shadow-xs"
          >
            <p className="text-base font-bold text-[#302451]">
              {unavailable
                ? arabic
                  ? "القائمة غير متاحة حاليًا، تواصل معنا لمعرفة التفاصيل."
                  : "The catalog is currently unavailable. Contact us for details."
                : arabic
                  ? "نعمل على تجهيز خيارات جديدة. تواصل معنا لمناقشة مشروعك."
                  : "New options are on the way. Contact us to discuss your project."}
            </p>
          </div>
        )}

        <GridWrapper arabic={arabic} periods={items.map((item) => item.period)}>
          <div
            className="mx-auto grid max-w-[1116px] grid-cols-1 items-end gap-6 pt-4 md:grid-cols-2 lg:grid-cols-3"
          >
            {items.map((item) => {
              const name = arabic ? item.title_ar || item.title : item.title;
              const description = arabic
                ? item.description_ar || item.description
                : item.description;
              const features =
                arabic && item.features_ar.length ? item.features_ar : item.features;
              const message = arabic
                ? `مرحبًا، أريد ${plans ? "الاشتراك في خطة" : "اختيار ثيم"} ${name}. السعر المعروض: ${item.price} ${item.currency} (${item.period}).`
                : `Hello, I am interested in ${plans ? "the plan" : "the theme"} "${name}". Listed price: ${item.price} ${item.currency} (${item.period}).`;
              const periodLabel =
                item.period === "monthly"
                  ? arabic
                    ? "/ شهريًا"
                    : "/ mo"
                  : item.period === "yearly"
                    ? arabic
                      ? "/ سنويًا"
                      : "/ yr"
                    : arabic
                      ? "دفعة واحدة"
                      : "one-time";

              const formattedPrice = new Intl.NumberFormat("en-US").format(item.price);
              const displayPrice = item.currency === "USD" ? `$${formattedPrice}` : formattedPrice;

              if (plans) {
                const planPeriodText =
                  item.period === "monthly"
                    ? arabic
                      ? "شهري"
                      : "Monthly"
                    : item.period === "yearly"
                      ? arabic
                        ? "سنوي"
                        : "Yearly"
                      : arabic
                        ? "مرة واحدة"
                        : "One-time";

                return (
                  <article
                    key={item.id}
                    data-period={item.period}
                    data-featured={item.is_featured}
                    className={`group relative mx-auto flex w-full max-w-[380px] flex-col overflow-hidden rounded-[25px] bg-white shadow-[0_20px_50px_-16px_rgba(34,24,62,0.22)] transition-all duration-300 hover:-translate-y-1 md:max-w-none ${
                      item.is_featured ? "ring-2 ring-[#302451]/15" : "border border-[#302451]/10"
                    }`}
                  >
                    {/* Top "Most Popular" White Tab (for featured plan) */}
                    {item.is_featured && (
                      <div className="flex h-[32px] items-center justify-center gap-1.5 bg-white text-[12px] font-extrabold text-[#302451]">
                        <Sparkles size={13} className="text-[#302451]" />
                        <span>{arabic ? "الأكثر اختيارًا" : "Most Popular"}</span>
                      </div>
                    )}

                    {/* Purple Header with 3M Pattern */}
                    <div className="relative flex h-[136px] items-center justify-center overflow-hidden rounded-t-[25px] bg-[#322653] px-5 pb-6">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-[0.07]"
                        style={{
                          backgroundImage: 'url("/3m_logo.png")',
                          backgroundSize: "96px auto",
                          backgroundRepeat: "repeat",
                        }}
                      />
                      <h2
                        data-preserve-font={arabic ? undefined : "true"}
                        style={
                          arabic
                            ? undefined
                            : { fontFamily: '"Kufam", sans-serif', fontWeight: 900 }
                        }
                        className={`relative z-10 text-center leading-tight text-white ${
                          arabic ? "text-2xl font-black sm:text-3xl" : "text-[40px] sm:text-[46px]"
                        }`}
                      >
                        {name}
                      </h2>
                    </div>

                    {/* White Content Sheet */}
                    <div className="relative z-10 -mt-6 flex flex-1 flex-col rounded-[25px] bg-white px-6 pb-6 pt-7 text-[#322653] sm:px-7">
                      {/* Centered Price in Kufam Black */}
                      <div className="text-center">
                        <div
                          dir="ltr"
                          data-latin-text="true"
                          style={{ fontFamily: '"Kufam", sans-serif', fontWeight: 900 }}
                          className="text-[48px] leading-none tracking-tight text-[#322653] sm:text-[54px]"
                        >
                          {displayPrice}
                        </div>
                        <p className="mt-1.5 text-xs font-bold tracking-wide text-[#322653]/80 sm:text-sm">
                          {item.currency}/{planPeriodText}
                        </p>
                      </div>

                      {description.trim() &&
                        description.trim().toLowerCase() !== name.trim().toLowerCase() && (
                          <p className="mt-3 text-center text-xs leading-5 text-[#625b70]">
                            {description}
                          </p>
                        )}

                      {/* Fading Gradient Divider */}
                      <div
                        aria-hidden="true"
                        className="my-5 h-px w-full"
                        style={{
                          background:
                            "linear-gradient(90deg, rgba(50,38,83,0) 0%, rgba(50,38,83,0.45) 48%, rgba(111,85,185,0) 100%)",
                        }}
                      />

                      {/* Features Checklist */}
                      {features.some((feature) => feature.trim()) && (
                        <ul className="mb-7 space-y-3">
                          {features
                            .filter((feature) => feature.trim())
                            .map((feature, i) => (
                              <li
                                key={i}
                                className="flex items-center gap-2.5 text-sm font-semibold leading-6 text-[#302451]"
                              >
                                <Check
                                  className="h-4 w-4 shrink-0 text-[#302451]"
                                  strokeWidth={2.2}
                                />
                                <span>{feature}</span>
                              </li>
                            ))}
                        </ul>
                      )}

                      {/* Pill CTA Button */}
                      <a
                        href={getWhatsAppUrl(message)}
                        target="_blank"
                        rel="noreferrer"
                        className="liquid-glass-dark mt-auto inline-flex h-[47px] w-full items-center justify-center rounded-full px-6 text-sm font-bold text-white"
                      >
                        {arabic ? "اشترك الآن" : "Subscribe Now"}
                      </a>
                    </div>
                  </article>
                );
              }

              const cleanDescription =
                description.trim() &&
                description.trim().toLowerCase() !== name.trim().toLowerCase()
                  ? description
                  : "";

              return (
                <article
                  key={item.id}
                  data-period={item.period}
                  data-featured={item.is_featured}
                  className={`group relative mx-auto flex w-full max-w-[357px] flex-col overflow-hidden rounded-[25px] bg-white shadow-[0_20px_50px_-16px_rgba(34,24,62,0.28)] transition-all duration-300 hover:-translate-y-1 md:max-w-none ${
                    item.is_featured ? "ring-2 ring-[#302451]/15" : "border border-[#302451]/10"
                  }`}
                >
                  {item.is_featured && (
                    <div className="flex h-8 items-center justify-center gap-1.5 bg-white px-4 text-xs font-bold text-[#302451]">
                      <Sparkles className="h-3.5 w-3.5 fill-[#302451] text-[#302451]" />
                      <span>{arabic ? "الأكثر اختيارًا" : "Most Popular"}</span>
                    </div>
                  )}

                  {/* Top Template Preview Image */}
                  <div className="relative h-[200px] w-full overflow-hidden rounded-t-[25px] bg-[#1e1633] sm:h-[210px]">
                    {item.image_url ? (
                      <>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.image_url}
                          alt={name}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </>
                    ) : (
                      <div className="h-full w-full bg-gradient-to-br from-[#3d2f63] to-[#261c42]" />
                    )}
                  </div>

                  {/* Overlapping Purple Body Sheet */}
                  <div className="relative z-10 -mt-6 flex flex-1 flex-col overflow-hidden rounded-[25px] bg-[#322653] px-6 pb-6 pt-7 text-white">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-[0.055]"
                      style={{
                        backgroundImage: "url('/3m_logo.png')",
                        backgroundSize: "130px auto",
                        backgroundRepeat: "repeat",
                        transform: "rotate(-12deg) scale(1.25)",
                      }}
                    />

                    <div className="relative z-10 text-start">
                      <h2 className="break-words text-[30px] font-black leading-[1.1] tracking-tight text-white sm:text-[34px]">
                        {name}
                      </h2>
                      {cleanDescription && (
                        <p className="mt-1.5 line-clamp-2 text-xs font-medium leading-5 text-white/85">
                          {cleanDescription}
                        </p>
                      )}
                    </div>

                    {/* Fading White Divider */}
                    <div
                      className="relative z-10 my-4 h-px w-full"
                      style={{
                        background:
                          "linear-gradient(90deg, rgba(50,38,83,0) 0%, rgba(255,255,255,0.85) 48%, rgba(111,85,185,0) 100%)",
                      }}
                    />

                    {/* Features Checklist */}
                    {features.some((feature) => feature.trim()) && (
                      <ul className="relative z-10 mb-5 space-y-2.5 text-start">
                        {features
                          .filter((feature) => feature.trim())
                          .map((feature, i) => (
                            <li
                              key={i}
                              className="flex items-center gap-2.5 text-sm font-semibold leading-6 text-white"
                            >
                              <Check
                                className="h-4 w-4 shrink-0 text-white"
                                strokeWidth={2.2}
                              />
                              <span>{feature}</span>
                            </li>
                          ))}
                      </ul>
                    )}

                    {/* Bottom Divider + Price + Actions */}
                    <div className="relative z-10 mt-auto pt-2">
                      <div
                        className="mb-4 h-px w-full"
                        style={{
                          background:
                            "linear-gradient(90deg, rgba(50,38,83,0) 0%, rgba(255,255,255,0.85) 48%, rgba(111,85,185,0) 100%)",
                        }}
                      />

                      <div className="mb-5 flex justify-start" dir="ltr">
                        <div className="flex w-fit items-baseline gap-1.5" dir="ltr">
                          <span
                            data-latin-text="true"
                            style={{ fontFamily: '"Kufam", sans-serif', fontWeight: 900 }}
                            className="text-[44px] leading-none tracking-tight text-white"
                          >
                            {displayPrice}
                          </span>
                          <span
                            data-latin-text="true"
                            className="text-sm font-bold text-white/90"
                          >
                            /{item.currency}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5">
                        {item.preview_url && (
                          <a
                            href={item.preview_url}
                            target="_blank"
                            rel="noreferrer"
                            className="glass-pill inline-flex h-[47px] shrink-0 items-center justify-center rounded-full px-5 text-sm font-bold text-white"
                          >
                            {arabic ? "معاينة" : "Preview"}
                          </a>
                        )}
                        <a
                          href={getWhatsAppUrl(message)}
                          target="_blank"
                          rel="noreferrer"
                          className="glass-pill inline-flex h-[47px] flex-1 items-center justify-center rounded-full px-5 text-sm font-bold text-white"
                        >
                          {arabic ? "اشترك الآن" : "Subscribe Now"}
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </GridWrapper>

        <div className="mt-14 flex justify-center">
          <a
            href={getWhatsAppUrl(getDefaultWhatsAppMessage(arabic))}
            target="_blank"
            rel="noreferrer"
            className="liquid-glass-dark inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-sm font-bold text-white"
          >
            <MessageCircle className="h-4 w-4" />
            <span>
              {arabic
                ? "تحتاج مساعدة في الاختيار؟ تواصل معنا"
                : "Need help choosing? Talk to us"}
            </span>
          </a>
        </div>
      </section>
    </div>
  );
}

function PlainGridWrapper({
  children,
}: {
  children: React.ReactNode;
  arabic: boolean;
  periods: string[];
}) {
  return <>{children}</>;
}
