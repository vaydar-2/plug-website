import React from "react";

interface AdapterIconProps {
  className?: string;
}

/**
 * In-memory reference engine icon for the bundled Mock adapter.
 */
export function MockMemoryIcon({ className = "w-7 h-7" }: AdapterIconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="8"
        y="8"
        width="16"
        height="16"
        rx="3"
        className="stroke-[#4D7C0F] dark:stroke-[#A3E635]"
        strokeWidth="1.8"
      />
      <rect
        x="12"
        y="12"
        width="8"
        height="8"
        rx="1.5"
        className="fill-[#A3E635]/30 stroke-[#4D7C0F] dark:stroke-[#A3E635]"
        strokeWidth="1.4"
      />
      <path
        d="M12 4.5V8M20 4.5V8M12 24V27.5M20 24V27.5M4.5 12H8M4.5 20H8M24 12H27.5M24 20H27.5"
        className="stroke-[#525252] dark:stroke-neutral-400"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * PlugDB icon mark (Next in Line native engine).
 */
export function PlugDbIcon({ className = "w-7 h-7" }: AdapterIconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="6"
        y="6"
        width="20"
        height="20"
        rx="5"
        className="stroke-[#525252] dark:stroke-neutral-400"
        strokeWidth="1.8"
      />
      <path
        d="M13 10.5V14.5M19 10.5V14.5M10.5 15.5H21.5V17.5C21.5 20 19.2 21.8 16 21.8C12.8 21.8 10.5 20 10.5 17.5V15.5Z"
        className="stroke-[#525252] dark:stroke-neutral-400"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Neutral roadmap icon for planned adapters.
 */
export function RoadmapDbIcon({ className = "w-7 h-7" }: AdapterIconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <ellipse
        cx="16"
        cy="9.5"
        rx="8.5"
        ry="3.2"
        className="stroke-neutral-500 dark:stroke-neutral-400"
        strokeWidth="1.7"
      />
      <path
        d="M7.5 9.5V22.5C7.5 24.3 11.3 25.7 16 25.7C20.7 25.7 24.5 24.3 24.5 22.5V9.5"
        className="stroke-neutral-500 dark:stroke-neutral-400"
        strokeWidth="1.7"
      />
      <path
        d="M7.5 16C7.5 17.8 11.3 19.2 16 19.2C20.7 19.2 24.5 17.8 24.5 16"
        className="stroke-neutral-500 dark:stroke-neutral-400"
        strokeWidth="1.7"
      />
    </svg>
  );
}
