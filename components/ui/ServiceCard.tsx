"use client";

import Link from "next/link";
import type { Offering } from "@/config/site.types";
import { useLanguage } from "@/hooks/useLanguage";
import { offeringSlug } from "@/lib/slug";
import { CategoryIcon } from "@/components/ui/categoryIcons";

export function ServiceCard({ item }: { item: Offering }) {
  const { t } = useLanguage();

  return (
    <Link
      href={`/oferta/${offeringSlug(item)}`}
      className="group flex h-full flex-col rounded-xl border border-foreground/10 bg-white p-6 transition-colors duration-200 hover:border-primary/50"
    >
      <CategoryIcon
        slug={offeringSlug(item)}
        className="h-7 w-7 text-primary"
      />
      <h3 className="mt-4 font-heading text-base font-bold text-foreground transition-colors group-hover:text-primary md:text-lg">
        {t(item.name)}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/70">
        {t(item.description)}
      </p>
    </Link>
  );
}
