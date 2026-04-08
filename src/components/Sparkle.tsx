export function Sparkle({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      className={`sparkle ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M12 0L14.59 8.41L23 11L14.59 13.59L12 22L9.41 13.59L1 11L9.41 8.41L12 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function SparkleSlow({ size = 12, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      className={`sparkle-slow ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M12 0L14.59 8.41L23 11L14.59 13.59L12 22L9.41 13.59L1 11L9.41 8.41L12 0Z"
        fill="currentColor"
      />
    </svg>
  );
}
