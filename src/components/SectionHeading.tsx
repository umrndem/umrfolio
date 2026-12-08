type SectionHeadingProps = {
  index: string;
  title: string;
  note?: string;
};

export function SectionHeading({ title, note }: SectionHeadingProps) {
  return (
    <header className="section-heading">
      <h2>{title}</h2>
      {note ? <p className="section-heading__note">{note}</p> : null}
    </header>
  );
}
