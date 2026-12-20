import { sectionIds } from "@/content/navigation";

export function NavigationGlyph({ id, className }: { id: string; className: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="20"
      height="20"
      aria-hidden="true"
      fill="currentColor"
    >
      {id === sectionIds.work && (
        <>
          <path d="M1 1h9v9H1z" />
          <path d="M14 1h9v9h-9z" />
          <path d="M14 14h9v9h-9z" />
          <path d="M1 14h9v9H1z" />
        </>
      )}
      {id === sectionIds.approach && (
        <>
          <path d="M0 22 5 2h4L4 22Z" />
          <path d="M7.5 22 12.5 2h4l-5 20Z" />
          <path d="M15 22 20 2h4l-5 20Z" />
        </>
      )}
      {id === sectionIds.about && (
        <path d="M10 0h4v7.2l5.1-5.1L22 5l-5 5h7v4h-7l5 5-2.9 2.9-5.1-5.1V24h-4v-7.2l-5.1 5.1L2 19l5-5H0v-4h7L2 5l2.9-2.9L10 7.2Z" />
      )}
      {id === sectionIds.contact && (
        <path d="M2 12h16m-7-8 8 8-8 8" fill="none" stroke="currentColor" strokeWidth="3" />
      )}
    </svg>
  );
}
