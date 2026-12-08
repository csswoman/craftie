type HarnessIllustrationProps = {
  strapColor: string;
  trimColor: string;
  inkColor: string;
};

export function HarnessIllustration({
  strapColor,
  trimColor,
  inkColor,
}: HarnessIllustrationProps) {
  return (
    <svg
      viewBox="0 0 96 68"
      aria-hidden="true"
      className="h-14 w-auto"
      fill="none"
    >
      {/* Back girth strap */}
      <path
        d="M28 42C28 54 68 54 68 42"
        stroke={inkColor}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M28 42C28 54 68 54 68 42"
        stroke={strapColor}
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Neck collar loop */}
      <ellipse
        cx="48"
        cy="22"
        rx="20"
        ry="10"
        stroke={inkColor}
        strokeWidth="7"
      />
      <ellipse
        cx="48"
        cy="22"
        rx="20"
        ry="10"
        stroke={trimColor}
        strokeWidth="4"
      />
      {/* Center chest pad */}
      <rect
        x="40"
        y="24"
        width="16"
        height="25"
        rx="7"
        fill={strapColor}
        stroke={inkColor}
        strokeWidth="2.2"
      />
      {/* Side harness connectors */}
      <path
        d="M31 28L34 45M65 28L62 45"
        stroke={inkColor}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {/* Top D-ring hardware */}
      <circle
        cx="48"
        cy="12"
        r="4.5"
        fill={trimColor}
        stroke={inkColor}
        strokeWidth="2.2"
      />
      {/* Buckle clasp */}
      <rect
        x="43"
        y="33"
        width="10"
        height="6"
        rx="2"
        fill={trimColor}
        stroke={inkColor}
        strokeWidth="1.8"
      />
    </svg>
  );
}

type TreatsIllustrationProps = {
  cookieColor: string;
  accentCookieColor: string;
  inkColor: string;
};

function BoneCookie({
  x,
  y,
  rotate,
  fill,
  stroke,
}: {
  x: number;
  y: number;
  rotate: number;
  fill: string;
  stroke: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <path
        d="M-16 -4C-19 -7 -23 -6 -24 -2C-25 1 -22 3 -20 4C-22 6 -23 9 -20 11C-17 13 -14 11 -13 8H13C14 11 17 13 20 11C23 9 22 6 20 4C22 3 25 1 24 -2C23 -6 19 -7 16 -4C15 -1 14 0 13 0H-13C-14 0 -15 -1 -16 -4Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="-6" cy="4" r="1.2" fill={stroke} opacity="0.55" />
      <circle cx="4" cy="3.5" r="1.2" fill={stroke} opacity="0.55" />
      <circle cx="0" cy="5.5" r="1" fill={stroke} opacity="0.45" />
    </g>
  );
}

export function TreatsIllustration({
  cookieColor,
  accentCookieColor,
  inkColor,
}: TreatsIllustrationProps) {
  return (
    <svg
      viewBox="0 0 96 68"
      aria-hidden="true"
      className="h-14 w-auto"
      fill="none"
    >
      <BoneCookie x={58} y={24} rotate={18} fill={accentCookieColor} stroke={inkColor} />
      <BoneCookie x={37} y={32} rotate={-14} fill={cookieColor} stroke={inkColor} />
      <BoneCookie x={54} y={46} rotate={6} fill={cookieColor} stroke={inkColor} />
    </svg>
  );
}
