"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site.config";
import { useLanguage } from "@/hooks/useLanguage";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { Reveal } from "@/components/ui/Reveal";
import { TruckIcon } from "@/components/ui/icons";
import { useDragScroll } from "@/hooks/useDragScroll";

const { offerings } = siteConfig;

export function Offerings() {
  const { t } = useLanguage();
  const scrollRef = useDragScroll<HTMLDivElement>();

  return (
    <Section id="offerings" className="bg-white">
      <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-foreground/10 shadow-md">
            <Image
              src="/delivery.png"
              alt={t({
                es: "Reparto de Propack Papelera",
                en: "Propack Papelera delivery",
              })}
              width={548}
              height={498}
              className="h-auto w-full"
            />
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <SectionHeading
            eyebrow={{ es: "Nuestros rubros", en: "Our categories" }}
            title={offerings.title}
            subtitle={offerings.subtitle}
          />
          <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-bold text-primary">
            <TruckIcon className="h-5 w-5" />
            {t({
              es: "Envíos sin cargo a tu local",
              en: "Free delivery to your business",
            })}
          </p>
        </Reveal>
      </div>

      <div
        ref={scrollRef}
        className="mt-12 -mx-6 flex snap-x snap-proximity scroll-px-6 gap-5 overflow-x-auto px-6 pb-4 select-none cursor-grab active:cursor-grabbing md:mx-0 md:flex-wrap md:justify-center md:gap-6 md:overflow-visible md:px-0 md:pb-0 md:scroll-px-0 md:cursor-auto md:select-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {offerings.items.map((item, index) => (
          <Reveal
            key={item.name.es}
            delay={index * 0.04}
            className="h-full w-[68vw] shrink-0 snap-start sm:w-[44vw] md:w-[calc(33.333%-1rem)]"
          >
            <ServiceCard item={item} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
