type SectionHeadingProps = {
  id: string;
  title: string;
  note?: string;
};

export function SectionHeading({ id, title, note }: SectionHeadingProps) {
  return (
    <header className="section-heading">
      <h2 id={id}>{title}</h2>
      {note ? <p className="section-heading__note">{note}</p> : null}
    </header>
  );
}
