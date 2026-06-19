"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site.config";
import { useLanguage } from "@/hooks/useLanguage";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const { about } = siteConfig;

export function AboutSplit() {
  const { t } = useLanguage();

  return (
    <Section id="about" className="bg-[#141414] text-white">
      <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
        <Reveal delay={0.05} className="order-last md:order-first">
          <div className="overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
            {about.image && (
              <Image
                src={about.image}
                alt={t({
                  es: "Equipo de Propack Papelera en el local",
                  en: "The Propack Papelera team at the store",
                })}
                width={1148}
                height={928}
                className="h-auto w-full"
              />
            )}
          </div>
        </Reveal>

        <Reveal>
          <SectionHeading eyebrow={about.eyebrow} title={about.title} tone="onColor" />
          <div className="mt-5 space-y-4">
            {t(about.body).map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-white/70 md:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {about.highlights && about.highlights.length > 0 && (
            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
              {about.highlights.map((highlight) => (
                <div key={highlight.value}>
                  <dt className="font-heading text-2xl font-extrabold text-primary md:text-3xl">
                    {highlight.value}
                  </dt>
                  <dd className="mt-1 text-xs text-white/60 md:text-sm">
                    {t(highlight.label)}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </Reveal>
      </div>
    </Section>
  );
}
