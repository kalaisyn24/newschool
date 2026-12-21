import Image from "next/image";
import Link from "next/link";
import { Faq } from "@/components/home/faq";
import { homeFonts } from "@/components/home/fonts";
import {
  ArrowUpRight,
  AwardIcon,
  BookIcon,
  BriefcaseIcon,
  CertificateIcon,
  CheckIcon,
  EyeIcon,
  GlobeIcon,
  GraduationIcon,
  QuoteMark,
  SparkIcon,
  TrophyIcon,
  InstagramIcon,
  TelegramIcon,
  TranslateIcon,
  UserIcon,
  WhatsappIcon,
  YoutubeIcon,
} from "@/components/home/icons";
import { LeadForm } from "@/components/home/lead-form";
import { ProgramsTabs } from "@/components/home/programs-tabs";
import { ScrollReveal } from "@/components/home/scroll-reveal";
import { SiteHeader } from "@/components/home/site-header";
import { StoriesGrid } from "@/components/home/stories-grid";
import { getSiteContent, phoneHref, type SiteContent } from "@/lib/site/content";
import { localeMeta, type Locale } from "@/lib/site/locales";

type C = SiteContent;

/** Scroll-reveal stagger: `style={delay(100)}` on a `data-reveal` element. */
const delay = (ms: number) =>
  ({ "--reveal-delay": `${ms}ms` }) as React.CSSProperties;

const wrap = "mx-auto w-full max-w-[1224px] px-5 sm:px-8 xl:px-0";
const h2 =
  "font-display text-4xl leading-[1.1] font-medium tracking-normal text-[#161c1e] uppercase sm:text-5xl sm:leading-[1.05]";
const eyebrow =
  "flex items-center gap-3 font-inter text-[11px] leading-[16.5px] font-semibold tracking-[0.2em] text-px-deep uppercase";
const btnMint =
  "inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-px-mint px-6 py-4 font-inter text-sm font-semibold text-px-teal transition hover:brightness-95 active:scale-[0.98]";

/** Orbit pills: centres in percent of the art box (the text comes from the admin panel). */
const heroTagPositions = [
  { left: "33.8%", top: "2.7%" },
  { left: "98.3%", top: "37.2%" },
  { left: "4%", top: "69.5%" },
  { left: "84%", top: "88%" },
];

/** "a\nb" → a<br/>b (line breaks typed in the admin panel). */
function Lines({ text }: { text: string }) {
  const parts = text.split("\n");
  return parts.map((p, i) => (
    <span key={i}>
      {i > 0 && <br />}
      {p}
    </span>
  ));
}

export async function HomePage({ locale }: { locale: Locale }) {
  const c = await getSiteContent(locale);
  return (
    <div
      id="top"
      lang={localeMeta[locale].htmlLang}
      className={`${homeFonts} relative flex min-h-screen flex-col bg-px-bg font-inter text-px-ink`}
    >
      <ScrollReveal />
      <SiteHeader header={c.header} locale={locale} />

      <main>
        <Hero c={c} />
        <About c={c.about} />
        <Exclusive c={c.exclusive} />
        <Founder c={c.founder} />
        <Programs c={c} />
        <Teachers c={c.teachers} />
        <Streams c={c.streams} whatsapp={c.settings.whatsapp} />
        <Stories c={c.stories} />
        <CertificateAndPartners c={c.certificate} />
        <FaqSection c={c.faq} />
        <Consultation c={c.consultation} locale={locale} whatsapp={c.settings.whatsapp} />
      </main>

      <Footer c={c} />
      <WhatsappFab c={c.settings} />
    </div>
  );
}

function Hero({ c }: { c: C }) {
  const h = c.hero;
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(110deg,#0e2a2d_0%,#2a6b73_100%)] text-white">
      <div
        className={`${wrap} grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-8 lg:py-[106px]`}
      >
        <div className="max-w-[600px]">
          <h1
            data-reveal
            className="font-display text-[44px] leading-[1.15] font-semibold tracking-normal uppercase sm:text-6xl lg:text-[74px] lg:leading-[1.2]"
          >
            {h.brandFirst.trim() && (
              <>
                <span className="text-px-mint">{h.brand}</span>
                <br />
              </>
            )}
            {h.title1}
            <br />
            {h.title2}
            {!h.brandFirst.trim() && (
              <>
                <br />
                <span className="text-px-mint">{h.brand}</span>
              </>
            )}
          </h1>

          <p
            data-reveal
            style={delay(120)}
            className="mt-6 max-w-[496px] text-base leading-6 text-white sm:mt-8 lg:mt-[39px]"
          >
            {h.lead}
          </p>

          <div
            data-reveal
            style={delay(220)}
            className="mt-6 flex max-w-[496px] items-stretch gap-5 sm:mt-8 sm:gap-6"
          >
            <span
              aria-hidden
              className="w-0.5 shrink-0 rounded-full bg-[#cbdbdd]"
            />
            <p className="text-sm leading-6 text-white/60">
              <span className="font-medium text-white">{h.authorBold}</span> {h.authorText}
            </p>
          </div>

          <blockquote data-reveal style={delay(300)} className="mt-6 max-w-[496px] sm:mt-8">
            <p className="font-hand text-[28px] leading-[1.15] font-medium text-px-mint italic sm:text-[34px]">
              «{h.quote}»
            </p>
          </blockquote>

          <div
            data-reveal
            style={delay(400)}
            className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap"
          >
            <a
              href={c.settings.whatsapp}
              target="_blank"
              rel="noreferrer"
              className={`${btnMint} min-h-[54px]`}
            >
              <WhatsappIcon className="size-5" /> {h.consult}
            </a>
            <a
              href="#programs"
              className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-xl border border-white/15 px-6 py-4 font-inter text-sm font-semibold text-white transition hover:bg-white/10 active:scale-[0.98]"
            >
              {h.chooseProgram} <ArrowUpRight />
            </a>
          </div>
        </div>

        <HeroArt tags={h.tags} />
      </div>
    </section>
  );
}

function HeroArt({ tags }: { tags: C["hero"]["tags"] }) {
  return (
    <div
      aria-hidden
      data-reveal
      style={delay(250)}
      className="mx-auto w-full max-w-[340px] px-6 sm:max-w-[480px] sm:px-8 lg:max-w-[528px] lg:justify-self-end lg:px-0"
    >
      <div className="relative aspect-square w-full">
        <span className="absolute inset-0 rounded-full border border-white/10" />
        <span className="absolute inset-[12.5%] rounded-full border border-dashed border-white/15" />
        <span className="absolute inset-[26.1%] rounded-full border border-white/15" />
        <span className="absolute inset-[35.8%] rounded-full border border-white/10" />
        <Image
          src="/home/emblem.svg"
          alt=""
          width={385}
          height={402}
          priority
          className="absolute top-1/2 left-1/2 h-[76%] w-auto -translate-x-1/2 -translate-y-1/2"
        />
        {/* Orbit: the ring turns slowly, each pill turns back so its text stays upright */}
        <div className="px-orbit absolute inset-0">
          {tags.slice(0, heroTagPositions.length).map((t, i) => (
            <span
              key={i}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={heroTagPositions[i]}
            >
              <span className="px-orbit-back block rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-inter text-[10px] font-medium tracking-wider text-white uppercase shadow-sm backdrop-blur-[15px] sm:px-4 sm:py-2 sm:text-xs">
                {t.label}
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function About({ c }: { c: C["about"] }) {
  const cards = [
    { title: c.missionTitle, text: c.mission },
    { title: c.ideologyTitle, text: c.ideology },
  ];
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="scroll-mt-20 bg-white py-16 sm:py-20 lg:py-[100px]"
    >
      <div className={wrap}>
        <h2 id="about-title" data-reveal className={h2}>
          {c.title}
        </h2>
        <p
          data-reveal
          style={delay(100)}
          className="mt-5 max-w-[820px] text-base leading-7 text-px-body sm:text-lg"
        >
          {c.lead}
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-12">
          {cards.map((card, i) => (
            <div
              key={i}
              data-reveal
              style={delay(i * 110)}
              className="rounded-3xl bg-px-mist/45 p-6 sm:p-10"
            >
              <h3 className="font-display text-2xl leading-8 font-medium text-[#161c1e] uppercase sm:text-3xl sm:leading-10">
                {card.title}
              </h3>
              <p className="mt-4 text-base leading-7 text-px-body">
                {card.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** One icon per card of «Только в PRIDEX», in the order of the cards. */
const exclusiveIcons = [CheckIcon, UserIcon, EyeIcon, TelegramIcon, AwardIcon, CheckIcon];

function Exclusive({ c }: { c: C["exclusive"] }) {
  return (
    <section
      id="exclusive"
      aria-labelledby="exclusive-title"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-[100px]"
    >
      <div className={wrap}>
        <h2 id="exclusive-title" data-reveal className={h2}>
          {c.title}
        </h2>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {c.items.map((item, i) => {
            const Icon = exclusiveIcons[i % exclusiveIcons.length];
            const href = item.button.href.trim();
            const external = /^https?:/i.test(href);
            return (
              <li
                key={i}
                data-reveal
                style={delay((i % 3) * 110)}
                className="flex flex-col items-start rounded-3xl bg-white p-6 shadow-[0_24px_70px_-36px_rgba(48,87,92,0.28)] sm:p-8"
              >
                <span className="grid size-12 place-items-center rounded-full bg-px-mist/45 text-px-deep">
                  <Icon className="size-6" />
                </span>
                <h3
                  id={`exclusive-${i}`}
                  className="mt-6 font-display text-2xl leading-8 font-medium text-[#161c1e] uppercase"
                >
                  {item.title}
                </h3>
                <p className="mt-3 font-tight text-sm leading-5 text-px-body">
                  {item.text}
                </p>
                {item.button.label.trim() && href && (
                  <div className="mt-auto pt-6">
                    <a
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noreferrer" : undefined}
                      aria-describedby={`exclusive-${i}`}
                      className={`${btnMint} !min-h-12 !py-3.5 !font-medium`}
                    >
                      {item.button.label} <ArrowUpRight />
                    </a>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function SectionHead({
  eyebrowText,
  title,
  text,
  aside,
}: {
  eyebrowText: string;
  title: string;
  text: string;
  aside?: string;
}) {
  return (
    <div
      data-reveal
      className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
    >
      <div>
        <p className={eyebrow}>
          <span className="h-px w-8 bg-px-deep" />
          {eyebrowText}
        </p>
        <h2 className={`${h2} mt-4`}>{title}</h2>
        <p className="mt-5 max-w-[602px] text-base leading-7 text-px-body sm:text-lg">
          {text}
        </p>
      </div>
      {aside && (
        <p className="font-inter text-xs leading-4 tracking-[0.16em] text-px-body uppercase">
          {aside}
        </p>
      )}
    </div>
  );
}

function Programs({ c }: { c: C }) {
  const p = c.programs;
  const kz = p.kazakh;
  return (
    <section
      id="programs"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-[100px]"
    >
      <div className={wrap}>
        <SectionHead
          eyebrowText={p.eyebrow}
          title={p.title}
          text={p.text}
          aside={p.aside}
        />
        <ProgramsTabs programs={p} />

        <div
          data-reveal
          className="mt-12 flex flex-col gap-8 rounded-3xl bg-px-mist/45 p-6 sm:p-10 md:flex-row md:items-center md:gap-10 lg:mt-[36px] lg:min-h-[250px] lg:p-[49px]"
        >
          <div className="max-w-[640px] flex-1">
            <p className="flex items-center gap-2.5 font-inter text-[11px] leading-[16.5px] font-semibold tracking-[0.18em] text-px-deep uppercase">
              <TranslateIcon className="size-5 text-px-deep" /> {kz.eyebrow}
            </p>
            <h2 className="mt-5 font-display text-3xl leading-10 font-medium text-[#161c1e] uppercase sm:text-4xl">
              {kz.title}
            </h2>
            <p className="mt-4 text-base leading-7 text-px-body">
              {kz.text}
            </p>
            <a
              href={kz.link}
              target="_blank"
              rel="noreferrer"
              className={`${btnMint} mt-6 !min-h-12 !py-3.5 !font-medium lg:hidden`}
            >
              {kz.button} <ArrowUpRight />
            </a>
          </div>

          <div
            aria-hidden
            className="relative mx-auto size-[180px] shrink-0 sm:size-[220px] md:mx-0"
          >
            <span className="absolute inset-0 rounded-full border border-dashed border-px-teal/15" />
            <span className="absolute inset-[18%] rounded-full border border-px-teal/15" />
            <span className="absolute inset-[31%] rounded-full border border-px-teal/10" />
            <Image
              src="/home/img/kazakh.webp"
              alt=""
              width={190}
              height={169}
              className="absolute top-1/2 left-1/2 w-[86%] -translate-x-1/2 -translate-y-1/2"
            />
          </div>

          <a
            href={kz.link}
            target="_blank"
            rel="noreferrer"
            className={`${btnMint} hidden shrink-0 !min-h-12 !py-3.5 !font-medium lg:inline-flex`}
          >
            {kz.button} <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}

function Teachers({ c }: { c: C["teachers"] }) {
  return (
    <section
      id="teachers"
      className="scroll-mt-20 bg-white py-16 sm:py-20 lg:pt-[109px] lg:pb-[84px]"
    >
      <div className={wrap}>
        <h2 data-reveal className={h2}>
          {c.title}
        </h2>
        <p
          data-reveal
          style={delay(100)}
          className="mt-4 max-w-[654px] font-tight text-base leading-6 text-px-muted"
        >
          {c.subtitle}
        </p>

        <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-[48px] lg:grid-cols-4">
          {c.items.map((t, i) => (
            <article key={i} data-reveal style={delay((i % 4) * 110)}>
              <div className="relative aspect-[288/296] overflow-hidden rounded-3xl bg-px-mist">
                <Image
                  src={t.photo}
                  alt={t.name}
                  fill
                  sizes="(min-width: 1024px) 288px, (min-width: 640px) 45vw, 100vw"
                  className={`object-cover ${t.position === "center" ? "object-center" : "object-top"}`}
                />
              </div>
              <h3 className="mt-6 font-display text-xl leading-7 font-bold text-[#161c1e] uppercase">
                {t.name}
              </h3>
              <p className="mt-2 font-tight text-xs leading-4 font-bold text-px-muted">
                {t.lead}
              </p>
              <ul className="mt-2 space-y-2 font-tight text-xs leading-4 text-px-muted">
                {t.points.map((pt, j) => (
                  <li key={j} className="flex gap-1">
                    <span aria-hidden>-</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** WhatsApp link with a ready-typed message (works with wa.me/number and api.whatsapp.com links). */
function whatsappLink(base: string, text: string) {
  if (!base) return "#";
  return base + (base.includes("?") ? "&" : "?") + "text=" + encodeURIComponent(text);
}

function Streams({ c, whatsapp }: { c: C["streams"]; whatsapp: string }) {
  return (
    <section id="streams" className="scroll-mt-20 py-16 sm:py-20 lg:py-[106px]">
      <div className={wrap}>
        <h2 data-reveal className={h2}>
          {c.title}
        </h2>

        <ul className="mt-8 space-y-4 lg:mt-12">
          {c.items.map((s, i) => (
            <li
              key={i}
              data-reveal
              style={delay(i * 90)}
              className="grid items-center gap-x-6 gap-y-4 rounded-md bg-white p-5 sm:p-6 lg:min-h-[88px] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1.5fr)_110px_127px] lg:px-8 lg:py-5"
            >
              <div>
                <h3 className="font-display text-2xl leading-8 font-medium tracking-[-0.013em] text-[#161c1e] uppercase">
                  {s.title}
                </h3>
                {s.seats && (
                  <p className="font-tight text-xs leading-4 text-px-muted">
                    {c.seats}
                  </p>
                )}
              </div>
              <p className="font-tight text-sm leading-5 text-px-muted">
                <span className="text-px-teal">{s.mode}</span>
                {/^[,:;.]/.test(s.details.trim()) ? "" : " "}
                {s.details.trim()}
              </p>
              <p className="font-tight text-sm leading-5 text-px-teal lg:text-right">
                {s.status}
              </p>
              <a
                href={whatsappLink(whatsapp, c.message.replace("{name}", s.title))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-md bg-px-mint px-6 py-3 font-tight text-sm leading-5 font-bold text-px-teal transition hover:brightness-95 active:scale-[0.98] lg:justify-self-end"
              >
                {c.apply}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Stories({ c }: { c: C["stories"] }) {
  return (
    <section
      id="reviews"
      className="scroll-mt-20 bg-white py-16 sm:py-20 lg:py-[68px]"
    >
      <div className={wrap}>
        <h2 data-reveal className={`${h2} lg:leading-[1.3]`}>
          {c.title}
        </h2>
        <StoriesGrid content={c} />
      </div>
    </section>
  );
}

function CertificateAndPartners({ c }: { c: C["certificate"] }) {
  return (
    <section className="py-16 sm:py-20 lg:pt-[92px] lg:pb-[100px]">
      <div className={wrap}>
        <div className="grid items-center gap-12 lg:grid-cols-[357px_minmax(0,1fr)] lg:gap-[148px]">
          <CertificateArt image={c.image} />

          <div data-reveal style={delay(150)}>
            <p className={eyebrow}>
              <span className="h-px w-8 bg-px-deep" />
              {c.eyebrow}
            </p>
            <h2 className={`${h2} mt-4 sm:leading-[51.5px]`}>
              <Lines text={c.title} />
            </h2>
            <p className="mt-6 max-w-[663px] text-base leading-7 text-px-body sm:text-lg">
              {c.text}
            </p>
            <ul className="mt-6 space-y-3">
              {c.points.map((p, i) => (
                <li
                  key={i}
                  className="flex items-center gap-3 text-sm leading-6 text-[#1b1f22]"
                >
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-px-mist/50 text-px-deep">
                    <CheckIcon />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <h2
          data-reveal
          className="mt-16 font-display text-3xl leading-10 font-medium text-[#161c1e] uppercase sm:text-4xl lg:mt-[70px]"
        >
          {c.partnersTitle}
        </h2>
        <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:mt-8 lg:grid-cols-6 lg:gap-[21px]">
          {c.partners.map((p, i) => (
            <li
              key={i}
              data-reveal
              style={delay(i * 80)}
              className="relative aspect-[186/187] overflow-hidden rounded-xl bg-white"
            >
              <Image
                src={p.image}
                alt={c.partnerAlt}
                fill
                sizes="(min-width: 1024px) 186px, 33vw"
                className="object-cover"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CertificateArt({ image }: { image: string }) {
  return (
    <div
      aria-hidden
      data-reveal
      className="relative mx-auto aspect-square w-full max-w-[300px] sm:max-w-[357px]"
    >
      <span className="absolute inset-0 rounded-full border border-px-deep/15" />
      <span className="absolute inset-[13.5%] rounded-full border border-dashed border-px-deep/20" />
      {/* offsets as in the Figma frame: the certificates overhang the circle */}
      <Image
        src={image}
        alt=""
        width={808}
        height={602}
        sizes="(min-width: 640px) 440px, 370px"
        className="absolute top-[-7%] left-[-12.5%] h-auto w-[123.3%] max-w-none"
      />
    </div>
  );
}

function FaqSection({ c }: { c: C["faq"] }) {
  return (
    <section className="scroll-mt-20 bg-white py-16 sm:py-20 lg:py-[100px]">
      <div className={wrap}>
        <h2 data-reveal className={h2}>
          {c.title}
        </h2>
        <Faq faq={c.items} />
      </div>
    </section>
  );
}

const founderStatIcons = [AwardIcon, AwardIcon, BookIcon, GlobeIcon];

function Founder({ c }: { c: C["founder"] }) {
  return (
    <>
      <section
        id="founder"
        className="scroll-mt-20 overflow-hidden bg-[linear-gradient(180deg,#d2e9eb_0%,#fff_100%)] pt-14 lg:pt-[110px]"
      >
        <div
          className={`${wrap} grid items-center gap-8 lg:grid-cols-[601px_minmax(0,600px)] lg:justify-between lg:gap-x-0`}
        >
          <div className="order-2 lg:order-1 lg:self-end">
            <div
              data-reveal
              className="relative mx-auto aspect-[601/666] w-full max-w-[420px] lg:max-w-[601px]"
            >
              <Image
                src={c.photo}
                alt={c.photoAlt}
                width={1803}
                height={1998}
                sizes="(min-width: 1024px) 601px, 420px"
                unoptimized
                className="relative h-full w-full object-contain object-bottom"
              />
            </div>
          </div>

          <div className="order-1 pb-2 lg:order-2 lg:pb-[72px]">
            <p data-reveal className={eyebrow}>
              <span className="h-px w-8 shrink-0 bg-px-deep" />
              {c.title}
            </p>
            <h2
              data-reveal
              style={delay(80)}
              className="mt-4 font-display text-[40px] leading-[1.1] font-medium text-[#1b1f22] uppercase sm:text-5xl sm:leading-[56px]"
            >
              {c.name}
            </h2>
            <p
              data-reveal
              style={delay(140)}
              className="mt-3 max-w-[560px] font-inter text-sm leading-6 font-medium text-px-deep sm:text-base"
            >
              {c.roles}
            </p>
            <div
              data-reveal
              style={delay(200)}
              className="mt-5 max-w-[600px] space-y-3 font-tight text-base leading-6 text-px-body"
            >
              <p>{c.p1}</p>
              <p>{c.p2}</p>
            </div>

            <ul className="mt-5 grid max-w-[600px] gap-2.5 sm:grid-cols-2">
              {c.stats.map((st, i) => {
                const Icon = founderStatIcons[i % founderStatIcons.length];
                return (
                  <li
                    key={i}
                    data-reveal
                    style={delay(260 + i * 80)}
                    className="px-fdr-card flex items-center gap-3 rounded-2xl bg-white/80 p-3 shadow-[0_18px_50px_-30px_rgba(48,87,92,0.35)] backdrop-blur"
                  >
                    {st.value.trim() ? (
                      <span className="font-display text-3xl leading-none font-medium text-px-teal">
                        {st.value}
                      </span>
                    ) : (
                      <span className="px-fdr-icon grid size-9 shrink-0 place-items-center rounded-full bg-px-mist/50 text-px-deep">
                        <Icon className="size-[18px]" />
                      </span>
                    )}
                    <span className="font-tight text-[13px] leading-[18px] text-px-body">{st.label}</span>
                  </li>
                );
              })}
            </ul>

            <Link
              data-reveal
              style={delay(600)}
              href={c.buttonHref}
              {...(c.buttonHref.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
              className="mt-5 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-px-mint px-6 font-inter text-sm leading-5 font-medium text-px-teal transition hover:brightness-95 active:scale-[0.98]"
            >
              {c.button} <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <FounderDetails c={c} />
      <FounderMission c={c.mission} />
    </>
  );
}

function FounderCard({
  Icon,
  title,
  items,
  i,
}: {
  Icon: (p: { className?: string }) => React.ReactNode;
  title: string;
  items: string[];
  i: number;
}) {
  return (
    <article
      data-reveal
      style={delay((i % 2) * 110)}
      className="px-fdr-card rounded-3xl bg-white p-5 shadow-[0_24px_70px_-36px_rgba(48,87,92,0.28)] ring-1 ring-px-line/40 sm:p-6"
    >
      <div className="flex items-center gap-3">
        <span className="px-fdr-icon grid size-10 shrink-0 place-items-center rounded-full bg-px-mist/45 text-px-deep">
          <Icon className="size-6" />
        </span>
        <h3 className="font-display text-lg leading-6 font-medium text-[#161c1e] uppercase sm:text-xl sm:leading-7">
          {title}
        </h3>
      </div>
      <ul className="mt-4 space-y-2">
        {items.map((it, j) => (
          <li key={j} className="flex items-start gap-3 font-tight text-sm leading-5 text-px-body">
            <span className="mt-px grid size-5 shrink-0 place-items-center rounded-full bg-px-mist/50 text-px-deep">
              <CheckIcon />
            </span>
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

function FounderDetails({ c }: { c: C["founder"] }) {
  const cards = [
    { Icon: GraduationIcon, ...c.education },
    { Icon: TrophyIcon, ...c.awards },
    { Icon: BriefcaseIcon, ...c.experience },
    { Icon: CertificateIcon, ...c.qualifications },
  ];
  const books = c.books.items;
  const guides = books.length > 1 ? books[books.length - 1] : "";
  const titles = guides ? books.slice(0, -1) : books;
  return (
    <section aria-label={c.name} className="bg-white pb-12 sm:pb-14 lg:pb-[72px]">
      <div className={wrap}>
        <div className="grid gap-4 md:grid-cols-2 md:items-stretch">
          {cards.map((card, i) => (
            <FounderCard key={i} Icon={card.Icon} title={card.title} items={card.items} i={i} />
          ))}
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2 md:items-stretch">
          <article
            data-reveal
            className="px-fdr-card rounded-3xl bg-px-mist/45 p-5 sm:p-6"
          >
            <div className="flex items-center gap-3">
              <span className="px-fdr-icon grid size-10 shrink-0 place-items-center rounded-full bg-white/70 text-px-deep">
                <BookIcon className="size-6" />
              </span>
              <h3 className="font-display text-lg leading-6 font-medium text-[#161c1e] uppercase sm:text-xl sm:leading-7">
                {c.books.title}
              </h3>
            </div>
            <ol className="mt-4 divide-y divide-px-deep/10">
              {titles.map((b, i) => (
                <li key={i} className="flex items-baseline gap-3 py-2 first:pt-0">
                  <span aria-hidden className="w-6 shrink-0 font-display text-sm font-medium text-px-deep/50">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-base leading-6 font-medium text-[#161c1e]">{b}</span>
                </li>
              ))}
            </ol>
            {guides && (
              <p className="mt-3 flex items-start gap-2 border-t border-px-deep/10 pt-3 font-tight text-sm leading-5 text-px-body">
                <CheckIcon className="mt-0.5 size-4 shrink-0 text-px-deep" />
                {guides}
              </p>
            )}
          </article>

          <article
            data-reveal
            style={delay(110)}
            className="px-fdr-card rounded-3xl bg-white p-5 shadow-[0_24px_70px_-36px_rgba(48,87,92,0.28)] ring-1 ring-px-line/40 sm:p-6"
          >
            <div className="flex items-center gap-3">
              <span className="px-fdr-icon grid size-10 shrink-0 place-items-center rounded-full bg-px-mist/45 text-px-deep">
                <SparkIcon className="size-6" />
              </span>
              <h3 className="font-display text-lg leading-6 font-medium text-[#161c1e] uppercase sm:text-xl sm:leading-7">
                {c.skills.title}
              </h3>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {c.skills.items.map((sk, i) => (
                <li
                  key={i}
                  className="rounded-full border border-px-line/80 bg-px-bg/60 px-3 py-1.5 font-inter text-[13px] leading-5 font-medium text-[#161c1e]"
                >
                  {sk}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

function FounderMission({ c }: { c: C["founder"]["mission"] }) {
  return (
    <section
      aria-label={c.eyebrow}
      className="relative overflow-hidden bg-[linear-gradient(110deg,#0e2a2d_0%,#2a6b73_100%)] py-12 text-white sm:py-16 lg:py-[80px]"
    >
      <span
        aria-hidden
        className="absolute inset-x-0 top-1/2 mx-auto aspect-square w-[min(90vw,620px)] -translate-y-1/2 rounded-full border border-white/10"
      />
      <span
        aria-hidden
        className="absolute inset-x-0 top-1/2 mx-auto aspect-square w-[min(66vw,440px)] -translate-y-1/2 rounded-full border border-dashed border-white/10"
      />
      <div className={`${wrap} relative text-center`}>
        <QuoteMark className="px-fdr-quote mx-auto size-10 text-px-mint/70 sm:size-12" />
        <p
          data-reveal
          className="mt-4 flex items-center justify-center gap-3 font-inter text-[11px] leading-[16.5px] font-semibold tracking-[0.2em] text-px-mint uppercase"
        >
          <span className="h-px w-8 bg-px-mint/60" />
          {c.eyebrow}
          <span className="h-px w-8 bg-px-mint/60" />
        </p>
        <blockquote data-reveal style={delay(120)} className="mx-auto mt-4 max-w-[860px]">
          <p className="font-hand text-[30px] leading-[1.2] font-medium text-white italic sm:text-[34px] lg:text-[42px]">
            {c.quote}
          </p>
        </blockquote>
      </div>
    </section>
  );
}

function Consultation({ c, locale, whatsapp }: { c: C["consultation"]; locale: Locale; whatsapp: string }) {
  return (
    <section
      id="consultation"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-[75px]"
    >
      <div
        className={`${wrap} grid items-center gap-8 lg:grid-cols-2 lg:gap-x-6`}
      >
        <div data-reveal className="max-w-[600px]">
          <h2 className="font-display text-4xl leading-[1.1] font-bold text-[#161c1e] uppercase sm:text-5xl sm:leading-[51.5px]">
            {c.title}
          </h2>
          <p className="mt-6 font-inter text-base leading-7 text-px-body sm:text-lg">
            {c.text}
          </p>
        </div>
        <div
          data-reveal
          style={delay(100)}
          className="w-full max-w-[600px] lg:justify-self-end"
        >
          <LeadForm content={c} locale={locale} whatsapp={whatsapp} />
        </div>
      </div>
    </section>
  );
}

const socialList = [
  { key: "telegram", label: "Telegram", Icon: TelegramIcon },
  { key: "whatsapp", label: "WhatsApp", Icon: WhatsappIcon },
  { key: "instagram", label: "Instagram", Icon: InstagramIcon },
  { key: "youtube", label: "YouTube", Icon: YoutubeIcon },
] as const;

function FooterNote({ text, href, className }: { text: string; href: string; className?: string }) {
  if (!text.trim()) return null;
  return href.trim() ? (
    <a href={href.trim()} className={`transition hover:text-white ${className ?? ""}`}>
      {text}
    </a>
  ) : (
    <p className={className}>{text}</p>
  );
}

function Footer({ c }: { c: C }) {
  const f = c.footer;
  const st = c.settings;
  const links = {
    telegram: st.telegram,
    whatsapp: st.whatsapp,
    instagram: st.instagram,
    youtube: st.youtube,
  };
  return (
    <footer
      id="contacts"
      className="scroll-mt-20 bg-[#121719] bg-[linear-gradient(120deg,#0e2a2d_0%,#2a6b73_100%)] text-[#9ca8a3]"
    >
      <div className={`${wrap} pt-12 pb-8 lg:pt-[60px]`}>
        <div
          data-reveal
          className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_auto_auto_auto] lg:gap-x-[72px]"
        >
          <div className="max-w-[260px] sm:max-w-[203px]">
            <Image
              src="/home/logo-light.svg"
              alt="PrideX"
              width={124}
              height={32}
              className="h-8 w-auto"
            />
            <p className="mt-5 font-tight text-sm leading-[21px]">
              {f.tagline}
            </p>
          </div>

          {f.columns.map((col, i) => (
            <ul
              key={i}
              className="space-y-4 font-tight text-sm leading-5 font-medium"
            >
              {col.links.map((l, j) => (
                <li key={j}>
                  <a href={l.href} className="transition hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          ))}

          <address className="space-y-2 font-inter text-sm leading-5 text-white not-italic">
            <p>
              <a href={phoneHref(st.phone)} className="hover:underline">
                {st.phone}
              </a>
            </p>
            {st.email.trim() && (
              <p>
                <a href={`mailto:${st.email.trim()}`} className="hover:underline">
                  {st.email.trim()}
                </a>
              </p>
            )}
            <p>{st.address}</p>
            <ul className="flex gap-2 pt-2">
              {socialList.map((x) => {
                const Icon = x.Icon;
                const url = links[x.key].trim();
                return (
                  <li key={x.key}>
                    <a
                      href={url || undefined}
                      target={url ? "_blank" : undefined}
                      rel="noreferrer"
                      aria-label={x.label}
                      className="grid size-10 place-items-center rounded-full border border-white/15 text-white transition hover:bg-white/10 active:scale-95"
                    >
                      <Icon className="size-5" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </address>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 font-manrope text-xs leading-[17px] sm:flex-row sm:justify-between lg:mt-[48px]">
          <p>{f.copyright}</p>
          <FooterNote text={f.privacy} href={f.privacyHref} className="sm:text-center" />
          <FooterNote text={f.terms} href={f.termsHref} />
        </div>
      </div>
    </footer>
  );
}

function WhatsappFab({ c }: { c: C["settings"] }) {
  return (
    <a
      href={c.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label={c.whatsappAria}
      className="group fixed right-3 bottom-3 z-40 grid size-[68px] place-items-center rounded-full bg-[#289b5f]/20 transition sm:right-6 sm:bottom-6 sm:size-[84px]"
    >
      <span className="absolute inset-[9.5%] rounded-full bg-[#289b5f]/30" />
      <span className="relative grid size-[63%] place-items-center rounded-full bg-[#289b5f] text-white shadow-lg transition group-hover:scale-105 group-active:scale-95">
        <WhatsappIcon className="size-6" />
      </span>
    </a>
  );
}
