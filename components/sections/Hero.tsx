"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site.config";
import { useLanguage } from "@/hooks/useLanguage";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Reveal } from "@/components/ui/Reveal";
import { TruckIcon } from "@/components/ui/icons";

const { hero } = siteConfig;

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="hero"
      className="relative scroll-mt-16 overflow-hidden bg-[#141414] text-white"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-primary"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-[1.05fr_0.95fr] md:px-8 md:py-28">
        <Reveal>
          {hero.eyebrow && (
            <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
              <span aria-hidden className="h-px w-8 bg-primary" />
              {t(hero.eyebrow)}
            </span>
          )}
          <h1 className="mt-5 font-heading text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
            {t(hero.title)}
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-white/70 md:text-lg">
            {t(hero.subtitle)}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <WhatsAppButton label={t(hero.ctaText)} />
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-white/80">
              <TruckIcon className="h-5 w-5 text-primary" />
              {t({ es: "Envíos sin cargo en la zona", en: "Free local delivery" })}
            </span>
          </div>
        </Reveal>

        {hero.backgroundImage && (
          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-2xl border border-white/15 shadow-2xl ring-1 ring-white/5">
              <Image
                src={hero.backgroundImage}
                alt={t({
                  es: "Propack Papelera",
                  en: "Propack Papelera",
                })}
                width={1080}
                height={1080}
                priority
                className="h-auto w-full"
              />
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
