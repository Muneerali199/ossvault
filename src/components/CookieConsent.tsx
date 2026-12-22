"use client";

import { useEffect, useState } from "react";
import { Cookie } from "lucide-react";
import { getConsent, setConsent, type ConsentChoice } from "@/lib/consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [details, setDetails] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!getConsent()) setVisible(true);
    }, 900);

    const onOpenSettings = () => {
      setDetails(false);
      setVisible(true);
    };
    window.addEventListener("zb:open-cookie-settings", onOpenSettings);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("zb:open-cookie-settings", onOpenSettings);
    };
  }, []);

  const choose = (choice: ConsentChoice) => {
    setConsent(choice);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-[70] px-3 pb-3 sm:px-6 sm:pb-5"
    >
      <div className="zb-cookie-in mx-auto max-w-[980px] rounded-[24px] border border-white/[0.12] bg-[#0b0b0f]/95 p-4 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.95)] backdrop-blur-xl sm:p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#FACC15]/30 bg-[#FACC15]/[0.08] text-[#FACC15]">
              <Cookie className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">
                Cookies, but only the useful kind.
              </p>
              <p className="mt-1 text-[13px] leading-relaxed text-[#A1A1AA]">
                We use an essential sign-in cookie and remember your stack,
                requests and cookie choice on this device. With your permission
                we also load Google Analytics to see which pages and free
                resources help students. No ads, no data selling.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setDetails((v) => !v)}
              aria-expanded={details}
              className="h-10 rounded-full border border-white/[0.12] px-4 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-white"
            >
              {details ? "Hide details" : "What we store"}
            </button>
            <button
              type="button"
              onClick={() => choose("essential")}
              className="h-10 rounded-full border border-white/[0.12] px-4 text-xs font-medium text-white transition-colors hover:border-white/30 hover:bg-white/[0.04]"
            >
              Essential only
            </button>
            <button
              type="button"
              onClick={() => choose("all")}
              className="h-10 rounded-full bg-[#FACC15] px-5 text-xs font-bold text-[#08080a] transition-colors hover:bg-white"
            >
              Accept all
            </button>
          </div>
        </div>

        {details && (
          <ul className="mt-4 grid gap-3 border-t border-white/[0.08] pt-4 text-[12px] leading-relaxed text-[#A1A1AA] sm:grid-cols-3">
            <li>
              <span className="font-mono text-[10px] tracking-[0.14em] text-[#FACC15] uppercase">
                Essential
              </span>
              <br />
              Sign-in cookie and your cookie choice. Always on.
            </li>
            <li>
              <span className="font-mono text-[10px] tracking-[0.14em] text-[#FACC15] uppercase">
                Analytics
              </span>
              <br />
              Google Analytics 4 page views and anonymous click events. Only
              loads after you click Accept all.
            </li>
            <li>
              <span className="font-mono text-[10px] tracking-[0.14em] text-[#FACC15] uppercase">
                Never
              </span>
              <br />
              No ads, no cross-site ad tracking, no selling your data.
            </li>
          </ul>
        )}
      </div>
    </div>
  );
}
