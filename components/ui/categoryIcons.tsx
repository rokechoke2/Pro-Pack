import type { ComponentType } from "react";
import {
  BoxIcon,
  CupIcon,
  PencilIcon,
  PrinterIcon,
  SparklesIcon,
} from "@/components/ui/icons";

type Icon = ComponentType<{ className?: string }>;

const categoryIcons: Record<string, Icon> = {
  limpieza: SparklesIcon,
  impresos: PrinterIcon,
  embalajes: BoxIcon,
  libreria: PencilIcon,
  descartables: CupIcon,
};

export function CategoryIcon({
  slug,
  className,
}: {
  slug: string;
  className?: string;
}) {
  const Icon = categoryIcons[slug] ?? BoxIcon;
  return <Icon className={className} />;
}
