import type { homeContent } from "@/content/home";

type Stage = (typeof homeContent.approach.steps)[number]["key"];

const ink = "var(--color-print-black)";
const paper = "var(--color-on-brand)";
const red = "var(--color-brand-fill)";
const lilac = "var(--color-print-lilac)";
const lime = "var(--color-print-lime)";
const gold = "var(--color-print-gold)";

function Illustration({ step }: { step: Stage }) {
  return (
    <svg
      className="process-ring__illustration"
      viewBox="0 0 240 240"
      fill={paper}
      stroke={ink}
      strokeWidth="4"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {step === "A" && (
        <g transform="rotate(-8 120 120)">
          <path d="M37 37h128v173H37z" fill={ink} />
          <path d="M28 28h128v173H28z" />
          <path d="M45 50h63M45 64h89M45 169h54M45 182h76" />
          <path d="M46 82h90v69H46z" fill={lilac} />
          <path d="m47 82 89 69m0-69-89 69" strokeWidth="2" />
          <g className="process-pencil">
            <g transform="rotate(37 181 120)">
              <path d="M168 37h29v140l-14.5 29-14.5-29Z" fill={gold} />
              <path d="M168 37h29v23h-29z" fill={red} />
              <path d="M168 60h29v12h-29zM168 177h29l-14.5 29Z" />
              <path d="M182 72v105" />
              <path d="M178 195h9l-4.5 11Z" fill={ink} />
            </g>
          </g>
        </g>
      )}
      {step === "B" && (
        <>
          <path d="M45 62v116m75-94v120m75-142v116" strokeDasharray="5 6" stroke="currentColor" />
          {[lime, lilac, paper].map((fill, i) => (
            <g key={fill} className="process-layer">
              <g transform={`translate(120 ${172 - i * 58})`}>
                <path d="M-89 0 0 39 89 0v10L0 49l-89-39Z" fill={ink} />
                <path d="M-89 0 0-39 89 0 0 39Z" fill={fill} />
                <path d="M-52 0 0-23 52 0 0 23Z" fill={i === 2 ? red : paper} />
              </g>
            </g>
          ))}
        </>
      )}
      {step === "C" && (
        <g transform="rotate(6 120 120)">
          <path d="M33 49h184v139H33z" fill={ink} />
          <path d="M24 40h184v139H24z" />
          <path d="M24 40h184v29H24z" fill={lilac} />
          <path d="M37 54h7m6 0h7m6 0h7" strokeWidth="7" />
          <path d="m79 99-24 23 24 22m44-45 24 23-24 22m-14-53-16 62" fill="none" strokeWidth="7" />
          <circle cx="177" cy="165" r="44" fill={lime} />
          <path
            className="process-check"
            d="m155 165 15 15 29-32"
            strokeWidth="9"
            pathLength="1"
            fill="none"
          />
        </g>
      )}
    </svg>
  );
}

export function ApproachDiagram({ step, illustration }: { step: Stage; illustration?: boolean }) {
  if (illustration) return <Illustration key={step} step={step} />;

  return (
    <svg
      className="process-icon"
      viewBox="0 0 100 90"
      width="100"
      height="90"
      fill="none"
      stroke="currentColor"
      strokeWidth="5"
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
          <path d="m6 45 44 20 44-20M6 65l44 20 44-20" />
        </>
      )}
      {step === "C" && (
        <>
          <path d="M77 26a34 34 0 1 0 5 28M84 8v23H61" />
          <path d="m34 45 10 10 22-22" strokeWidth="8" />
        </>
      )}
    </svg>
  );
}
