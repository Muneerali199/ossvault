"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { GA_ID, isAnalyticsAllowed, trackEvent, trackPageView } from "@/lib/analytics";
import { getConsent, type ConsentChoice } from "@/lib/consent";

declare global {
  interface Window {
    __zbGaReady?: boolean;
  }
}

export function Analytics() {
  const pathname = usePathname();
  const [enabled, setEnabled] = useState(false);
  const pathRef = useRef(pathname);
  pathRef.current = pathname;

  useEffect(() => {
    if (!GA_ID) return;

    const sync = (choice?: ConsentChoice | null) => {
      const c = choice ?? getConsent();
      const allowed = c === "all";
      window[`ga-disable-${GA_ID}`] = !allowed;
      setEnabled(allowed);
    };

    sync();
    const onConsent = (e: Event) =>
      sync((e as CustomEvent<ConsentChoice>).detail);
    const onStorage = () => sync();

    window.addEventListener("zb:consent-change", onConsent);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener("zb:consent-change", onConsent);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  useEffect(() => {
    if (!enabled || !GA_ID) return;
    let cancelled = false;

    const send = () => {
      if (cancelled) return;
      trackPageView(pathRef.current);
    };

    if (window.__zbGaReady) {
      send();
    } else {
      window.addEventListener("zb:ga-ready", send, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("zb:ga-ready", send);
    };
  }, [enabled, pathname]);

  // Catch outbound link clicks (course, GitHub, free API and GPU links).
  useEffect(() => {
    if (!enabled || !GA_ID) return;

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      let url: URL;
      try {
        url = new URL(anchor.href, window.location.origin);
      } catch {
        return;
      }
      if (url.protocol !== "http:" && url.protocol !== "https:") return;
      if (url.hostname === window.location.hostname) return;
      if (!isAnalyticsAllowed()) return;
      trackEvent("outbound_click", {
        link_url: url.toString(),
        link_domain: url.hostname,
        link_text: (anchor.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 80),
        page_path: pathRef.current,
      });
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [enabled]);

  if (!GA_ID || !enabled) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
        onLoad={() => {
          window.__zbGaReady = true;
          window.dispatchEvent(new Event("zb:ga-ready"));
        }}
      />
      <Script id="zb-ga-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${GA_ID}', { send_page_view: false });`}
      </Script>
    </>
  );
}
