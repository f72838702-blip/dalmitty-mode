"use client";

/**
 * Corps de la page d'accueil, rendu côté client pour pouvoir consommer la
 * langue courante (`useLocale`). Les métadonnées SEO restent dans
 * `app/page.tsx` (serveur, français canonique).
 *
 * Layout « Bento glass coloré » : grille modulaire de cartes glass teintées
 * par accent (rose / violet / amber / emerald / sky / coral), distincte du
 * hero 3D navy/or de dalmitty-2. Aucune dépendance 3D / WebGL.
 */

import type { CSSProperties } from "react";
import {
  ArrowDown,
  ArrowRight,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Sparkles,
  Quote,
  Star,
  Check,
  ChevronDown,
  Package,
  Shirt,
  ShoppingBag,
  Glasses,
  Footprints,
  Scissors,
  Globe,
  BadgePercent,
  Timer,
  ShieldCheck,
  Truck,
  type LucideIcon,
} from "lucide-react";

/**
 * Icône Facebook (les icônes de marques n'existent plus dans lucide-react —
 * même SVG que le footer, pour rester cohérent).
 */
const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07c0 6.02 4.39 11.01 10.12 11.93v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.69.24 2.69.24v2.97h-1.52c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8v8.44C19.61 23.08 24 18.09 24 12.07z" />
  </svg>
);

/** Page Facebook officielle de Dalmitty Commercial EI. */
const FACEBOOK_URL = "https://www.facebook.com/share/195tUMhmav/";

import { useLocale } from "@/lib/i18n";
import { useReveal } from "@/lib/use-reveal";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Contact } from "@/components/contact";
import { StatCounter } from "@/components/stat-counter";

/* -------------------------------------------------------------------------- */
/*  Tables d'icônes (nom stocké en données -> composant Lucide)                */
/* -------------------------------------------------------------------------- */

const PRODUCT_ICONS: Record<string, LucideIcon> = {
  Shirt,
  ShoppingBag,
  Glasses,
  Footprints,
  Scissors,
  Globe,
  Package,
};

const WHY_ICONS: Record<string, LucideIcon> = {
  BadgePercent,
  Timer,
  ShieldCheck,
  Truck,
};

// Icônes des pastilles de confiance (ordre fixe : sourcing, livraison, gros).
const TRUST_ICONS: LucideIcon[] = [Globe, Truck, ShoppingBag];

// Accents bento rotatifs (un par carte, cycle coloré).
const ACCENTS = [
  "bento-violet",
  "bento-rose",
  "bento-amber",
  "bento-emerald",
  "bento-sky",
  "bento-coral",
  "bento-fuchsia",
] as const;

const accent = (i: number) => ACCENTS[i % ACCENTS.length];

/* Photos collections (Unsplash, auto-hébergées dans /public/img). */
const COLLECTION_IMAGES: Record<string, string> = {
  "pret-a-porter-homme": "/img/collection-homme.jpg",
  "pret-a-porter-femme": "/img/collection-femme.jpg",
  accessoires: "/img/collection-accessoires.jpg",
  chaussures: "/img/collection-chaussures.jpg",
  textile: "/img/collection-textile.jpg",
  sourcing: "/img/collection-sourcing.jpg",
};

/* -------------------------------------------------------------------------- */
/*  Sous-composant : en-tête de section                                          */
/* -------------------------------------------------------------------------- */

function SectionHeading({
  eyebrow,
  title,
  subtitle,
  id,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  id?: string;
}) {
  return (
    <div className="reveal mx-auto mb-12 max-w-2xl text-center">
      <p className="mb-3 inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wider text-bronze-700 dark:text-bronze-400">
        <Sparkles className="h-4 w-4" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className="font-display scroll-mt-24 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-slate-600 dark:text-slate-400">{subtitle}</p>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                        */
/* -------------------------------------------------------------------------- */

export function HomeContent() {
  const { site, ui } = useLocale();
  const { profile, stats, products, why, steps, testimonials, faq, heroGradient } = site;

  const trustPills = ui.trust.map((t, i) => ({
    icon: TRUST_ICONS[i] ?? Star,
    label: t.label,
  }));

  const heroBg = `linear-gradient(120deg, ${heroGradient.color1}, ${heroGradient.color2}, ${heroGradient.color3})`;

  // Apparition en douceur des sections/cartes au scroll (stagger par --rv-delay).
  useReveal();

  return (
    <>
      <Header />

      <main id="apropos">
        {/* HERO — bento glass coloré sur fond dégradé animé */}
        <section className="relative isolate overflow-hidden">
          <div
            className="absolute inset-0 -z-10 animate-gradient-fallback bg-[length:200%_200%]"
            style={{ backgroundImage: heroBg }}
            aria-hidden="true"
          />
          <div className="hero-light absolute inset-0 -z-10" aria-hidden="true" />

          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 auto-rows-[minmax(110px,auto)]">
              {/* Carte feature : identité + CTAs */}
              <div className="bento bento-violet bento-feature col-span-2 flex flex-col justify-between p-6 sm:p-8 md:row-span-2">
                <div>
                  {profile.available && (
                    <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-medium text-emerald-700 dark:bg-white/10 dark:text-emerald-300">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                      </span>
                      {ui.hero.available}
                    </span>
                  )}

                  <span className="text-gradient-prism font-display block text-6xl font-bold tracking-tight sm:text-7xl">
                    {profile.monogram}
                  </span>

                  <h1 className="font-display mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
                    {profile.name}
                  </h1>
                  <p className="mt-2 text-base font-semibold text-bronze-800 dark:text-bronze-300">
                    {profile.role}
                  </p>
                  <p className="mt-3 max-w-xl text-sm text-slate-700 dark:text-slate-300 sm:text-base">
                    {profile.tagline}
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="#produits"
                    className="btn-sheen inline-flex items-center justify-center gap-2 rounded-full bg-bronze-700 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-bronze-900/30 transition-all hover:bg-bronze-500 hover:shadow-bronze-800/40 focus:outline-none focus:ring-2 focus:ring-bronze-500/50"
                  >
                    {ui.hero.ctaPrimary}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center rounded-full bg-white/70 px-6 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-white/90 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
                  >
                    {ui.hero.ctaSecondary}
                  </a>
                  <a
                    href={FACEBOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white/70 px-6 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-white/90 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
                  >
                    <FacebookIcon className="h-4 w-4 text-[#1877F2]" />
                    {ui.hero.facebook}
                  </a>
                </div>
              </div>

              {/* Localisation — carte photo boutique */}
              <div className="bento bento-sky bento-feature group col-span-2 relative flex items-end overflow-hidden p-5 md:col-span-2">
                <img
                  src="/img/hero-boutique.jpg"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent"
                  aria-hidden="true"
                />
                <p className="relative flex items-start gap-2 text-sm font-semibold leading-relaxed text-white">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-bronze-200" aria-hidden="true" />
                  {profile.location}
                </p>
              </div>

              {/* Téléphone */}
              {profile.phone && (
                <a
                  href={`tel:${profile.phone.replace(/\s/g, "")}`}
                  className="bento bento-emerald flex flex-col justify-center gap-1 p-5 transition-transform hover:-translate-y-0.5"
                >
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {ui.contact.whatsapp.includes("PDG") ? "Tél. / WhatsApp" : "Phone"}
                  </span>
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">
                    {profile.phone}
                  </span>
                </a>
              )}

              {/* E-mail */}
              <a
                href={`mailto:${profile.email}`}
                className="bento bento-rose flex flex-col justify-center gap-1 p-5 transition-transform hover:-translate-y-0.5"
              >
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-bronze-800 dark:text-bronze-300">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  E-mail
                </span>
                <span className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                  {profile.email}
                </span>
              </a>

              {/* Pastilles de confiance */}
              <ul className="bento bento-amber col-span-2 flex flex-wrap items-center gap-x-5 gap-y-2 p-5 md:col-span-4">
                {trustPills.map((pill) => (
                  <li
                    key={pill.label}
                    className="inline-flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    <pill.icon className="h-4 w-4 text-amber-600 dark:text-amber-300" aria-hidden="true" />
                    {pill.label}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-4 flex justify-center">
            <a
              href="#chiffres"
              className="text-slate-700/70 transition-colors hover:text-slate-900 dark:text-white/60 dark:hover:text-white"
              aria-label={ui.hero.scrollAria}
            >
              <ArrowDown className="h-6 w-6 animate-bounce" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* CHIFFRES CLÉS — bento compact */}
        <section
          id="chiffres"
          aria-label="Key figures"
          className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
        >
          <dl className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
            {stats.map((stat, i) => (
              <div
                key={stat.id}
                style={{ "--rv-delay": `${i * 80}ms` } as CSSProperties}
                className={`reveal bento ${accent(i)} p-5 text-center`}
              >
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <StatCounter
                    value={stat.value}
                    className="text-gradient-prism font-display block text-5xl font-bold tracking-tight sm:text-6xl"
                  />
                  <span className="mt-1 block text-sm text-slate-600 dark:text-slate-300">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* À PROPOS — carte feature large + photo */}
        <section className="mx-auto max-w-3xl scroll-mt-24 px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
          <SectionHeading eyebrow={ui.about.eyebrow} title={ui.about.title} />
          <div className="reveal bento bento-violet bento-feature p-6 text-base leading-relaxed text-slate-800 dark:text-slate-200 sm:p-8">
            <div className="sm:flex sm:items-center sm:gap-7">
              <img
                src="/img/hero-mode.jpg"
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="h-60 w-full rounded-2xl object-cover shadow-lg sm:w-52 sm:shrink-0"
              />
              <div className="mt-6 sm:mt-0">
                <p>{profile.bio}</p>
                <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-bronze-800 dark:text-bronze-300">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-bronze-700 text-xs font-bold text-white">
                    IB
                  </span>
                  {ui.about.ceoLine}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* COLLECTIONS / PRODUITS — bento avec carte feature */}
        <section
          id="produits"
          aria-labelledby="produits-title"
          className="mx-auto max-w-6xl scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
        >
          <SectionHeading
            id="produits-title"
            eyebrow={ui.products.eyebrow}
            title={ui.products.title}
            subtitle={ui.products.subtitle}
          />
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 auto-rows-[minmax(140px,auto)]">
            {products.map((product, i) => {
              const Icon = PRODUCT_ICONS[product.icon] ?? Package;
              const featured = i === 0;
              return (
                <article
                  key={product.id}
                  style={{ "--rv-delay": `${i * 70}ms` } as CSSProperties}
                  className={`reveal bento ${accent(i)} ${featured ? "bento-feature col-span-2 md:row-span-2" : ""} group flex flex-col pb-5 sm:pb-6`}
                >
                  <div
                    className={
                      featured
                        ? "relative min-h-72 flex-1 shrink-0 overflow-hidden"
                        : "relative aspect-[16/10] shrink-0 overflow-hidden"
                    }
                  >
                    <img
                      src={COLLECTION_IMAGES[product.id] ?? "/img/collection-sourcing.jpg"}
                      alt={product.title}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-slate-950/10 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute bottom-3 left-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/85 text-bronze-800 shadow-lg backdrop-blur dark:bg-slate-900/85 dark:text-bronze-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="px-5 sm:px-6">
                    <h3 className="font-display mt-4 text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
                      {product.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm text-slate-700 dark:text-slate-300">
                      {product.description}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {product.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full bg-white/70 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-white/10 dark:text-slate-200"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ATOUTS — bento */}
        <section
          id="atouts"
          aria-labelledby="atouts-title"
          className="mx-auto max-w-6xl scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
        >
          <SectionHeading id="atouts-title" eyebrow={ui.why.eyebrow} title={ui.why.title} />
          <div className="grid grid-cols-1 gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {why.map((item, i) => {
              const Icon = WHY_ICONS[item.icon] ?? Check;
              return (
                <article
                  key={item.id}
                  style={{ "--rv-delay": `${i * 80}ms` } as CSSProperties}
                  className={`reveal bento ${accent(i)} p-6`}
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/70 text-bronze-800 dark:bg-white/10 dark:text-bronze-300">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* PROCESS — bento + ligne de progression */}
        <section
          id="process"
          aria-labelledby="process-title"
          className="mx-auto max-w-6xl scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
        >
          <SectionHeading
            id="process-title"
            eyebrow={ui.process.eyebrow}
            title={ui.process.title}
            subtitle={ui.process.subtitle}
          />
          <ol className="relative grid grid-cols-1 gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div
              className="absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-bronze-700/0 via-bronze-700/40 to-bronze-700/0 lg:block"
              aria-hidden="true"
            />
            {steps.map((step, i) => (
              <li
                key={step.id}
                style={{ "--rv-delay": `${i * 80}ms` } as CSSProperties}
                className={`reveal bento ${accent(i)} relative p-6`}
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-bronze-700 text-sm font-bold text-white shadow-lg shadow-bronze-900/20">
                  {step.step}
                </span>
                <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* TÉMOIGNAGES — bento */}
        <section
          id="temoignages"
          aria-labelledby="temoignages-title"
          className="mx-auto max-w-6xl scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
        >
          <SectionHeading
            id="temoignages-title"
            eyebrow={ui.testimonials.eyebrow}
            title={ui.testimonials.title}
          />
          <div className="grid grid-cols-1 gap-3 sm:gap-4 sm:grid-cols-2 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <figure
                key={t.id}
                style={{ "--rv-delay": `${(i % 3) * 90}ms` } as CSSProperties}
                className={`reveal bento ${accent(i)} flex h-full flex-col p-6`}
              >
                <Quote className="h-8 w-8 text-bronze-700 dark:text-bronze-400" aria-hidden="true" />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                  {t.quote}
                </blockquote>
                <div
                  className="mt-5 flex items-center gap-1 text-amber-500"
                  aria-label={ui.testimonials.ratingAria}
                >
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <figcaption className="mt-4 flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-bronze-700 text-sm font-bold text-white">
                    {t.initials}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-slate-900 dark:text-white">
                      {t.author}
                    </span>
                    <span className="block text-xs text-slate-600 dark:text-slate-400">
                      {t.role}
                    </span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* FAQ — bento */}
        <section
          id="faq"
          aria-labelledby="faq-title"
          className="mx-auto max-w-3xl scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
        >
          <SectionHeading id="faq-title" eyebrow={ui.faq.eyebrow} title={ui.faq.title} />
          <div className="space-y-3">
            {faq.map((item, i) => (
              <details
                key={item.id}
                style={{ "--rv-delay": `${(i % 4) * 60}ms` } as CSSProperties}
                className={`reveal bento ${accent(i)} group p-4 sm:p-5`}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-slate-900 dark:text-white">
                  {item.question}
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-bronze-700 transition-transform group-open:rotate-180 dark:text-bronze-400"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* BANDE CTA */}
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="cta-band relative overflow-hidden rounded-3xl px-6 py-14 text-center sm:px-12 sm:py-16">
            <div className="relative z-10 mx-auto max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                {ui.cta.title}
              </h2>
              <p className="mt-3 text-bronze-100/90">{ui.cta.text}</p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href="#contact"
                  className="btn-sheen inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-bronze-800 shadow-lg transition-colors hover:bg-bronze-50 focus:outline-none focus:ring-2 focus:ring-white/60"
                >
                  {ui.cta.button}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                {profile.phone && (
                  <a
                    href={`https://wa.me/${profile.phone.replace(/[^\d]/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white/15 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/25"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    {ui.cta.whatsapp}
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default HomeContent;