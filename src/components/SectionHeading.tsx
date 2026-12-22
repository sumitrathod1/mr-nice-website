type Props = {
  id?: string;
  title: string;
  intro?: string;
  /** Heading level. Sections on a page use h2 by default. */
  as?: "h2" | "h3";
};

export function SectionHeading({ id, title, intro, as: Tag = "h2" }: Props) {
  return (
    <div className="mb-6">
      <Tag id={id} className="text-2xl font-bold text-navy sm:text-3xl">
        <span aria-hidden="true" className="mb-2 block h-1 w-10 rounded bg-plate" />
        {title}
      </Tag>
      {intro && <p className="mt-2 max-w-2xl text-muted">{intro}</p>}
    </div>
  );
}
