import { accent, ink, light, paper, tone } from "./inks";

function Earcup({ right = false }: { right?: boolean }) {
  return (
    <g transform={right ? "translate(600 0) scale(-1 1)" : undefined}>
      <g transform="rotate(-19 153 366)">
        <rect x="59" y="243" width="166" height="244" rx="78" />
        <rect x="61" y="233" width="164" height="244" rx="78" fill={tone} />
        <rect x="122" y="229" width="122" height="259" rx="60" />
        <path d="M167 454q9 17 22 22" fill="none" stroke={tone} strokeWidth="3" />
        <ellipse cx="202" cy="358" rx="35" ry="104" fill={tone} />
        <ellipse cx="199" cy="358" rx="22" ry="78" />
        <rect x="55" y="243" width="103" height="224" rx="51" fill={light} />
        <path d="M65 321V400Q65 455 115 463Q58 469 58 399V321Z" fill={tone} stroke="none" />
        {!right && <path d="M108 348v26m0 14v9" strokeWidth="8" strokeLinecap="round" />}
        <rect x="93" y="428" width="30" height="9" rx="4" stroke="none" />
      </g>
      <path d="M70 200l58 9-3 84q-1 28-33 28t-30-31Z" fill={light} />
      <path d="M70 200l58 9-1 21-59-9Z" fill={accent} />
      <circle cx="94" cy="290" r="16" />
      <circle cx="94" cy="290" r="7" stroke="none" fill={paper} />
    </g>
  );
}

export function Headphones() {
  return (
    <g transform="rotate(-12 300 270)" stroke={ink} strokeWidth="5" strokeLinejoin="round">
      <path
        d="M76 321v-60C76-40 524-40 524 261v60h-40v-60C484 31 116 31 116 261v60Z"
        fill={tone}
      />
      <path d="M77 219C99-18 501-18 523 219l-52 6C451 46 149 46 129 225Z" />
      <path d="M70 200C97-30 503-30 530 200l-58 9C444 20 156 20 128 209Z" fill={light} />
      <path d="M104 150C138 65 246 32 320 44" stroke={tone} strokeWidth="9" fill="none" />
      <Earcup />
      <Earcup right />
      <g transform="translate(210 212)" strokeWidth="4">
        {[24, 65, 110, 45, 86, 144, 93, 56, 75, 33].map((height, i) => (
          <g key={i} transform={`translate(${i * 20} 0)`}>
            <g className="art-bar" style={{ "--bar": i } as React.CSSProperties}>
              <rect x="-7" y={-height / 2} width="14" height={height} rx="7" fill={accent} />
            </g>
          </g>
        ))}
      </g>
    </g>
  );
}
