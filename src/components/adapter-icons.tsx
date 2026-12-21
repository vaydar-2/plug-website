import React from "react";

interface AdapterIconProps {
  className?: string;
}

/**
 * Recognizable PostgreSQL elephant mark in official Postgres blue.
 */
export function PostgresIcon({ className = "w-7 h-7" }: AdapterIconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M22.6 7.4C20.9 5.8 18.4 5.2 16 5.6C13.6 5.2 11.1 5.8 9.4 7.4C7.2 9.4 6.5 12.7 7.3 15.8C8 18.4 9.7 20.5 11.4 21.8C11.7 23.6 12.5 25.4 13.8 26.2C14.7 26.7 15.6 26.4 15.9 25.6C16.1 25 16 24.1 15.8 23.4C15.5 22.4 15.2 21.2 15.4 20.1C15.6 20.1 15.8 20.1 16 20.1C17.1 20.1 18.2 19.8 19.2 19.3C19.5 21.3 19.2 23.5 18.3 25.1C17.9 25.8 18.4 26.6 19.2 26.5C20.8 26.3 22.1 24.8 22.8 22.8C23.5 20.7 23.6 18.4 24.5 16.5C25.6 14.1 25.4 10 22.6 7.4Z"
        fill="#336791"
      />
      <path
        d="M11.6 11.8C11.6 11.1 12.1 10.6 12.8 10.6C13.5 10.6 14 11.1 14 11.8C14 12.5 13.5 13 12.8 13C12.1 13 11.6 12.5 11.6 11.8Z"
        fill="#FFFFFF"
      />
      <path
        d="M18 11.8C18 11.1 18.5 10.6 19.2 10.6C19.9 10.6 20.4 11.1 20.4 11.8C20.4 12.5 19.9 13 19.2 13C18.5 13 18 12.5 18 11.8Z"
        fill="#FFFFFF"
      />
      <path
        d="M15.8 16.2C14.7 16.2 13.8 17.1 13.8 18.3V21.5C13.8 22.8 14.2 24.4 14.9 25.2"
        stroke="#FFFFFF"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Recognizable MongoDB leaf mark in MongoDB green.
 */
export function MongoIcon({ className = "w-7 h-7" }: AdapterIconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 4C16 4 9.5 10.6 9.5 17.4C9.5 21.8 12.3 25.2 15.3 26.6V28.5H16.7V26.6C19.7 25.2 22.5 21.8 22.5 17.4C22.5 10.6 16 4 16 4Z"
        fill="#10AA50"
      />
      <path
        d="M16 4V26.6C19.3 25.2 22.5 21.8 22.5 17.4C22.5 10.6 16 4 16 4Z"
        fill="#0E8A41"
      />
      <path
        d="M16 11V28.5"
        stroke="#D1FAE5"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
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
