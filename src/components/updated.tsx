import { formatUpdated } from "@/lib/dates";

export function Updated({ date }: { date: string }) {
  return (
    <p className="text-sm text-muted-foreground">
      Son güncelleme <time dateTime={date}>{formatUpdated(date)}</time>
    </p>
  );
}
