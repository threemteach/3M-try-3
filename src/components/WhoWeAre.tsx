import Image from "next/image";

const badges = [
  { label: "Growth", position: "left-[1%] top-[20%] -rotate-[14deg]" },
  { label: "Development", position: "left-[3%] top-[61%] -rotate-[12deg]" },
  { label: "Strategy", position: "right-[1%] top-[13%] -rotate-[9deg]" },
  { label: "Design", position: "right-0 top-[57%] rotate-[18deg]" },
];

const features = [
  {
    title: "User-Centered Design",
    icon: (
      <>
        <circle cx="12" cy="8" r="3.2" />
        <path d="M5.5 19c1.2-3.2 3.8-5 6.5-5s5.3 1.8 6.5 5" />
      </>
    ),
  },
  {
    title: "Scalable Development",
    icon: (
      <>
        <path d="M4 19v-5.5M9.5 19V9M15 19v-7M20 19V5" />
        <path d="m4 11.5 5.5-5.5 3.5 3 6-6.5M16 2h4v4" />
      </>
    ),
  },
  {
    title: "Long-Term Partnership",
    icon: (
      <>
        <circle cx="12" cy="12" r="8.2" />
        <path d="M12 7.5V12l3 2" />
      </>
    ),
  },
];

export default function WhoWeAre() {
  return (
    <section
      aria-labelledby="who-we-are-title"
      className="relative overflow-hidden bg-[#312354] px-3 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-16 lg:px-10 lg:pb-20 lg:pt-10"
    >
      <h2 id="who-we-are-title" className="sr-only">
        Who We Are
      </h2>

      <div className="relative mx-auto flex w-full max-w-[1120px] flex-col items-center">
        <div className="relative flex h-[330px] w-full max-w-[650px] items-center justify-center sm:h-[430px] sm:max-w-[850px] lg:h-[500px] lg:max-w-[1000px]">
          {badges.map((badge) => (
            <span
              key={badge.label}
              aria-hidden="true"
              className={`absolute z-10 flex h-[38px] w-[100px] items-center justify-center rounded-full border border-white/25 bg-white/10 text-[12px] font-medium text-white shadow-[0_8px_32px_rgba(0,0,0,.25),inset_0_1px_0_rgba(255,255,255,.2)] backdrop-blur-lg sm:h-[44px] sm:w-[116px] sm:text-sm ${badge.position}`}
            >
              {badge.label}
            </span>
          ))}

          <div className="relative h-[275px] w-[265px] sm:h-[390px] sm:w-[380px] lg:h-[485px] lg:w-[470px]">
            <Image
              src="/who-we-are.png"
              alt="Who We Are"
              fill
              sizes="(max-width: 640px) 265px, (max-width: 1024px) 380px, 470px"
              className="object-contain"
              priority
            />
          </div>
        </div>

        <p className="who-we-are-description mt-4 flex max-w-[860px] items-start gap-3 text-left text-[12px] leading-6 text-white sm:mt-5 sm:text-[15px] sm:leading-7 lg:text-base">
          <span className="mt-[5px] shrink-0 text-white" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"/></svg>
          </span>
          <span>
            We combine design, technology, and strategy to build digital products
            that help businesses launch faster, scale smarter, and stand out in a
            competitive market.
          </span>
        </p>

        <div className="mt-12 grid w-full max-w-[1040px] grid-cols-3 gap-2.5 sm:mt-14 sm:gap-4 lg:gap-6">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="who-we-are-card relative flex min-h-[68px] items-center justify-center rounded-[14px] bg-white px-2 pb-3 pt-6 text-center shadow-[0_6px_0_#8064bd,0_14px_20px_rgba(12,6,28,0.28)] sm:min-h-[82px] sm:rounded-[16px] sm:px-4 sm:pb-4 sm:pt-7 sm:shadow-[0_8px_0_#8064bd,0_18px_24px_rgba(12,6,28,0.28)]"
            >
              <span
                className="absolute -top-[18px] left-1/2 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full bg-white ring-[3px] ring-[#312354] shadow-[0_2px_8px_rgba(49,35,84,0.12)] sm:-top-[22px] sm:h-11 sm:w-11 sm:ring-4"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="h-[18px] w-[18px] stroke-[#312354] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.75] sm:h-[22px] sm:w-[22px]"
                >
                  {feature.icon}
                </svg>
              </span>
              <h3 className="text-balance text-[11px] font-bold leading-[1.35] text-[#312354] min-[390px]:text-[12px] sm:whitespace-nowrap sm:text-[13px] md:text-[14px] lg:text-base">
                {feature.title}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
