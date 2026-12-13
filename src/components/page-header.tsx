import { HexDot } from "@/components/growb-logo";
import { Badge } from "@/components/ui/badge";

export function PageHeader({
  heading,
  lede,
  eyebrow,
  actions,
}: {
  heading: string;
  lede: string;
  eyebrow?: string;
  actions?: React.ReactNode;
}) {
  return (
    <header className="flex flex-col gap-5">
      {eyebrow ? (
        <Badge variant="outline" className="w-fit font-heading tracking-wide">
          <HexDot />
          <span>{eyebrow}</span>
        </Badge>
      ) : null}
      <h1 className="type-display">{heading}</h1>
      <p className="type-lede max-w-2xl">{lede}</p>
      {actions ? (
        <div className="flex flex-wrap items-center gap-3 pt-2">{actions}</div>
      ) : null}
    </header>
  );
}
