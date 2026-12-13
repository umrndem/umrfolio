export function ApproachDiagram({ step }: { step: "A" | "B" | "C" }) {
  return (
    <svg
      className="approach-grid__diagram"
      viewBox="0 0 100 90"
      width="100"
      height="90"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      aria-hidden="true"
    >
      {step === "A" && (
        <>
          <circle cx="35" cy="45" r="30" />
          <circle cx="65" cy="45" r="30" />
          <path d="M50 19a30 30 0 0 0 0 52 30 30 0 0 0 0-52Z" fill="currentColor" />
        </>
      )}
      {step === "B" && (
        <>
          <path d="m50 5 44 20-44 20L6 25Z" fill="currentColor" />
          <path d="m6 45 44 20 44-20" />
          <path d="m6 65 44 20 44-20" />
        </>
      )}
      {step === "C" && (
        <>
          <path d="M77 26a34 34 0 1 0 5 28" />
          <path d="M84 8v23H61" />
          <path d="m34 45 10 10 22-22" strokeWidth="7" />
        </>
      )}
    </svg>
  );
}
