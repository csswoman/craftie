type PetBedIllustrationProps = {
  cushionColor: string;
  bedColor: string;
  inkColor: string;
};

export function PetBedIllustration({ cushionColor, bedColor, inkColor }: PetBedIllustrationProps) {
  return (
    <svg viewBox="0 0 120 80" aria-hidden="true" className="h-16 w-auto" fill="none">
      <path d="M20 47c0-13 17-23 40-23s40 10 40 23v10c0 9-18 15-40 15S20 66 20 57V47Z" fill={bedColor} stroke={inkColor} strokeWidth="2.8" />
      <ellipse cx="60" cy="47" rx="40" ry="23" fill={bedColor} stroke={inkColor} strokeWidth="2.8" />
      <ellipse cx="60" cy="48" rx="29" ry="14" fill={cushionColor} stroke={inkColor} strokeWidth="2.4" />
      <path d="M49 48c0-3 3-5 6-3 2 1 3 1 5 0 3-2 6 0 6 3 0 3-3 5-8 5s-9-2-9-5Z" fill={bedColor} />
      <circle cx="49" cy="42" r="2.2" fill={bedColor} />
      <circle cx="56" cy="39" r="2.2" fill={bedColor} />
      <circle cx="63" cy="39" r="2.2" fill={bedColor} />
      <circle cx="70" cy="42" r="2.2" fill={bedColor} />
      <path d="M29 62c8 4 19 6 31 6s23-2 31-6" stroke={inkColor} strokeWidth="2" strokeLinecap="round" opacity=".35" />
    </svg>
  );
}

type TreatsIllustrationProps = {
  cookieColor: string;
  accentCookieColor: string;
  inkColor: string;
};

export function TreatsIllustration({ cookieColor, accentCookieColor, inkColor }: TreatsIllustrationProps) {
  return (
    <svg viewBox="0 0 120 80" aria-hidden="true" className="h-16 w-auto" fill="none">
      {/* A treat pouch and a biscuit suggest baked snacks instead of loose bones. */}
      <path d="M36 17h39l-2 9 5 35c.3 3-2 5-5 5H38c-3 0-5-2-5-5l5-35-2-9Z" fill={accentCookieColor} stroke={inkColor} strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M37 23h37M43 18v-4h25v4" stroke={inkColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="55.5" cy="45" r="13" fill={cookieColor} stroke={inkColor} strokeWidth="2.2" />
      <path d="M55.5 43c-3-4-7 0-5 3 1 2 3 2 5 4 2-2 4-2 5-4 2-3-2-7-5-3Z" fill={inkColor} />
      <path d="M76 56c-1-3 2-5 4-3l2 2 8-3 1-3c1-3 5-2 5 1 3 1 3 5 0 6l-3 1-7 3-1 3c-1 3-5 2-5-1-3 0-4-4-1-6Z" fill={cookieColor} stroke={inkColor} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M31 68h67" stroke={inkColor} strokeWidth="2" strokeLinecap="round" opacity=".25" />
    </svg>
  );
}
