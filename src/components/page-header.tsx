export function PageHeader({
  heading,
  lede,
  actions,
}: {
  heading: string;
  lede: string;
  actions?: React.ReactNode;
}) {
  return (
    <header className="flex flex-col gap-5">
      <h1 className="type-display">{heading}</h1>
      <p className="type-lede max-w-2xl">{lede}</p>
      {actions ? (
        <div className="flex flex-wrap items-center gap-3 pt-2">{actions}</div>
      ) : null}
    </header>
  );
}
