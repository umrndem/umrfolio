type SectionHeadingProps = {
  id: string;
  index: string;
  title: string;
  note?: string;
};

export function SectionHeading({ id, index, title, note }: SectionHeadingProps) {
  return (
    <header className="section-heading">
      <h2 id={id}>
        <span className="section-heading__index" aria-hidden="true">
          {index}
        </span>
        {title}
      </h2>
      {note ? <p className="section-heading__note">{note}</p> : null}
    </header>
  );
}
