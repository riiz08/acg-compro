"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { sendGAEvent } from "@next/third-parties/google";

export function ContactTracker() {
  const pathname = usePathname();

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href") || "";
      let eventName: "whatsapp_click" | "phone_click" | "email_click" | null = null;

      if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href)) {
        eventName = "whatsapp_click";
      } else if (/^tel:/i.test(href)) {
        eventName = "phone_click";
      } else if (/^mailto:/i.test(href)) {
        eventName = "email_click";
      }

      if (!eventName) return;

      const rawText = (anchor.textContent || anchor.getAttribute("aria-label") || "")
        .replace(/\s+/g, " ")
        .trim();
      const buttonText = rawText.slice(0, 60);

      sendGAEvent("event", eventName, {
        source_page: pathname || window.location.pathname,
        button_text: buttonText,
      });
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [pathname]);

  return null;
}
