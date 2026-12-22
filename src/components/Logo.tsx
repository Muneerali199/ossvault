"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  const gradientId = `ov-mark-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <div
      className={cn("inline-flex items-center gap-2.5", className)}
      aria-label="OssVault"
    >
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={gradientId}
            x1="5"
            y1="2"
            x2="27"
            y2="30"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#FDE047" />
            <stop offset="0.55" stopColor="#FACC15" />
            <stop offset="1" stopColor="#EAB308" />
          </linearGradient>
        </defs>
        <rect
          x="2"
          y="2"
          width="28"
          height="28"
          rx="9"
          fill={`url(#${gradientId})`}
        />
        <rect
          x="2.6"
          y="2.6"
          width="26.8"
          height="26.8"
          rx="8.4"
          stroke="#FFFFFF"
          strokeOpacity="0.3"
          strokeWidth="1"
        />
        <circle cx="16" cy="16" r="7.3" stroke="#08080a" strokeWidth="2.4" />
        <path
          d="M16 4.5v2.3M16 25.2v2.3M4.5 16h2.3M25.2 16h2.3"
          stroke="#08080a"
          strokeWidth="2.3"
        />
        <circle cx="16" cy="14.4" r="2.25" fill="#08080a" />
        <path
          d="M14.85 16.05h2.3l.95 4.55h-4.2l.95-4.55Z"
          fill="#08080a"
        />
      </svg>
      <span className="text-[15px] font-semibold tracking-tight text-white">
        Oss<span className="text-[#FACC15]">Vault</span>
      </span>
    </div>
  );
}
