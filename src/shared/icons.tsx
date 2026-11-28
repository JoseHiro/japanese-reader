// Small inline stroke icons (inherit color + size from the parent via
// currentColor and a CSS-set width/height). Shared across the app.
import type { SVGProps } from "react";

const base: SVGProps<SVGSVGElement> = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export function IconArticle() {
  return (
    <svg {...base}>
      <path d="M6 3h8l5 5v13H6z" />
      <path d="M14 3v5h5" />
      <path d="M9 12h6M9 16h6" />
    </svg>
  );
}

export function IconWordList() {
  return (
    <svg {...base}>
      <path d="M9 6h11M9 12h11M9 18h11" />
      <circle cx="4" cy="6" r="1.4" />
      <circle cx="4" cy="12" r="1.4" />
      <circle cx="4" cy="18" r="1.4" />
    </svg>
  );
}

export function IconVocabQuiz() {
  return (
    <svg {...base}>
      <path d="M12 20h8" />
      <path d="M16 4.5a2.12 2.12 0 0 1 3 3L8 18.5l-4 1 1-4z" />
    </svg>
  );
}

export function IconReadingQuiz() {
  return (
    <svg {...base}>
      <path d="M21 15a2 2 0 0 1-2 2H8l-4 4V5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2z" />
      <path d="M9.6 8.8a2.4 2.4 0 0 1 4.2 1.5c0 1.6-2.4 2-2.4 3.2" />
      <path d="M11.4 16.2h.01" />
    </svg>
  );
}

export function IconSun() {
  return (
    <svg {...base}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

export function IconMoon() {
  return (
    <svg {...base}>
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  );
}

export function IconUser() {
  return (
    <svg {...base}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" />
    </svg>
  );
}

export function IconLogout() {
  return (
    <svg {...base}>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path d="M16 17l5-5-5-5" />
      <path d="M21 12H9" />
    </svg>
  );
}

export function IconChevronLeft() {
  return (
    <svg {...base}>
      <path d="M15 6l-6 6 6 6" />
    </svg>
  );
}

export function IconChevronRight() {
  return (
    <svg {...base}>
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}

export function IconHelp() {
  return (
    <svg {...base}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 1.5-2.5 2-2.5 3.5" />
      <circle cx="12" cy="16.5" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconTranslate() {
  return (
    <svg {...base}>
      <path d="M3 5h9M7 3v2c0 5-2 8-5 9M5 9c0 3 3 5 7 6" />
      <path d="M14 20l4-9 4 9M15 17h6" />
    </svg>
  );
}

// Two rows of chunks with arrows suggesting rearrangement — used for the
// sentence-rearrangement grammar quiz tab.
export function IconGrammarQuiz() {
  return (
    <svg {...base}>
      <rect x="3" y="5" width="6" height="4" rx="1" />
      <rect x="11" y="5" width="4" height="4" rx="1" />
      <rect x="17" y="5" width="4" height="4" rx="1" />
      <rect x="3" y="15" width="4" height="4" rx="1" />
      <rect x="9" y="15" width="6" height="4" rx="1" />
      <rect x="17" y="15" width="4" height="4" rx="1" />
      <path d="M8 11l2 3M18 11l-2 3" />
    </svg>
  );
}

// Stack of index cards — used for the vocabulary flashcard tab.
export function IconFlashcards() {
  return (
    <svg {...base}>
      <rect x="6" y="4" width="14" height="10" rx="2" />
      <rect x="4" y="8" width="14" height="10" rx="2" />
      <path d="M8 13h6" />
    </svg>
  );
}

// Book with a bookmark ribbon — used for the grammar reference tab.
export function IconGrammarBook() {
  return (
    <svg {...base}>
      <path d="M4 4h11a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z" />
      <path d="M4 17a3 3 0 0 1 3-3h11" />
      <path d="M14 4v6l2-1.5L18 10V4" />
    </svg>
  );
}

export function IconGrammarChoice() {
  return (
    <svg {...base}>
      <rect x="3" y="4" width="18" height="4" rx="1" />
      <circle cx="6" cy="14" r="1.6" />
      <path d="M10 14h10" />
      <circle cx="6" cy="19.5" r="1.6" />
      <path d="M10 19.5h10" />
    </svg>
  );
}

export function IconParticle() {
  return (
    <svg {...base}>
      <path d="M3 12h4M17 12h4" />
      <rect x="9" y="8" width="6" height="8" rx="1.5" strokeDasharray="2 2" />
    </svg>
  );
}

export function IconBookOpen() {
  return (
    <svg {...base}>
      <path d="M3 5.5C5 4.5 8 4.5 12 6.5c4-2 7-2 9-1V19c-2-1-5-1-9 1-4-2-7-2-9-1z" />
      <path d="M12 6.5V20" />
    </svg>
  );
}

export function IconCopy() {
  return (
    <svg {...base}>
      <rect x="8" y="8" width="12" height="12" rx="2" />
      <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
    </svg>
  );
}

export function IconCheck() {
  return (
    <svg {...base}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export function IconCheckCircle() {
  return (
    <svg {...base}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12.5l2.7 2.7L16 9.8" />
    </svg>
  );
}

export function IconRetry() {
  return (
    <svg {...base}>
      <path d="M4 12a8 8 0 1 0 2.3-5.6" />
      <path d="M4 4v4.5h4.5" />
    </svg>
  );
}

export function IconList() {
  return (
    <svg {...base}>
      <path d="M9 6h11M9 12h11M9 18h11" />
      <circle cx="4.5" cy="6" r="1" />
      <circle cx="4.5" cy="12" r="1" />
      <circle cx="4.5" cy="18" r="1" />
    </svg>
  );
}

export function IconSearch() {
  return (
    <svg {...base}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M20 20l-4.2-4.2" />
    </svg>
  );
}

export function IconX() {
  return (
    <svg {...base}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function IconSparkle() {
  return (
    <svg {...base}>
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
      <path d="M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z" />
    </svg>
  );
}
