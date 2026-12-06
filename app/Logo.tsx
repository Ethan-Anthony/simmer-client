// Simmer logo: a pot over a flame with bubbles. Drawn like a react-icons outline icon
export default function Logo({ size = 28 }: { size?: number }) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="10" cy="5.25" r="1" />
        <circle cx="14" cy="3" r="1.75" />
        <path d="M3 9h18" />
        <path d="M5 9v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9" />
        <path d="M5 11.5H3.5M19 11.5h1.5" />
        <path d="M8.5 22.5a1.4 1.4 0 0 1-1.4-1.4c0-1 .8-1.5 1.1-2.6.6.8 1.7 1.5 1.7 2.6a1.4 1.4 0 0 1-1.4 1.4z" />
        <path d="M12 22.5a1.5 1.5 0 0 1-1.5-1.5c0-1.3.9-2 1.2-3.4.7 1 1.8 2 1.8 3.4a1.5 1.5 0 0 1-1.5 1.5z" />
        <path d="M15.5 22.5a1.4 1.4 0 0 1-1.4-1.4c0-1 .8-1.5 1.1-2.6.6.8 1.7 1.5 1.7 2.6a1.4 1.4 0 0 1-1.4 1.4z" />
      </svg>
    );
  }
  