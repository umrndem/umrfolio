import { accent, ink, light, tone } from "./inks";

function Headband() {
  return (
    <>
      <path d="M124 215l38 7-18 95-39-5Z" fill={tone} />
      <path d="M142 228l-9 39-16 8" fill="none" strokeWidth="3" />
      <g transform="translate(139 251) rotate(12)" stroke="none">
        <circle r="10" fill={accent} />
        <path d="M-3 5V-5H0a3 3 0 0 1 0 6h-3m3 0 3 4" stroke={light} strokeWidth="2" fill="none" />
      </g>
      <path
        d="M111 222C152 94 230 26 321 26L373 95C302 76 240 110 203 185L177 233Q175 237 168 236Z"
        fill={tone}
      />
      <path d="M171 231C221 110 297 57 367 92 300 78 240 110 203 185L177 233Z" stroke="none" />
      <path
        d="M111 222C152 94 230 26 321 26 411 26 457 88 446 151l-6 51-62-8C380 139 379 84 335 66 272 41 211 121 168 236Z"
        fill={light}
      />
      <path d="M136 184C172 95 238 42 307 38" stroke={tone} strokeWidth="5" fill="none" />
      <path d="M116 209l57 14M379 178q30-5 63 9" fill="none" strokeWidth="3" />
      <ellipse cx="409" cy="198" rx="31" ry="8" transform="rotate(8 409 198)" fill={tone} />
    </>
  );
}

function FarCup() {
  return (
    <>
      <path
        d="M249 277C189 239 130 260 96 319 53 393 74 452 143 487 207 520 266 481 304 405 332 349 309 309 249 277Z"
        fill={light}
      />
      <path d="M83 373C84 449 150 484 211 489 142 505 66 444 83 373Z" fill={tone} stroke="none" />
      <path d="M134 472l19 9" strokeWidth="7" />
      <path
        d="M260 278C207 251 163 271 126 337 86 407 116 457 187 482 243 502 285 455 313 401 337 356 318 308 260 278Z"
        fill={tone}
      />
      <path
        d="M130 352C166 280 208 258 260 278 187 269 152 372 168 422 157 429 104 410 130 352Z"
        fill={light}
        stroke="none"
      />
      <path d="M246 473C180 462 149 406 186 349 217 299 239 304 280 320L305 397 262 473Z" />
      <path d="M186 364q15-36 42-43" fill="none" stroke={tone} strokeWidth="3" />
    </>
  );
}

function NearCup() {
  const shell = "M298 299C347 235 411 234 471 269 551 315 539 392 472 459 419 513 355 531 287 490 218 449 235 384 298 299Z";

  return (
    <>
      <path
        d="M280 301C323 242 385 226 447 257 523 294 529 362 479 434 431 504 354 536 276 490 202 447 226 375 280 301Z"
        fill={tone}
      />
      <path d={shell} fill={light} stroke="none" />
      <path
        d="M298 299C244 390 281 451 343 463 417 478 483 435 521 383Q510 421 472 459C419 513 355 531 287 490 218 449 235 384 298 299Z"
        fill={tone}
        stroke="none"
      />
      <path d={shell} fill="none" />
      <path d="M292 340l15-21m-44 110 6 14" fill="none" strokeWidth="5" />
      <g transform="translate(408 410) rotate(43)">
        <ellipse rx="68" ry="81" fill={light} strokeWidth="3" />
        <ellipse rx="68" ry="81" fill={tone} fillOpacity=".21" strokeWidth="3.5" />
      </g>
    </>
  );
}

function FoldingArm() {
  return (
    <g transform="translate(450 197) rotate(7)">
      <path d="M-18 75q-17-1-16 10l6 30 11 12 37-1V93Z" />
      <path d="M-20 3Q-20-3 0-3T20 3v116q-18-4-37 0l-4-15Z" fill={light} />
      <path d="M-18 3h8l-1 113-5 1-3-14Z" fill={tone} stroke="none" />
      <path d="M-21 37Q-8 57 20 54v11Q-8 68-21 48Z" fill={tone} strokeWidth="3" />
      <path d="M-10 53l14 5" stroke={light} strokeWidth="4" />
      <text
        transform="translate(-2 72) rotate(90)"
        fontFamily="Georgia, serif"
        fontWeight="bold"
        fontSize="14"
        textLength="40"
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
    <g
      transform="translate(-19 0)"
      stroke={ink}
      strokeWidth="5"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <g transform="translate(41 0)">
        <Headband />
        <FarCup />
      </g>
      <NearCup />
      <FoldingArm />
      <g transform="translate(264 202) rotate(-14) scale(.85)" strokeWidth="3.5">
        {[23, 48, 78, 39, 62, 108, 70, 45, 58, 25].map((height, i) => (
          <g key={i} transform={`translate(${i * 17} 0)`}>
            <g className="art-bar" style={{ "--bar": i } as React.CSSProperties}>
              <rect x="-5.5" y={-height / 2} width="11" height={height} rx="5.5" fill={accent} />
            </g>
          </g>
        ))}
      </g>
    </g>
  );
}
