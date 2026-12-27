import { accent, ink, light, tone } from "./inks";

const highlight = "var(--xm6-highlight)";
const shade = "var(--xm6-shade)";
const shadow = "var(--xm6-shadow)";

function Materials() {
  return (
    <defs>
      <linearGradient id="xm6-band" x1=".15" y1=".3" x2="1" y2=".55">
        <stop stopColor={tone} />
        <stop offset=".37" stopColor={highlight} />
        <stop offset=".61" stopColor={tone} />
        <stop offset=".79" stopColor={shade} />
        <stop offset=".94" stopColor={highlight} />
        <stop offset="1" stopColor={tone} />
      </linearGradient>
      <linearGradient id="xm6-lining" x1=".08" y1=".93" x2=".92" y2=".1">
        <stop stopColor={tone} />
        <stop offset=".34" stopColor={shade} />
        <stop offset=".85" stopColor={shadow} />
        <stop offset="1" stopColor={shade} />
      </linearGradient>
      <linearGradient id="xm6-arm">
        <stop stopColor={shadow} />
        <stop offset=".26" stopColor={shade} />
        <stop offset=".6" stopColor={tone} />
        <stop offset=".89" stopColor={highlight} />
        <stop offset="1" stopColor={shade} />
      </linearGradient>
      <linearGradient id="xm6-hinge">
        <stop stopColor={ink} />
        <stop offset=".34" stopColor={shade} />
        <stop offset=".64" stopColor={tone} />
        <stop offset=".8" stopColor={highlight} />
        <stop offset="1" stopColor={ink} />
      </linearGradient>
      <radialGradient id="xm6-cushion" cx=".69" cy=".22" r=".8">
        <stop stopColor={tone} />
        <stop offset=".44" stopColor={shade} />
        <stop offset=".78" stopColor={shadow} />
        <stop offset="1" stopColor={ink} />
      </radialGradient>
      <radialGradient
        id="xm6-earpad"
        gradientUnits="userSpaceOnUse"
        gradientTransform="translate(249 391) rotate(27) scale(112 149)"
        cx="0"
        cy="0"
        r="1"
      >
        <stop offset=".44" stopColor={ink} />
        <stop offset=".65" stopColor={shade} />
        <stop offset=".8" stopColor={tone} />
        <stop offset=".86" stopColor={shade} />
        <stop offset="1" stopColor={shadow} />
      </radialGradient>
      <radialGradient id="xm6-well" cx=".35" cy=".74" r=".68">
        <stop stopColor={shadow} />
        <stop offset="1" stopColor={ink} />
      </radialGradient>
      <radialGradient id="xm6-shell" cx=".81" cy=".19" r=".9">
        <stop stopColor={highlight} />
        <stop offset=".29" stopColor={tone} />
        <stop offset=".79" stopColor={shade} />
        <stop offset="1" stopColor={shadow} />
      </radialGradient>
      <linearGradient id="xm6-pad" x1=".72" y1=".03" x2=".28" y2=".97">
        <stop stopColor={shade} />
        <stop offset=".8" stopColor={tone} />
        <stop offset="1" stopColor={shade} />
      </linearGradient>
    </defs>
  );
}

function Headband() {
  return (
    <>
      <g transform="translate(209 226) rotate(12) scale(.93)">
        <path d="M-16 0h30v86l-28 1Z" fill={`url(#xm6-arm) ${tone}`} strokeWidth="3.5" />
        <path d="M-15 0h30v14q-18-6-30 3Z" stroke="none" opacity=".4" />
        <circle cx="4" cy="27" r="7.5" strokeWidth="1.5" fill={accent} />
        <path d="M2 31v-8h2.5a2.2 2.2 0 0 1 0 4.4H2m2.5 0L7 31" stroke={light} strokeWidth="1.6" fill="none" />
        <path d="M-14 44q11-9 28-5" strokeWidth="2" fill="none" />
      </g>
      <path
        d="M190 221C223 99 291 31 344 44L361 78C309 77 257 142 231 230Q230 238 225 237Z"
        fill={`url(#xm6-lining) ${shade}`}
      />
      <path d="M223 215C246 131 308 55 355 75C309 25 240 138 223 215Z" opacity=".38" stroke="none" />
      <path
        d="M184 226C210 107 269 25 338 25C405 25 442 69 432 138L424 194L373 188C375 127 372 77 340 61C296 39 245 111 214 234Z"
        fill={`url(#xm6-band) ${tone}`}
      />
      <path
        d="M198 197C230 96 278 40 334 32C272 32 219 114 198 197ZM350 33Q418 40 427 105Q410 45 350 33Z"
        fill={light}
        opacity=".48"
        stroke="none"
      />
      <path d="M207 230C230 131 291 25 340 61C292 37 234 158 214 234Z" stroke="none" fill={shade} />
      <path d="M188 214q18 2 30 8l14 3M374 175q24-5 51 6" strokeWidth="2" fill="none" />
      <ellipse cx="398.5" cy="191" rx="25.6" ry="6" transform="rotate(7 398.5 191)" fill={shadow} strokeWidth="3.5" />
    </>
  );
}

function FarCup() {
  return (
    <g transform="translate(36 21) scale(.9 .96)">
      <path
        d="M263 284C198 244 151 265 118 327C77 406 100 469 167 500C226 527 279 500 308 443Z"
        fill={`url(#xm6-shell) ${shade}`}
      />
      <path d="M103 394C103 467 180 531 254 503C173 518 109 453 103 394Z" fill={highlight} opacity=".7" stroke="none" />
      <path d="M170 492l16 7" strokeWidth="6" />
      <path d="M170 491l16 7" strokeWidth="1.5" stroke={shadow} />
      <path
        d="M291 291C228 248 181 263 143 331C101 407 126 463 194 489C255 512 300 478 333 415Z"
        fill={`url(#xm6-earpad) ${shade}`}
        strokeWidth="3.5"
      />
      <path
        d="M249 485C158 481 144 386 196 315Q226 274 273 287C330 307 302 473 249 485Z"
        fill={ink}
        opacity=".26"
        stroke="none"
      />
      <path
        d="M254 460C197 451 174 392 213 335Q235 302 272 316L309 384Z"
        fill={`url(#xm6-well) ${ink}`}
        strokeWidth="3"
      />
      <path d="M205 366Q217 330 242 323Q218 336 205 366Z" fill={shade} stroke="none" />
      <path d="M150 345Q186 263 245 277Q190 273 150 345Z" fill={highlight} opacity=".68" stroke="none" />
      <path d="M141 420Q150 460 203 484Q159 472 141 420Z" fill={shade} stroke="none" />
      <path d="M167 320q7 0 14 8l-14-5ZM161 329l8 4-9-1ZM143 393l16-2-16 5ZM145 402l10-1-9 4Z" stroke="none" opacity=".44" />
    </g>
  );
}

function NearCup() {
  return (
    <g transform="translate(22 0) scale(.9 1)">
      <path
        d="M275 303C321 236 382 224 447 263L337 506C221 492 202 409 275 303Z"
        fill={`url(#xm6-cushion) ${tone}`}
      />
      <path
        d="M287 306C333 242 390 231 453 266C520 303 522 380 463 452C412 515 337 534 275 489C221 449 233 381 287 306Z"
        fill={`url(#xm6-shell) ${shade}`}
      />
      <path
        d="M295 308Q366 210 460 279C392 236 341 262 295 308Z"
        fill={highlight}
        stroke="none"
      />
      <path
        d="M249 419C259 479 332 531 417 488C339 540 253 485 249 419Z"
        fill={highlight}
        opacity=".68"
        stroke="none"
      />
      <g transform="translate(406 411) rotate(40)">
        <ellipse rx="68" ry="83" fill={`url(#xm6-pad) ${tone}`} stroke={ink} strokeOpacity=".36" strokeWidth="1.6" />
        <path d="M-67-14A68 83 0 0 1 52-53C7-111-57-70-67-14Z" fill={highlight} stroke="none" />
      </g>
      <path d="M280 338l13-20M265 439l7 13" fill="none" stroke={highlight} strokeWidth="4.5" />
      <path d="M280 337l13-20M265 438l7 13" fill="none" strokeWidth="4" />
      <path d="M281 335l11-16M266 440l5 9" fill="none" stroke={tone} strokeDasharray=".5 2" strokeWidth="1.6" />
    </g>
  );
}

function FoldingArm() {
  return (
    <g transform="translate(399 191) rotate(7) scale(.93)">
      <path d="M-14 68Q-31 66-32 84L-24 122Q-23 128-15 128Q5 127 10 129L16 118Z" stroke="none" opacity=".22" />
      <path d="M-11 69Q-28 66-26 83L-21 104L-15 117L10 117Z" strokeWidth="3" />
      <path d="M-17 3C-17-3 17-3 17 3V119Q3 116-13 119Q-14 107-19 104Z" fill={`url(#xm6-arm) ${tone}`} strokeWidth="3.5" />
      <path d="M-17 3Q0-4 17 3V10Q1 4-17 10Z" stroke="none" opacity=".35" />
      <path d="M-18 32Q-10 49 17 51V59Q-7 58-18 41Z" fill={`url(#xm6-hinge) ${shadow}`} strokeWidth="2" />
      <path d="M14 14v31l-2-1Z" stroke="none" fill={light} opacity=".7" />
      <path d="M-13 116q15-3 29 0" strokeWidth="1.5" fill="none" />
      <text
        transform="translate(0 76) rotate(90)"
        fontFamily="Georgia, serif"
        fontWeight="bold"
        fontSize="9"
        fill="var(--xm6-lettering)"
        fillOpacity=".82"
        textLength="27"
        lengthAdjust="spacingAndGlyphs"
        stroke="none"
      >
        SONY
      </text>
    </g>
  );
}

export function Headphones() {
  return (
    <g stroke={ink} strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round">
      <Materials />
      <Headband />
      <FarCup />
      <NearCup />
      <FoldingArm />
      <g transform="translate(260 201) rotate(-17) scale(.65)" strokeWidth="3.5">
        {[23, 48, 78, 39, 62, 108, 70, 45, 58, 25].map((height, i) => (
          <g key={i} transform={`translate(${i * 17} 0)`}>
            <g className="art-bar" style={{ "--bar": i } as React.CSSProperties}>
              <rect x="-5.5" y={-height / 2} width="11" height={height} rx="5.5" fill={accent} />
              <path d={`M-2 ${7 - height / 2}q0-3 3-3`} fill="none" stroke={light} strokeWidth="1.8" opacity=".8" />
            </g>
          </g>
        ))}
      </g>
    </g>
  );
}
