export function PageHeader({
  heading,
  lede,
}: {
  heading: string;
  lede: string;
}) {
  return (
    <header className="flex flex-col gap-4">
      <h1 className="type-display">{heading}</h1>
      <p className="type-lede">{lede}</p>
    </header>
  );
}
