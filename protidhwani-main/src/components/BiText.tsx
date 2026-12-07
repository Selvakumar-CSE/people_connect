import { cn } from "@/lib/utils";
import { containsBengaliScript } from "@/lib/language";

type Props = {
  bn: string;
  en: string;
  className?: string;
  bnClassName?: string;
  enClassName?: string;
  as?: "div" | "span" | "h1" | "h2" | "h3" | "p";
};

/** Tamil-dominant bilingual text block used throughout Protidhwani. */
export function BiText({ bn, en, className, bnClassName, enClassName, as: Tag = "div" }: Props) {
  const tamilText = containsBengaliScript(bn) ? en : bn;

  return (
    <Tag className={cn("leading-tight", className)}>
      <span lang="ta" className={cn("block font-semibold tracking-tight", bnClassName)}>
        {tamilText}
      </span>
      <span
        lang="en"
        className={cn(
          "mt-0.5 block text-[0.72em] font-medium uppercase tracking-[0.08em] text-muted-foreground",
          enClassName,
        )}
      >
        {en}
      </span>
    </Tag>
  );
}
