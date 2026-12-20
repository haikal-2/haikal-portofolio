interface BrandMarkProps {
  size?: number;
  className?: string;
  title?: string;
}

export function BrandMark({ size = 32, className = '', title }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={`shrink-0 select-none ${className}`}
    >
      <path
        d="M18 10 H22 C31.8 10 37.8 18.8 37.8 29.8 V52 C28 56 21.7 63.8 18 72 Z"
        fill="currentColor"
      />
      <path
        d="M18 110 H22.5 C32 109.6 37.8 100.8 37.8 89.2 C37.8 74.1 42.6 68.4 60 68.4 C88.8 68.4 102.8 53.4 102 21.4 V10 H97.5 C88 10.4 82.2 19.2 82.2 30.8 C82.2 45.9 77.4 51.6 60 51.6 C31.2 51.6 17.2 66.6 18 98.6 Z"
        fill="currentColor"
      />
      <path
        d="M102 110 H98 C88.2 110 82.2 101.2 82.2 90.2 V68 C92 64 98.3 56.2 102 48 Z"
        fill="currentColor"
      />
    </svg>
  );
}
