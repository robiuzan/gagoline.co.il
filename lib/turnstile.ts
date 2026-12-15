/**
 * Cloudflare Turnstile (the bot check in front of the WebSquad lead-app post), loaded on demand.
 * The script is added once per page, in explicit-render mode, and only when a visitor first touches
 * the lead form — never on page load. Mirrors the fleet US kit's turnstile.ts.
 */

/** The slice of the Turnstile API the lead form uses. */
export interface TurnstileApi {
  render: (el: HTMLElement, options: Record<string, unknown>) => string;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const TURNSTILE_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js";

/** Add the Turnstile script once and call `onReady` when `window.turnstile` exists. */
export function whenTurnstileReady(onReady: () => void): void {
  if (typeof document === "undefined") return;
  if (window.turnstile) {
    onReady();
    return;
  }
  let script = document.querySelector<HTMLScriptElement>(
    `script[src^="${TURNSTILE_SRC}"]`,
  );
  if (!script) {
    script = document.createElement("script");
    script.src = `${TURNSTILE_SRC}?render=explicit`;
    script.async = true;
    document.head.appendChild(script);
  }
  script.addEventListener("load", onReady, { once: true });
}
