import Image from "next/image";
import { MockMemoryIcon } from "../adapter-icons";

interface AdapterMarkProps {
  id: "mock" | "postgres" | "mongo";
  size?: "sm" | "md";
}

/**
 * Brand marks for the implemented adapters, matching the homepage
 * adapter cards. Decorative; the adapter name is always shown nearby.
 */
export function AdapterMark({ id, size = "md" }: AdapterMarkProps) {
  if (id === "mock") {
    return <MockMemoryIcon className={size === "sm" ? "h-4 w-4 shrink-0" : "h-7 w-7 shrink-0"} />;
  }

  if (id === "postgres") {
    return (
      <Image
        src="/assets/comm/PostgreSQL_logo.3colors.svg"
        alt=""
        width={28}
        height={29}
        className={`${size === "sm" ? "h-4 w-4" : "h-7 w-7"} shrink-0 object-contain`}
        unoptimized
      />
    );
  }

  return (
    <Image
      src="/assets/comm/SpringGreen%20-%20Logomark.svg"
      alt=""
      width={16}
      height={28}
      className={`${size === "sm" ? "h-4" : "h-7"} w-auto shrink-0 object-contain`}
      unoptimized
    />
  );
}
