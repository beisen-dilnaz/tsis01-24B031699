import { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Github,
  HeartHandshake,
  Menu,
  Mountain,
  X,
  type LucideIcon,
} from "lucide-react";

import { LanguageProvider, useLanguage } from "./LanguageProvider";
import { Reveal } from "./Reveal";
import { languages, sectionIds, type Language, type SectionId } from "@/lib/portfolio-content";
import { portfolioPhotos } from "@/lib/portfolio-photos";

const languageNames: Record<Language, string> = {
  en: "English",
  ru: "Русский",
  kk: "Қазақша",
};

const activityIcons: Record<"reading" | "hiking" | "volunteering", LucideIcon> = {
  reading: BookOpen,
  hiking: Mountain,
  volunteering: HeartHandshake,
};

function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { language, setLanguage, copy } = useLanguage();

  return (
    <div
      className={`flex items-center rounded-full border border-border bg-background/80 p-1 ${compact ? "gap-0" : "gap-0.5"}`}
      role="group"
      aria-label={copy.languageLabel}
    >
      {languages.map((item) => (
        <button
          key={item}
          type="button"
          data-testid={`lang-${item}`}
          aria-label={`${copy.languageLabel}: ${languageNames[item]}`}
          aria-pressed={language === item}
          onClick={() => setLanguage(item)}
          className={`min-h-9 min-w-10 rounded-full px-2.5 text-[11px] font-semibold tracking-[0.12em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
            language === item
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
          }`}
        >
          {item.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

function NavigationLink({ section, onClick }: { section: SectionId; onClick?: () => void }) {
  const { copy } = useLanguage();
  return (
    <a
      href={`#${section}`}
      onClick={onClick}
      className="rounded-sm text-[12px] font-medium text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {copy.nav[section]}
    </a>
  );
}

function Header() {
  const { copy } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex min-h-20 w-full max-w-[1500px] items-center gap-4 px-5 sm:px-8 lg:px-12">
        <a
          href="#intro"
          aria-label="Dilnaz Beisenova"
          className="group flex shrink-0 items-center gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="flex size-10 items-center justify-center rounded-full border border-primary/30 font-display text-xl text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            DB
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-foreground sm:block lg:hidden xl:block">
            Dilnaz Beisenova
          </span>
        </a>

        <nav
          aria-label={copy.navLabel}
          className="mx-auto hidden items-center gap-5 lg:flex xl:gap-6"
        >
          {sectionIds.map((section) => (
            <NavigationLink key={section} section={section} />
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <LanguageSwitcher compact />
          <button
            type="button"
            data-testid="menu"
            aria-label={menuOpen ? copy.closeMenu : copy.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex size-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
          >
            {menuOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-navigation"
          aria-label={copy.navLabel}
          className="mobile-menu-enter grid grid-cols-2 gap-x-6 gap-y-1 border-t border-border bg-background px-5 py-5 sm:px-8 lg:hidden"
        >
          {sectionIds.map((section, index) => (
            <a
              key={section}
              href={`#${section}`}
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between border-b border-border/70 py-3 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span>{copy.nav[section]}</span>
              <span className="text-[10px] tabular-nums text-muted-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  id,
}: {
  eyebrow: string;
  title: string;
  description: string;
  id: string;
}) {
  return (
    <Reveal className="grid gap-6 lg:grid-cols-12 lg:gap-10">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary lg:col-span-3 lg:pt-4">
        {eyebrow}
      </p>
      <div className="lg:col-span-9">
        <h2
          id={id}
          className="max-w-3xl font-display text-5xl leading-[0.98] tracking-[-0.025em] text-foreground sm:text-6xl lg:text-7xl"
        >
          {title}
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground">{description}</p>
      </div>
    </Reveal>
  );
}

function IntroSection() {
  const { copy } = useLanguage();
  const photo = portfolioPhotos.intro;

  return (
    <section
      id="intro"
      data-section="intro"
      aria-labelledby="intro-title"
      className="overflow-hidden"
    >
      <div className="intro-layout mx-auto grid w-full max-w-[1500px] items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12 lg:px-12 lg:py-24">
        <div className="hero-enter lg:col-span-7 lg:pr-6">
          <p className="mb-8 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
            <span className="h-px w-10 bg-primary" aria-hidden="true" />
            {copy.intro.eyebrow}
          </p>
          <h1
            id="intro-title"
            className="font-display text-[clamp(4.6rem,10vw,9.5rem)] leading-[0.78] tracking-[-0.055em] text-foreground"
          >
            Dilnaz
            <br />
            <span className="pl-[0.32em] italic text-primary">Beisenova</span>
          </h1>
          <p className="mt-10 max-w-xl font-display text-3xl leading-tight text-foreground sm:text-4xl">
            {copy.intro.title}
          </p>
          <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            {copy.intro.description}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {copy.intro.primaryCta}
              <ArrowDownRight
                className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="#education"
              className="inline-flex min-h-12 items-center rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {copy.intro.secondaryCta}
            </a>
          </div>
        </div>

        <div className="hero-enter hero-enter-delayed lg:col-span-5">
          <figure className="relative ml-auto max-w-[520px]">
            <div className="overflow-hidden rounded-t-[12rem] rounded-b-[2rem] border border-primary/20 bg-secondary p-2 shadow-soft">
              {photo ? (
                <img
                  src={photo}
                  alt={copy.intro.photoAlt}
                  className="aspect-[4/5] w-full rounded-t-[11.5rem] rounded-b-[1.6rem] object-cover"
                />
              ) : (
                <div className="relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden rounded-t-[11.5rem] rounded-b-[1.6rem] bg-primary p-8 text-primary-foreground sm:p-10">
                  <div className="absolute inset-0 opacity-15 academic-grid" aria-hidden="true" />
                  <span className="relative text-[10px] font-semibold uppercase tracking-[0.24em]">
                    KBTU · 2024—
                  </span>
                  <div className="relative text-center">
                    <span className="block font-display text-[clamp(5rem,11vw,8rem)] leading-none tracking-[-0.05em]">
                      KBTU
                    </span>
                    <span
                      className="mx-auto mt-5 block h-px w-16 bg-primary-foreground/50"
                      aria-hidden="true"
                    />
                    <span className="mt-5 block text-xs uppercase tracking-[0.2em]">
                      Dilnaz Beisenova
                    </span>
                  </div>
                  <span className="relative text-right font-display text-2xl italic">
                    24B031699
                  </span>
                </div>
              )}
            </div>
            <figcaption className="mt-5 flex items-start justify-between gap-5 px-2">
              <span className="max-w-xs text-sm font-medium leading-6 text-foreground">
                {copy.intro.photoCaption}
              </span>
              <span className="text-right text-[10px] font-semibold uppercase leading-5 tracking-[0.14em] text-muted-foreground">
                {copy.intro.photoNote}
              </span>
            </figcaption>
          </figure>
        </div>
      </div>

      <div className="border-y border-border bg-card/60">
        <dl className="mx-auto grid w-full max-w-[1500px] grid-cols-2 px-5 sm:px-8 lg:grid-cols-4 lg:px-12">
          {copy.intro.facts.map((fact) => (
            <div
              key={fact.label}
              className="border-b border-r border-border px-4 py-6 last:border-r-0 odd:border-l-0 sm:px-6 lg:border-b-0 lg:py-7"
            >
              <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                {fact.label}
              </dt>
              <dd className="mt-2 text-sm font-medium text-foreground">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function EducationSection() {
  const { copy } = useLanguage();
  return (
    <section
      id="education"
      data-section="education"
      aria-labelledby="education-title"
      className="scroll-mt-24 bg-card"
    >
      <div className="mx-auto w-full max-w-[1500px] px-5 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
        <SectionHeading
          eyebrow={copy.education.eyebrow}
          title={copy.education.title}
          description={copy.education.description}
          id="education-title"
        />
        <div className="mt-16 grid lg:grid-cols-12 lg:gap-10">
          <div className="hidden lg:col-span-3 lg:block" aria-hidden="true">
            <span className="font-display text-[8rem] leading-none text-primary/15">02</span>
          </div>
          <ol className="lg:col-span-9">
            {copy.education.items.map((item, index) => (
              <li
                key={item.period}
                className="relative grid gap-4 border-t border-border py-8 last:border-b sm:grid-cols-12 sm:gap-6 sm:py-10"
              >
                <div className="sm:col-span-3">
                  <span className="inline-flex rounded-full bg-secondary px-3 py-1.5 text-[11px] font-semibold tracking-wide text-secondary-foreground">
                    {item.period}
                  </span>
                </div>
                <div className="sm:col-span-9">
                  <div className="flex items-start gap-4">
                    <span className="mt-1 text-[11px] tabular-nums text-primary">0{index + 1}</span>
                    <div>
                      <h3 className="font-display text-3xl leading-tight text-foreground sm:text-4xl">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                        {item.location}
                      </p>
                      <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function SubjectsSection() {
  const { copy } = useLanguage();
  return (
    <section
      id="subjects"
      data-section="subjects"
      aria-labelledby="subjects-title"
      className="scroll-mt-24"
    >
      <div className="mx-auto w-full max-w-[1500px] px-5 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
        <SectionHeading
          eyebrow={copy.subjects.eyebrow}
          title={copy.subjects.title}
          description={copy.subjects.description}
          id="subjects-title"
        />
        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-3">
          {copy.subjects.items.map((subject, index) => (
            <article
              key={subject.title}
              className="group bg-card p-7 transition-colors hover:bg-secondary sm:p-9 lg:p-10"
            >
              <span className="font-display text-5xl italic text-primary/45">0{index + 1}</span>
              <h3 className="mt-10 font-display text-3xl leading-tight text-foreground sm:text-4xl">
                {subject.title}
              </h3>
              <p className="mt-5 text-sm leading-7 text-muted-foreground">{subject.description}</p>
              <ul className="mt-8 space-y-3 border-t border-border pt-6">
                {subject.skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-3 text-xs font-medium text-foreground"
                  >
                    <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                    {skill}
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

function ActivitiesSection() {
  const { copy } = useLanguage();
  return (
    <section
      id="activities"
      data-section="activities"
      aria-labelledby="activities-title"
      className="scroll-mt-24 bg-secondary"
    >
      <div className="mx-auto w-full max-w-[1500px] px-5 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
        <SectionHeading
          eyebrow={copy.activities.eyebrow}
          title={copy.activities.title}
          description={copy.activities.description}
          id="activities-title"
        />
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {copy.activities.items.map((activity, index) => {
            const Icon = activityIcons[activity.id];
            const photo = portfolioPhotos[activity.id];
            return (
              <article
                key={activity.id}
                className={`group ${index === 1 ? "md:translate-y-10" : ""}`}
              >
                <figure className="overflow-hidden rounded-[2rem] border border-primary/15 bg-card p-2 shadow-soft">
                  {photo ? (
                    <img
                      src={photo}
                      alt={activity.photoAlt}
                      loading="lazy"
                      className="aspect-[4/3] w-full rounded-[1.6rem] object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[1.6rem] bg-accent text-primary">
                      <span className="absolute left-6 top-5 text-[10px] font-semibold uppercase tracking-[0.18em]">
                        0{index + 1}
                      </span>
                      <Icon className="size-20 stroke-[1.1]" strokeWidth={1} aria-hidden="true" />
                      <span className="absolute bottom-5 right-6 font-display text-xl italic">
                        {activity.title}
                      </span>
                    </div>
                  )}
                </figure>
                <div className="px-3 pb-2 pt-6">
                  <h3 className="font-display text-3xl text-foreground">{activity.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {activity.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  const { copy } = useLanguage();
  return (
    <section
      id="projects"
      data-section="projects"
      aria-labelledby="projects-title"
      className="scroll-mt-24 bg-foreground text-background"
    >
      <div className="mx-auto w-full max-w-[1500px] px-5 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:gap-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-sand lg:col-span-3 lg:pt-4">
            {copy.projects.eyebrow}
          </p>
          <div className="lg:col-span-9">
            <h2
              id="projects-title"
              className="max-w-3xl font-display text-5xl leading-[0.98] tracking-[-0.025em] sm:text-6xl lg:text-7xl"
            >
              {copy.projects.title}
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-background/70">
              {copy.projects.description}
            </p>
          </div>
        </Reveal>

        <div className="mt-16 space-y-6">
          {copy.projects.items.map((project, index) => (
            <article
              key={project.name}
              className="group grid overflow-hidden rounded-[2rem] border border-background/15 bg-background/[0.06] lg:grid-cols-12"
            >
              <div className="flex items-start justify-between border-b border-background/15 p-7 sm:p-10 lg:col-span-4 lg:border-b-0 lg:border-r">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-sand">
                    {project.type}
                  </p>
                  <h3 className="mt-5 font-display text-5xl tracking-tight sm:text-6xl">
                    {project.name}
                  </h3>
                </div>
                <span className="font-display text-3xl italic text-background/30">
                  0{index + 1}
                </span>
              </div>
              <div className="p-7 sm:p-10 lg:col-span-8">
                <p className="max-w-2xl text-base leading-8 text-background/75">
                  {project.description}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label={project.name}>
                  {project.technologies.map((technology) => (
                    <li
                      key={technology}
                      className="rounded-full border border-background/20 px-3 py-1.5 text-[11px] font-medium text-background/85"
                    >
                      {technology}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 border-t border-background/15 pt-6">
                  <h4 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-sand">
                    {project.contributionLabel}
                  </h4>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-background/85">
                    {project.contribution}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function PlansSection() {
  const { copy } = useLanguage();
  return (
    <section
      id="plans"
      data-section="plans"
      aria-labelledby="plans-title"
      className="scroll-mt-24 bg-card"
    >
      <div className="mx-auto w-full max-w-[1500px] px-5 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
        <SectionHeading
          eyebrow={copy.plans.eyebrow}
          title={copy.plans.title}
          description={copy.plans.description}
          id="plans-title"
        />
        <ol className="mt-16 lg:ml-[25%]">
          {copy.plans.items.map((item, index) => (
            <li
              key={item}
              className="group grid grid-cols-[3rem_1fr_auto] items-center gap-4 border-t border-border py-6 last:border-b sm:grid-cols-[5rem_1fr_auto] sm:py-7"
            >
              <span className="font-display text-2xl italic text-primary/60">0{index + 1}</span>
              <p className="max-w-3xl text-base leading-7 text-foreground sm:text-lg">{item}</p>
              <ArrowUpRight
                className="size-5 text-primary/40 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ContactSection() {
  const { copy } = useLanguage();
  return (
    <section
      id="contact"
      data-section="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-24 bg-primary text-primary-foreground"
    >
      <div className="mx-auto w-full max-w-[1500px] px-5 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
        <Reveal>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-foreground/70">
            {copy.contact.eyebrow}
          </p>
          <div className="mt-10 grid items-end gap-10 lg:grid-cols-12">
            <h2
              id="contact-title"
              className="font-display text-6xl leading-[0.95] tracking-[-0.03em] sm:text-7xl lg:col-span-8 lg:text-8xl"
            >
              {copy.contact.title}
            </h2>
            <p className="max-w-md text-base leading-8 text-primary-foreground/75 lg:col-span-4">
              {copy.contact.description}
            </p>
          </div>
          <a
            href="https://github.com/beisen-dilnaz"
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-12 flex min-h-16 items-center justify-between gap-5 rounded-full border border-primary-foreground/30 px-6 py-4 text-sm font-semibold transition-colors hover:bg-primary-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary sm:max-w-md"
            aria-label={`${copy.contact.button}: ${copy.contact.linkLabel}`}
          >
            <span className="flex items-center gap-3">
              <Github className="size-5" aria-hidden="true" />
              {copy.contact.button}
            </span>
            <ArrowUpRight
              className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
          <p className="mt-5 text-xs tracking-wide text-primary-foreground/60">
            {copy.contact.linkLabel}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function PrivacySection() {
  const { copy } = useLanguage();
  return (
    <section
      id="privacy"
      data-section="privacy"
      aria-labelledby="privacy-title"
      className="scroll-mt-24"
    >
      <div className="mx-auto w-full max-w-[1500px] px-5 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
        <SectionHeading
          eyebrow={copy.privacy.eyebrow}
          title={copy.privacy.title}
          description={copy.privacy.description}
          id="privacy-title"
        />
        <ul className="mt-14 grid gap-x-10 lg:ml-[25%] lg:grid-cols-2">
          {copy.privacy.items.map((item, index) => (
            <li
              key={item}
              className="flex gap-4 border-t border-border py-5 text-sm leading-7 text-muted-foreground lg:last:col-span-2"
            >
              <span className="mt-1 text-[10px] font-semibold tabular-nums text-primary">
                0{index + 1}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Footer() {
  const { copy } = useLanguage();
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
          {copy.footer.text}
        </p>
        <a
          href="#intro"
          className="inline-flex items-center gap-2 self-start rounded-sm text-xs font-semibold text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {copy.footer.backToTop}
          <ArrowUp className="size-4" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}

function PortfolioContent() {
  const { copy } = useLanguage();
  return (
    <div className="min-h-screen overflow-x-clip bg-background font-sans text-foreground">
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground focus:translate-y-0"
      >
        {copy.skipToContent}
      </a>
      <Header />
      <main id="main-content">
        <IntroSection />
        <EducationSection />
        <SubjectsSection />
        <ActivitiesSection />
        <ProjectsSection />
        <PlansSection />
        <ContactSection />
        <PrivacySection />
      </main>
      <Footer />
    </div>
  );
}

export function Portfolio() {
  return (
    <LanguageProvider>
      <PortfolioContent />
    </LanguageProvider>
  );
}
