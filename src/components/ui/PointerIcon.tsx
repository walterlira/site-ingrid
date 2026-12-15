interface PointerIconProps {
  className?: string;
}

/**
 * Ícone editorial minimalista de mão apontando, fiel ao slide de inspiração.
 */
export function PointerIcon({ className = 'h-4 w-4' }: PointerIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M10.5 11V4.5a1.5 1.5 0 0 1 3 0v5" />
      <path d="M13.5 9.5a1.5 1.5 0 0 1 3 0v1.2" />
      <path d="M16.5 10.5a1.5 1.5 0 0 1 3 0v3.3a6.5 6.5 0 0 1-6.5 6.5h-1.2a5.8 5.8 0 0 1-4.8-2.6L4.7 14a1.5 1.5 0 0 1 2.3-1.9l1.8 1.5" />
    </svg>
  );
}
