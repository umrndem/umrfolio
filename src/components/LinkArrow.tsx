export function LinkArrow({ back = false }: { back?: boolean }) {
  return (
    <span className="link-arrow" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none">
        <path
          d={back ? "M22 12H3m8-8-8 8 8 8" : "M4 20 20 4M5 4h15v15"}
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    </span>
  );
}
