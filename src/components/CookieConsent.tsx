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
      <div className="zb-cookie-in mx-auto max-h-[calc(100dvh-24px)] max-w-[980px] overflow-y-auto rounded-[22px] border border-white/[0.12] bg-[#0b0b0f]/95 p-4 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.95)] backdrop-blur-xl sm:rounded-[24px] sm:p-5" data-lenis-prevent>
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-4">
          <div className="flex items-start gap-3">
            <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#FACC15]/30 bg-[#FACC15]/[0.08] text-[#FACC15] sm:flex">
              <Cookie className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="flex items-center gap-2 text-sm font-semibold text-white">
                <Cookie className="h-4 w-4 shrink-0 text-[#FACC15] sm:hidden" />
                Cookies, but only the useful kind.
              </p>
              <p className="mt-1 text-[12.5px] leading-relaxed text-[#A1A1AA] sm:text-[13px]">
                <span className="sm:hidden">
                  Essential cookies remember your sign-in, stack and choice.
                  With your permission we load Google Analytics. No ads, no
                  selling data.
                </span>
                <span className="hidden sm:inline">
                  We use an essential sign-in cookie and remember your stack,
                  requests and cookie choice on this device. With your
                  permission we also load Google Analytics to see which pages
                  and free resources help students. No ads, no data selling.
                </span>
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2">
            <div className="grid grid-cols-2 gap-2 sm:contents">
              <button
                type="button"
                onClick={() => choose("essential")}
                className="h-11 rounded-full border border-white/[0.12] px-3 text-xs font-medium text-white transition-colors hover:border-white/30 hover:bg-white/[0.04] sm:h-10 sm:px-4"
              >
                Essential only
              </button>
              <button
                type="button"
                onClick={() => choose("all")}
                className="h-11 rounded-full bg-[#FACC15] px-3 text-xs font-bold text-[#08080a] transition-colors hover:bg-white sm:h-10 sm:px-5"
              >
                Accept all
              </button>
            </div>
            <button
              type="button"
              onClick={() => setDetails((v) => !v)}
              aria-expanded={details}
              className="h-8 self-center rounded-full px-3 text-[11px] font-medium text-[#A1A1AA] underline decoration-dotted underline-offset-4 transition-colors hover:text-white sm:h-10 sm:border sm:border-white/[0.12] sm:px-4 sm:text-xs sm:no-underline sm:hover:border-white/25"
            >
              {details ? "Hide details" : "What we store"}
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
