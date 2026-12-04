import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { faqItems, teamMembers } from "@/lib/aboutData";
import { SITE_NAME, SITE_URL } from "@/lib/constants";
import JsonLd from "@/components/JsonLd";
import { localizedAlternates } from "@/lib/seo";
import { CalendarDays, Globe2, Layers, Plus, Timer } from "lucide-react";
import HeroLogoBackground from "@/components/HeroLogoBackground";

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

      <section className="bg-[#f5f2f3] px-4 py-20 text-[#312354] sm:px-8 sm:py-24">
        <div className="mx-auto max-w-[1120px]">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <div className="flex items-center gap-4">
                <h2 className="text-[44px] leading-none [font-family:MedulaOne] sm:text-[60px]">
                  Built for Real Business
                </h2>
                <Flourish flip />
              </div>
              <p className="mt-6 text-[15px] leading-8 text-[#5f5770] sm:text-lg">
                We started 3M tech to close the gap between beautiful ideas and
                dependable software. Our team works from the first sketch through
                launch, helping clients make clearer product decisions and ship
                without unnecessary complexity.
              </p>
              <p className="mt-4 text-[15px] leading-8 text-[#5f5770] sm:text-lg">
                Based in Egypt, we understand the needs of growing businesses in
                the region while building to modern international standards.
              </p>
            </div>
            <dl className="about-stats grid auto-rows-fr grid-cols-2 gap-3 sm:gap-4">
              {([
                ["1–4", "Weeks for most projects", CalendarDays],
                ["2", "Weeks for a focused MVP", Timer],
                ["5", "Core digital services", Layers],
                ["Egypt & United Arab Emirates", "Primary markets served", Globe2],
              ] as const).map(([value, label, Icon]) => (
                <div key={label} className="flex min-w-0 flex-col items-center justify-between gap-2 bg-white px-3 py-4 text-center sm:p-5">
                  <dt className="contents">
                    <span className="grid size-8 place-items-center rounded-full bg-[#f0ecf6] text-[#695486]" aria-hidden="true"><Icon size={17} /></span>
                    <span className="text-balance text-xs font-semibold leading-5 text-[#655a75] sm:text-sm">{label}</span>
                  </dt>
                  <dd className="my-auto text-balance">
                    {label === "Primary markets served" ? (
                      <span dir="auto" className="text-lg font-semibold leading-snug sm:text-2xl">{value}</span>
                    ) : (
                      <span dir="ltr" className="about-stat-number inline-block text-[38px] sm:text-5xl">{value}</span>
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
            {teamMembers.map((member) => {
              const initials = member.name.split(" ").map((part) => part[0]).slice(0, 2).join("");
              const content = (
                <>
                  <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-white text-[20px] text-[#302451] [font-family:MedulaOne] sm:h-14 sm:w-14 sm:text-[25px] md:mx-0 md:h-20 md:w-20 md:text-[32px]">
                    {initials}
                  </span>
                  <h3 className="mt-3 break-words text-[9px] font-bold leading-4 min-[390px]:text-[10px] sm:mt-4 sm:text-sm md:mt-5 md:text-xl">{member.name}</h3>
                  <p className="mt-1 text-[8px] leading-3 text-white/65 sm:mt-2 sm:text-[11px] sm:leading-4 md:text-sm">{member.jobTitle}</p>
                </>
              );
              return member.url ? (
                <a
                  key={member.name}
                  href={member.url}
                  target="_blank"
                  rel="noreferrer"
                  className="min-w-0 rounded-[16px] border border-white/15 bg-white/8 p-2.5 text-center transition-transform hover:-translate-y-1 sm:rounded-[22px] sm:p-5 md:rounded-[26px] md:p-7 md:text-left"
                >
                  {content}
                </a>
              ) : (
                <article key={member.name} className="min-w-0 rounded-[16px] border border-white/15 bg-white/8 p-2.5 text-center sm:rounded-[22px] sm:p-5 md:rounded-[26px] md:p-7 md:text-left">
                  {content}
                </article>
              );
            })}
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
