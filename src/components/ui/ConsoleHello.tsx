"use client";

import { useEffect } from "react";
import { site } from "@/content/site";

declare global {
  interface Window {
    __okHello?: boolean;
  }
}

/**
 * A note for developers who open DevTools. Printed once per page load: the window flag stops a
 * second print from React's double effect run in development and from client-side navigation.
 */
export function ConsoleHello() {
  useEffect(() => {
    if (window.__okHello) return;
    window.__okHello = true;
    const title = "font: 700 20px system-ui, sans-serif; color: #e2231a;";
    const body = "font: 14px/1.6 system-ui, sans-serif; color: inherit;";
    console.log("%cHi, fellow developer 👋", title);
    console.log(
      `%cLooking for a Full-Stack or Frontend engineer? Let's talk: ${site.email}\n` +
        `This site is open source: ${site.repo}\n` +
        "Tip: press ⌘K (Ctrl K) or / to search the site.",
      body,
    );
  }, []);
  return null;
}
