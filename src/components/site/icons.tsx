type IconProps = { d: string; size?: number; strokeWidth?: number };

/** Stroke icon on a square grid that takes the current text colour. */
export function Icon({ d, size = 24, strokeWidth = 2.2 }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

export const CheckIcon = () => <Icon size={22} d="M4 11.5l4.500 4.500L18 6" />;
export const SparkIcon = () => <Icon size={22} strokeWidth={2} d="M11 3v4M11 15v4M3 11h4M15 11h4M11 8.500l2.500 2.500-2.500 2.500L8.500 11z" />;
export const ArrowIcon = ({ size = 26 }: { size?: 20 | 26 }) => (
  <Icon size={size} strokeWidth={2.4} d={size === 20 ? 'M3 10h13M11 5l5 5-5 5' : 'M5 13h16M14 6l7 7-7 7'} />
);
