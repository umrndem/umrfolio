import { accent, ink, light, paper, steps, tone } from "./inks";

function TrackedHead() {
  return (
    <g className="art-head" stroke={ink} strokeWidth="4" strokeLinejoin="round">
      <path
        d="M185 355 193 286C173 249 145 224 145 168C145 85 201 41 280 43C355 43 404 85 404 151L398 176L427 214L402 223L401 239L391 247L399 254L390 266L388 281Q386 303 370 302L315 297L307 355Z"
        fill={light}
      />
      <path
        fill={tone}
        stroke="none"
        d="M150 166 205 103 254 152 277 216 311 262 352 298 316 295 306 353 187 353 193 284 175 234Z"
      />
      <path fill={ink} d="M309 196 349 172 337 220Z" />
      <path
        fill="none"
        strokeWidth="1.8"
        d="M146 168 205 103 281 43 335 99 399 124 345 155 398 176 349 172 305 158 253 153 205 103 201 64M205 103 262 86 335 99 354 62 345 155 305 158 335 99 253 153 262 86 281 43M150 201 205 103 209 184 253 153 277 216 241 249 209 184 193 286 241 249 315 297 311 262 277 216 305 158 337 220 311 262 391 247 338 221 378 201 349 172 402 223 337 220M193 286 315 297 232 355 241 249 309 196M402 223 391 247 369 259 389 269 350 274 370 302 311 262"
      />
      <path d="M298 152 343 141 378 155 341 153 307 164Z" />
      <path d="M320 171 348 157 374 166 350 178Z" />
      <circle cx="351" cy="167" r="6" fill={paper} strokeWidth="0" />
      <path d="m365 247 34-8-8 8Z" fill={ink} strokeWidth="2" />
      <g strokeWidth="2.8" fill={accent}>
        {[
          [205, 103],
          [335, 99],
          [253, 153],
          [241, 249],
          [311, 262],
          [337, 220],
          [398, 176],
          [402, 223],
          [391, 247],
          [349, 172],
          [370, 302],
          [193, 286],
          [305, 158],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="6" />
        ))}
      </g>
    </g>
  );
}

export function HeadControl() {
  return (
    <>
      <path
        d="M105 108V42h66m195 0h66v66m0 143v66h-66m-195 0h-66v-66"
        stroke={ink}
        strokeWidth="9"
        fill="none"
      />
      <TrackedHead />
      <path
        className="art-direction"
        d="M458 161h80m-40-40 40 40-40 40"
        fill="none"
        stroke={accent}
        strokeWidth="15"
      />
      <g transform="translate(49 231)">
        <path d="M0 7h42v117h231v42H145v48h233v42H103V166H0Z" />
        <path
          d="M0 44h42m-42 40h42M0 124h42v42m59-42v42m44 0v-42m44 0v42m43-42v42m-87 0h-42m42 48h-42m42 42v-42m50 42v-42m50 0v42m50-42v42m50-42v42"
          stroke={paper}
          strokeWidth="3"
          fill="none"
        />
        <g className="art-snake">
          <path d="M329 203h91v63h-91Z" />
          <path d="M381 216h17v16h-17Z" fill={light} />
          <path d="M420 247h19m0 0 10-9m-10 9 10 9" stroke={accent} strokeWidth="6" fill="none" />
        </g>
        <g className="art-fruit">
          <path d="M446 192h50v46h-50Z" fill={accent} />
          <path d="M459 192h13v-17h19" fill="none" stroke={ink} strokeWidth="7" />
        </g>
      </g>
    </>
  );
}

function Taxi() {
  return (
    <g transform="rotate(-32 290 254)" stroke={ink} strokeLinejoin="round">
      <g className="art-car">
        <rect x="155" y="210" width="260" height="130" rx="37" fill={ink} />
        <rect x="160" y="199" width="268" height="126" rx="38" fill={light} strokeWidth="5" />
        <path d="M205 213h150l28 11v76l-28 11H205Z" />
        <path
          d="M257 221h40v-16h-61l-13 9Zm0 82h40v16h-61l-13-9Zm56-82h27l29-15h-56Zm0 82h27l29 15h-56Z"
          fill={ink}
        />
        <path d="M237 222h92l19 38-19 43h-92l-9-42Z" fill={light} strokeWidth="4" />
        <path d="M335 221l25 21 5 27-14 24 7 2q32-35 0-70Z" fill={tone} stroke="none" />
        <path d="M390 208v109m-193-111v110m-18-96v15m0 55v15" strokeWidth="4" />
        <path d="M410 216v24m0 44v24" stroke={accent} strokeWidth="9" />
        {steps(8).map((i) => (
          <path
            key={i}
            d={`M${245 + 10 * i} ${227 + (i % 2) * 10}h10v10h-10Zm0 46h10v10h-10Z`}
            stroke="none"
          />
        ))}
        <rect x="277" y="241" width="19" height="42" strokeWidth="3" fill={accent} />
        <path d="M333 200q14-29 27 0Zm0 126q14 29 27 0Z" strokeWidth="3" />
      </g>
    </g>
  );
}

export function Journey() {
  return (
    <>
      <g transform="rotate(-32 300 270)">
        <path
          d="M-200 18H800M-200 209H800M-200 333H800M-200 481H800M50-120V760M222-120V760M490-120V760M669-120V760"
          stroke={tone}
          strokeWidth="16"
        />
        <path
          d="M-200 90H800M-200 380H800M116-100V750M405-150V750M576-150V750"
          stroke={light}
          strokeWidth="54"
        />
        <path
          d="M-200 90H800M-200 380H800M116-100V750M405-150V750M576-150V750"
          stroke={tone}
          strokeWidth="2.5"
          strokeDasharray="14 13"
        />
        <path d="M-100 270H800" stroke={light} strokeWidth="90" />
        <path d="M-100 270H800" stroke={ink} strokeWidth="3" strokeDasharray="26 18" />
        <path d="M-100 319H800M-100 221H800" stroke={ink} strokeWidth="5" />
      </g>
      <path
        d="M116 457v-70q0-37 30-55L426 163"
        stroke={ink}
        strokeWidth="29"
        strokeLinecap="round"
        fill="none"
      />
      <path
        className="art-route"
        d="M116 457v-70q0-37 30-55L426 163"
        stroke={accent}
        strokeWidth="19"
        strokeLinecap="round"
        fill="none"
        pathLength="100"
        strokeDasharray="100 100"
      />
      <circle cx="116" cy="457" r="39" fill={light} stroke={ink} strokeWidth="6" />
      <circle cx="116" cy="457" r="21" fill={accent} />
      <ellipse cx="468" cy="176" rx="47" ry="15" fill={ink} />
      <g transform="translate(0 21)">
        <g className="art-pin" stroke={ink} strokeWidth="5">
          <path
            d="M468 154C450 131 409 99 409 70a59 59 0 1 1 118 0C527 99 486 131 468 154Z"
            fill={accent}
          />
          <circle cx="468" cy="70" r="23" fill={light} />
        </g>
      </g>
      <Taxi />
    </>
  );
}
