import { accent, ink, light, paper, steps, tone } from "./inks";

// Shapes only. There are deliberately no values, results or sample datasets.
export function Forecast() {
  return (
    <>
      <path
        stroke={tone}
        strokeWidth="1.5"
        opacity=".65"
        d={steps(13)
          .map((i) => `M0 ${30 + 40 * i}h600M${60 + i * 40} 0v540`)
          .join("")}
      />
      <g
        transform="translate(42 390) skewY(-10)"
        stroke={ink}
        strokeWidth="4"
        strokeLinejoin="round"
      >
        {[72, 144, 107, 166, 244, 220, 262].map((height, i) => (
          <g key={i} transform={`translate(${i * 64} 0)`}>
            <g className="art-bar" style={{ "--bar": i } as React.CSSProperties}>
              <path d={`M0 0v-${height}h44v${height}Z`} fill={i === 4 ? accent : light} />
              <path d={`M44 0v-${height}l16 14v${height}Z`} />
              <path d={`M0 0h44l16 14H16Z`} fill={i === 4 ? accent : tone} />
            </g>
          </g>
        ))}
      </g>
      <g fill="none" strokeLinejoin="round">
        <path d="M-12 273 62 252 125 164 196 208 256 140 326 42" stroke={ink} strokeWidth="18" />
        <path d="M-12 273 62 252 125 164 196 208 256 140 326 42" stroke={accent} strokeWidth="10" />
        <path
          className="art-forecast"
          d="M326 42 428 107 489 84 626 28"
          stroke={accent}
          strokeWidth="9"
          strokeDasharray="14 10"
        />
        <circle cx="326" cy="42" r="16" fill={accent} stroke={ink} strokeWidth="5" />
      </g>
      <g transform="translate(435 367)">
        <g className="art-pie" stroke={ink} strokeWidth="4" strokeLinejoin="round">
          <path d="M-6-111a120 120 0 1 0 120 120H48a54 54 0 1 1-54-54Z" fill={ink} />
          <path d="M-14-123a120 120 0 1 0 120 120H40a54 54 0 1 1-54-54Z" fill={light} />
          <path d="M-14 51v66a120 120 0 0 0 120-120H40a54 54 0 0 1-54 54Z" fill={tone} />
          <g className="art-slice">
            <path d="M7-137A120 120 0 0 1 127-17H61A54 54 0 0 0 7-71Z" fill={accent} />
          </g>
        </g>
      </g>
    </>
  );
}

function IncomingRows() {
  return (
    <g transform="translate(-57 28) rotate(8)">
      <path d="M0 0h242v240H0Z" fill={light} stroke={ink} strokeWidth="4" />
      <path d="M0 0h242v65H0Z" />
      <text
        x="97"
        y="50"
        fill={light}
        fontSize="48"
        fontWeight="700"
        letterSpacing="-3"
        fontFamily="var(--font-mono, monospace)"
      >
        CSV
      </text>
      <path
        d="M0 100h242M0 134h242M0 169h242M0 205h242M80 66v174m59-174v174m55-174v174"
        fill="none"
        stroke={ink}
        strokeWidth="3"
      />
      <g fill={accent}>
        {steps(5).map((i) => (
          <path
            key={i}
            d={`M${i % 2 ? 0 : 80} ${66 + i * 35}h${i % 2 ? 78 : 58}v32H${i % 2 ? 0 : 80}Z`}
          />
        ))}
      </g>
    </g>
  );
}

export function TickStream() {
  return (
    <>
      <g transform="translate(296 265) rotate(30)" strokeLinejoin="round">
        {[-1, 1].map((side) => (
          <g key={side} transform={`scale(${side} ${side})`}>
            {[-1, 0, 1].map((lane) => (
              <g key={lane} fill="none">
                <path
                  stroke={ink}
                  strokeWidth="25"
                  d={`M100 ${lane * 48}h102l60 ${lane * 60}h170`}
                />
                <path
                  stroke={light}
                  strokeWidth="16"
                  d={`M100 ${lane * 48}h102l60 ${lane * 60}h170`}
                />
                <path
                  className="art-stream"
                  stroke={accent}
                  strokeWidth="16"
                  strokeDasharray="28 42"
                  d={`M100 ${lane * 48}h102l60 ${lane * 60}h170`}
                />
              </g>
            ))}
          </g>
        ))}
        <g transform="rotate(-30) translate(-296 -265)">
          <IncomingRows />
        </g>
        {steps(4).map((i) => (
          <g key={i} transform={`rotate(${i * 90})`}>
            <path
              d={steps(7)
                .map((j) => `M${j * 32 - 104} -151h16v46h-16Z`)
                .join("")}
              fill={light}
              stroke={ink}
              strokeWidth="4"
            />
          </g>
        ))}
        <rect x="-132" y="-108" width="246" height="246" rx="13" fill={ink} />
        <rect
          x="-123"
          y="-123"
          width="246"
          height="246"
          rx="13"
          fill={tone}
          stroke={ink}
          strokeWidth="5"
        />
        <rect x="-102" y="-102" width="204" height="204" rx="5" />
        {[-1, 1].flatMap((x) =>
          [-1, 1].map((y) => (
            <circle key={x + ":" + y} cx={x * 90} cy={y * 90} r="4" fill={light} />
          )),
        )}
        <g transform="rotate(-30)">
          {[-12, 14, -2, 12, -13].map((dy, i) => (
            <g key={i} transform={`translate(${i * 31 - 62} ${dy})`}>
              <g
                className="art-tick"
                style={{ "--bar": i } as React.CSSProperties}
                fill={i % 2 ? accent : paper}
              >
                <path d="M-2-63h4v36h10v60H2v28h-4V33h-10v-60h10Z" />
              </g>
            </g>
          ))}
        </g>
      </g>
    </>
  );
}
