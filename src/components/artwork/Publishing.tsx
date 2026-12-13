import { accent, ink, light, paper, steps, tone } from "./inks";

// An editorial sheet enters the web. Everything on the page is a geometric
// printing mark, with no company content or reconstruction of a CMS.
export function Publishing() {
  return (
    <>
      <g transform="translate(344 248) rotate(19)" fill="none" stroke={ink} strokeWidth="3">
        <g className="art-globe">
          <circle r="216" fill={tone} />
          {[65, 127, 178, 206].map((rx) => (
            <ellipse key={rx} rx={rx} ry="216" />
          ))}
          <path d="M-216 0h432 M0-216v432" />
          {[-200, -168, -122, -64, 64, 122, 168, 200].map((y) => {
            const x = Math.sqrt(216 * 216 - y * y).toFixed(2);
            return <path key={y} d={`M-${x} ${y}H${x}`} />;
          })}
        </g>
      </g>
      <g
        transform="translate(53 150) rotate(-12 184 168)"
        stroke={ink}
        strokeWidth="4"
        strokeLinejoin="round"
      >
        <g className="art-sheet">
          <path fill={ink} d="M0 27h371v296H0z" />
          <path fill={tone} d="M6 19h371v296H6z" />
          <path fill={paper} d="M12 11h371v296H12z" />
          <path fill={light} d="M18 3h371v296H18z" />
          <path d="M18 46h371M46 25h2m15 0h2m15 0h2" strokeLinecap="round" strokeWidth="6" />
          <path d="M310 24h57" strokeWidth="3" />
          <path d="M42 69h202v25H42zM42 110h158v24H42z" stroke="none" />
          <path fill={paper} d="M42 166h142v110H42z" stroke="none" />
          <circle cx="113" cy="221" r="44" fill={ink} stroke="none" />
          <path d="M42 276 115 199l69 77Z" fill={tone} stroke="none" />
          <path d="M205 170h155m-155 20h155m-155 20h96m-96 40h155m-155 20h119" strokeWidth="7" />
          <g className="art-upload" transform="translate(324 125)">
            <circle r="63" fill={accent} />
            <path
              d="M0 30v-60m-26 26L0-30 26-4"
              stroke={light}
              strokeWidth="10"
              fill="none"
              strokeLinejoin="miter"
            />
          </g>
        </g>
      </g>
      <g transform="translate(391 276) rotate(-17)">
        <g className="art-pointer" stroke={ink} strokeWidth="5" strokeLinejoin="round">
          <path d="M-9 12v190l45-43 39 84 44-21-40-83h65Z" />
          <path d="M0 0v190l45-43 39 84 44-21-40-83h65Z" fill={light} />
          <path d="m21 45 84 69H62l-41 35Z" fill={ink} stroke="none" />
        </g>
      </g>
    </>
  );
}

// Generic closed file and lock. No records, permissions or workflows.
export function Records() {
  return (
    <g stroke={ink} strokeWidth="4" strokeLinejoin="round">
      <g transform="translate(80 110) skewY(-10)">
        <path d="M0 349V24Q0 0 24 0h116l40 46h222q17 0 17 17v286Z" fill={ink} />
        <path d="M25 331V42h378v289Z" fill={accent} />
        <g className="art-file">
          <path d="M35 338V58h235l32-49h114v329Z" fill={tone} />
          <path d="M53 328V81h334v247Z" fill={light} />
          <path d="M53 96h334M53 110h334" strokeWidth="2.5" />
        </g>
        <g transform="skewX(-7)">
          <path d="M40 350v-204q0-20 20-20h396q20 0 20 20v204Z" fill={light} />
          <path d="M40 350v-185q0-20 20-20h216l26-27h160q20 0 20 20v212Z" fill={accent} />
          <path d="M64 313V171h393v142Z" fill="none" stroke={paper} strokeWidth="1.5" />
          <path d="M80 191h81m-81 12h81m-81 12h81" stroke={light} strokeWidth="5" />
          {steps(12).map((i) => (
            <path key={i} d={`M${85 + i * 7} 263v35`} stroke={ink} strokeWidth={i % 3 ? 3 : 5} />
          ))}
        </g>
        <path d="M0 350h441v13H0Z" fill={ink} />
      </g>
      <g transform="translate(323 225) rotate(12 95 110)">
        <g className="art-lock">
          <path d="M30 95V63a68 68 0 1 1 136 0v32" strokeWidth="46" fill="none" />
          <path d="M34 91V59a66 66 0 1 1 132 0v32" strokeWidth="30" stroke={tone} fill="none" />
          <path d="M23 91V59a77 77 0 0 1 137-47" strokeWidth="8" stroke={light} fill="none" />
          <rect x="-14" y="93" width="224" height="161" rx="21" fill={ink} />
          <rect x="-6" y="80" width="224" height="158" rx="21" fill={light} />
          <path d="M10 214h188" stroke={tone} strokeWidth="8" />
          <path d="M95 164a28 28 0 1 1 23 0l9 34H86Z" />
        </g>
      </g>
    </g>
  );
}

export function Education() {
  return (
    <>
      <g
        transform="translate(300 289) scale(1 .89)"
        stroke={ink}
        strokeWidth="4"
        strokeLinejoin="round"
      >
        <path d="M-250-40Q-120-71 0-5 107-71 250-40v224Q118 150 22 205h-44Q-92 150-250 184Z" />
        {[-1, 1].map((side) => (
          <g key={side} transform={`scale(${side} 1)`}>
            {steps(4).map((i) => (
              <path
                key={i}
                fill={i === 3 ? light : paper}
                strokeWidth="3"
                d={`M0 184Q98 ${116 - i * 11} ${234 - i * 4} ${163 - i * 13}v-210Q95 ${-83 - i * 13} 0-15Z`}
              />
            ))}
            <g className="art-leaf">
              <path d="M0-15 Q85-160 194-104V94Q85 49 0 184Z" fill={light} />
              {steps(6).map((i) => (
                <path
                  key={i}
                  d={`M30 ${7 + i * 23}Q92 ${-70 + i * 23} 167 ${-51 + i * 23}`}
                  strokeWidth="4"
                  fill="none"
                />
              ))}
              <path d="M0-15Q51-155 124-176V23Q52 52 0 184Z" fill={tone} />
              <path d="M0-15Q45-138 81-140V21Q41 68 0 184Z" fill={ink} />
            </g>
          </g>
        ))}
        <path d="M-169 103q27-2 55 4v111l-27-20-28 15Z" fill={accent} stroke="none" />
      </g>
      <g className="art-letters">
        <g transform="translate(70 74) rotate(-12 100 90)" fillRule="evenodd">
          <path d="M0 166 68 0h51l68 166h-56l-9-29H63l-9 29Zm76-70h33L93 43Z" fill={ink} />
          <path d="M10 154 78-12h51l68 166h-56l-9-29H73l-9 29Zm76-70h33L103 31Z" fill={accent} />
        </g>
        <g transform="translate(337 28) rotate(8 90 95) scale(1 .77)">
          <path d="M23 41Q-21 154 115 118Q178 102 139 48L165 9Q222 124 146 155Q8 208 1 122Q-2 83 23 41Z" />
          <path
            d="M63 193l20-20 21 20-21 21Zm44 0 20-20 21 20-21 21Zm-22 24 20-20 21 20-21 21Z"
            fill={accent}
          />
        </g>
      </g>
    </>
  );
}
