import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { faqItems, teamMembers } from "@/lib/aboutData";
import { SITE_NAME, SITE_URL } from "@/lib/constants";
import JsonLd from "@/components/JsonLd";
import { localizedAlternates } from "@/lib/seo";
import { CalendarDays, Globe2, Layers, MapPin, Plus, Timer } from "lucide-react";
import HeroLogoBackground from "@/components/HeroLogoBackground";
import {
  FacebookIcon,
  InstagramIcon,
  socialIconButtonClass,
} from "@/components/SocialIcons";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet the 3M tech team in Egypt. We design and build custom web applications, e-commerce platforms, Shopify stores, MVPs, and UI/UX experiences.",
  alternates: localizedAlternates("/about"),
  openGraph: {
    title: "About 3M tech | Digital Product Team in Egypt",
    description:
      "Meet the team behind 3M tech and discover how we turn business goals into intentional, scalable digital products.",
    url: `${SITE_URL}/about`,
    siteName: SITE_NAME,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "About 3M tech | Digital Product Team in Egypt",
    description:
      "Meet the team behind 3M tech and discover how we build intentional, scalable digital products.",
  },
};

const services = [
  {
    number: "01",
    title: "Custom Web Applications",
    text: "Dashboards, booking systems, internal tools, and customer portals engineered around real business workflows.",
  },
  {
    number: "02",
    title: "E-Commerce Platforms",
    text: "Fast, conversion-focused stores with secure payments and experiences tailored to Egypt and the Middle East.",
  },
  {
    number: "03",
    title: "Shopify Store Setup",
    text: "Professional storefronts with custom themes, product configuration, shipping, and payment integrations.",
  },
  {
    number: "04",
    title: "MVP Development",
    text: "Focused products that help founders validate an idea quickly with real customers, partners, and investors.",
  },
  {
    number: "05",
    title: "UI/UX Design",
    text: "Research-led wireframes, Figma interfaces, prototypes, design systems, and developer-ready handoff.",
  },
];

const principles = [
  {
    title: "No random AI designs",
    text: "AI may support parts of the workflow, but it never replaces research, brand understanding, product thinking, or human creative judgment.",
  },
  {
    title: "Business before features",
    text: "Every decision starts with the result your product needs to create—not a checklist of trendy technology.",
  },
  {
    title: "Design and engineering together",
    text: "Designers and developers work as one team so the final experience stays true to the original idea.",
  },
  {
    title: "Clear, measurable delivery",
    text: "Focused scopes, visible progress, responsive communication, and practical milestones from discovery to launch.",
  },
];

function Flourish({ flip = false }: { flip?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`hidden h-[8px] w-[74px] bg-[#75678b] sm:block ${flip ? "rotate-180" : ""}`}
      style={{ clipPath: "polygon(0 15%, 100% 42%, 100% 58%, 0 85%)" }}
    />
  );
}

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function About() {
  return (
    <div className="about-page">
      <JsonLd data={faqJsonLd} />
      <Navbar />
      <section className="relative isolate min-h-[620px] overflow-hidden bg-[#302451] px-4 pb-20 pt-24 text-white sm:min-h-[700px] sm:px-8 sm:pb-24 sm:pt-36 lg:pt-44">
        <HeroLogoBackground />
        <Image
          src="/rectangles.png"
          alt=""
          width={850}
          height={600}
          priority
          className="hidden"
        />

        <div className="relative z-10 mx-auto grid min-h-[500px] max-w-[1180px] items-center gap-12 lg:grid-cols-[1.15fr_.85fr]">
          <div className="text-center lg:text-left">
            <p className="mb-4 text-sm font-bold uppercase tracking-[.25em] text-[#b8a1ed]">
              Egypt-based · Middle East focused
            </p>
            <h1 className="text-[54px] leading-[.92] [font-family:MedulaOne] sm:text-[78px] lg:text-[100px]">
              We Turn Ambition
              <br />
              Into Digital Products
            </h1>
            <p className="mx-auto mt-7 max-w-[680px] text-[15px] leading-8 text-white/80 sm:text-lg lg:mx-0">
              3M tech is a digital product studio that brings strategy, creative
              design, and modern engineering together to build useful, scalable
              products for startups and established businesses.
            </p>
            <p className="mx-auto mt-4 max-w-[680px] text-[13px] font-bold leading-7 text-[#c9b7ef] sm:text-[15px] lg:mx-0">
              We don&apos;t build random designs generated by AI. We use research,
              product thinking, and human creative judgment to design for each
              business intentionally.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Link
                href="/projects"
                className="rounded-full bg-white px-7 py-3 text-sm font-bold text-[#302451] transition-transform hover:-translate-y-0.5"
              >
                Explore Our Work
              </Link>
              <Link
                href="#contact-form"
                className="rounded-full border border-white px-7 py-3 text-sm font-bold text-white transition-colors hover:bg-white hover:text-[#302451]"
              >
                Start a Project
              </Link>
            </div>
          </div>

          <div className="about-hero-portrait relative mx-auto flex h-[320px] w-full max-w-[430px] items-center justify-center sm:h-[390px]">
            <div className="absolute h-[280px] w-[280px] rounded-full bg-white/8 sm:h-[350px] sm:w-[350px]" />
            <Image
              src="/projects-hero-character.png"
              alt="Who we are at 3M tech"
              width={420}
              height={430}
              className="relative h-auto w-[290px] object-contain drop-shadow-2xl sm:w-[360px]"
            />
          </div>
        </div>
      </section>

      <section className="about-story-section bg-[#f5f2f3] px-4 py-16 text-[#312354] sm:px-8 sm:py-24">
        <div className="mx-auto max-w-[1120px]">
          <div className="grid items-stretch gap-6 lg:grid-cols-[1.12fr_.88fr] lg:gap-8">
            <div className="about-story-card flex flex-col justify-between rounded-[26px] border border-[#e3ddeb] bg-white p-6 shadow-[0_14px_40px_rgba(49,35,84,0.06)] sm:rounded-[30px] sm:p-9 lg:p-10">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#e3ddeb] bg-[#f7f4fb] px-3.5 py-1.5 text-xs font-bold text-[#5c4584]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#7c5eb5]" aria-hidden="true" />
                  <span>About 3M tech</span>
                </span>

                <h2 className="mt-5 text-[42px] leading-none [font-family:MedulaOne] sm:text-[56px]">
                  Built for Real Business
                </h2>
                <span
                  aria-hidden="true"
                  className="mt-3 block h-[3px] w-14 rounded-full bg-gradient-to-r from-[#312354] to-[#9b7ede] rtl:bg-gradient-to-l"
                />

                <p className="about-story-copy mt-6 text-[15px] font-medium leading-8 text-[#3f3557] sm:text-[17px] sm:leading-8">
                  We started 3M tech to close the gap between beautiful ideas and
                  dependable software. Our team works from the first sketch through
                  launch, helping clients make clearer product decisions and ship
                  without unnecessary complexity.
                </p>
              </div>

              <div className="mt-7 flex items-start gap-3.5 rounded-2xl border border-[#e6dff0] bg-[#f8f5fc] p-4 sm:p-5">
                <span
                  className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#312354] text-white shadow-sm"
                  aria-hidden="true"
                >
                  <MapPin size={17} />
                </span>
                <p className="about-story-copy text-[14px] font-medium leading-7 text-[#4a3e63] sm:text-[15px] sm:leading-7">
                  Based in Egypt, we understand the needs of growing businesses in
                  the region while building to modern international standards.
                </p>
              </div>
            </div>

            <dl className="about-stats grid auto-rows-fr grid-cols-2 gap-3.5 sm:gap-4">
              {([
                ["1–4", "Weeks for most projects", CalendarDays],
                ["2", "Weeks for a focused MVP", Timer],
                ["5", "Core digital services", Layers],
                ["Egypt & United Arab Emirates", "Primary markets served", Globe2],
              ] as const).map(([value, label, Icon]) => (
                <div
                  key={label}
                  className="flex min-w-0 flex-col items-center justify-between gap-3 bg-white px-4 py-5 text-center transition-transform duration-300 hover:-translate-y-0.5 sm:p-6"
                >
                  <dt className="contents">
                    <span
                      className="order-1 grid size-10 place-items-center rounded-xl bg-[#f3eef9] text-[#5e448a]"
                      aria-hidden="true"
                    >
                      <Icon size={19} />
                    </span>
                    <span className="order-3 text-balance text-xs font-semibold leading-5 text-[#5b506e] sm:text-sm">
                      {label}
                    </span>
                  </dt>
                  <dd className="order-2 my-auto text-balance">
                    {label === "Primary markets served" ? (
                      <span dir="auto" className="block text-[15px] font-bold leading-snug text-[#312354] sm:text-lg">
                        {value}
                      </span>
                    ) : (
                      <span dir="ltr" className="about-stat-number inline-block text-[40px] sm:text-[52px]">
                        {value}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f2f3] px-4 py-20 text-[#312354] sm:px-8 sm:py-24">
        <div className="mx-auto max-w-[1120px]">
          <header className="text-center">
            <div className="flex items-center justify-center gap-4">
              <Flourish />
              <h2 className="text-[44px] leading-none [font-family:MedulaOne] sm:text-[60px]">What We Build</h2>
              <Flourish flip />
            </div>
            <p className="mx-auto mt-4 max-w-[650px] text-[#696175]">
              Product strategy, design, development, and launch support in one focused team.
            </p>
          </header>
          <div className="mt-16 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.title}
                className="service-scope-card relative text-center"
              >
                <span className="service-scope-number" dir="ltr" aria-hidden="true">{service.number}</span>
                <h3 className="mt-3 text-xl font-bold">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#696175]">{service.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#302451] px-4 py-20 text-white sm:px-8 sm:py-24">
        <div className="mx-auto max-w-[1120px]">
          <header className="text-center">
            <p className="text-sm font-bold uppercase tracking-[.25em] text-[#b8a1ed]">The people behind the work</p>
            <h2 className="mt-3 text-[48px] leading-none [font-family:MedulaOne] sm:text-[64px]">Meet the Founders</h2>
          </header>
          <div className="about-team mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 md:gap-6">
            {teamMembers.map((member) => (
              <article
                key={member.name}
                className="flex min-w-0 flex-col items-center justify-between rounded-[16px] border border-white/15 bg-white/8 p-6 text-center sm:rounded-[22px] sm:p-7 md:rounded-[26px]"
              >
                <div>
                  <h3 className="break-words text-lg font-bold text-white sm:text-xl">
                    {member.name}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-white/75 sm:text-sm">
                    {member.jobTitle}
                  </p>
                </div>

                <nav aria-label="Social media" className="mt-5 flex items-center justify-center gap-4">
                  <a
                    href={member.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className={socialIconButtonClass}
                  >
                    <InstagramIcon />
                  </a>
                  <a
                    href={member.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className={socialIconButtonClass}
                  >
                    <FacebookIcon />
                  </a>
                </nav>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f5f2f3] px-4 py-20 text-[#312354] sm:px-8 sm:py-24">
        <div className="mx-auto max-w-[1120px]">
          <header className="text-center">
            <h2 className="text-[46px] leading-none [font-family:MedulaOne] sm:text-[60px]">How We Work</h2>
          </header>
          <div className="mt-16 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((principle, index) => (
              <article key={principle.title} className="service-scope-card relative text-center">
                <span className="service-scope-number" dir="ltr" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="text-xl font-bold">{principle.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#696175]">{principle.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-20 text-[#312354] sm:px-8 sm:py-24">
        <div className="mx-auto max-w-[900px]">
          <header className="text-center">
            <h2 className="text-[46px] leading-none [font-family:MedulaOne] sm:text-[60px]">Frequently Asked Questions</h2>
            <p className="mt-4 text-[#696175]">Clear answers about working with 3M tech.</p>
          </header>
          <div className="mt-16 grid gap-12">
            {faqItems.map((item, index) => (
              <details key={item.question} className="service-scope-card group relative border border-[#ddd6e7] bg-[#f8f6f8] text-center open:bg-white">
                <summary className="relative block cursor-pointer list-none px-12 pb-6 pt-9 font-bold marker:hidden">
                  <span className="service-scope-number" dir="ltr" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <span>{item.question}</span>
                  <Plus aria-hidden="true" className="absolute end-4 top-1/2 h-5 w-5 -translate-y-1/2 transition-transform duration-200 group-open:rotate-45" />
                </summary>
                <p className="px-6 pb-6 text-sm leading-7 text-[#696175]">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
