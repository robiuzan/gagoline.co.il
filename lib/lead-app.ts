/**
 * The WebSquad lead app — where the lead form's second copy of every lead goes.
 *
 * Both values below are PUBLIC (an API base URL and a Cloudflare Turnstile site key, which ships
 * in every page that renders the widget), so they live here as typed constants rather than in
 * `site.config.json` (synced from the roster, never edited here) or a secret. The lead app finds
 * the site from the browser's `Origin` header, never from the body.
 *
 * Contract: POST `${LEAD_APP_API_BASE}/api/v1/public/lead`, JSON body, header `X-Idempotency-Key`
 * (16-64 characters, kept across retries of one submission), any 2xx = saved (201 new, 200 the
 * same key again). Turnstile widget: "Lead forms 2 - IL".
 */

export const LEAD_APP_API_BASE = "https://service.websquadinc.com";
export const LEAD_APP_ENDPOINT = `${LEAD_APP_API_BASE}/api/v1/public/lead`;
export const TURNSTILE_SITE_KEY = "0x4AAAAAAGvjsSNpTPjmuC7c";

/**
 * Longest wait for a Turnstile token, counted from the moment of submit; past it the lead-app
 * post is skipped. It is also the longest the visitor waits, after the e-mail path confirms, for
 * that post to start.
 */
export const TOKEN_WAIT_MS = 8_000;
/** Timeout of the lead-app request itself. */
export const REQUEST_TIMEOUT_MS = 10_000;

/** What the lead form hands over: the visitor's own words plus the labels of the two selects. */
export interface LeadAppFields {
  name: string;
  phone: string;
  message: string;
  /** The chosen service's name, or "" */
  serviceName: string;
  /** The chosen city's name, or "" */
  cityName: string;
}

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
] as const;
const CLICK_ID_KEYS = ["gclid", "gbraid", "wbraid", "fbclid", "msclkid"] as const;

/** A fresh random key for one submission (the server accepts 16 to 64 characters). */
export function newIdempotencyKey(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  const bytes = new Uint8Array(18);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

/**
 * Where this visit came from: the landing path and query, the referrer, and the campaign and
 * click-id parameters present in the current URL. The site stores no first touch, so there is
 * no `first` block. Empty values are left out.
 */
export function buildAttribution(): Record<string, string> {
  const out: Record<string, string> = {
    landing_url: window.location.pathname + window.location.search,
  };
  if (document.referrer) out.referrer = document.referrer;
  const params = new URLSearchParams(window.location.search);
  for (const key of [...UTM_KEYS, ...CLICK_ID_KEYS]) {
    const value = params.get(key);
    if (value) out[key] = value.slice(0, 200);
  }
  return out;
}

/**
 * The settle rule after the e-mail path has confirmed: how long the visitor waits for the lead-app
 * post. `started` resolves `true` the moment the lead-app request has been sent (the post is
 * `keepalive`, so it finishes on its own after the page navigates; its response is never awaited)
 * and `false` when it will never be sent (no Turnstile token arrived in time). Resolves with
 * `started`, or `false` once `capMs` have passed since `submittedAt` (a `Date.now()` value),
 * whichever comes first. A missing lead-app copy never blocks or fails a lead the e-mail delivered.
 */
export function waitForLeadAppStart(
  started: Promise<boolean>,
  submittedAt: number,
  capMs: number = TOKEN_WAIT_MS,
): Promise<boolean> {
  const remaining = Math.max(0, capMs - (Date.now() - submittedAt));
  return new Promise<boolean>((resolve) => {
    const timer = setTimeout(() => resolve(false), remaining);
    void started.then((didStart) => {
      clearTimeout(timer);
      resolve(didStart);
    });
  });
}

/** The empty string becomes `undefined` so JSON.stringify leaves the key out. */
function orUndefined(value: string): string | undefined {
  const v = value.trim();
  return v ? v : undefined;
}

/**
 * Post one lead. Resolves `true` for any 2xx, `false` for anything else (refusal, network error,
 * timeout). `keepalive` lets a request that is already in flight finish if the page navigates to
 * the thank-you route.
 */
export async function postLead(
  fields: LeadAppFields,
  opts: {
    idempotencyKey: string;
    turnstileToken: string;
    formId: string;
    honeypot: string;
  },
): Promise<boolean> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const res = await fetch(LEAD_APP_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Idempotency-Key": opts.idempotencyKey,
      },
      body: JSON.stringify({
        name: orUndefined(fields.name),
        phone: orUndefined(fields.phone),
        message: orUndefined(fields.message),
        service_type: orUndefined(fields.serviceName),
        address_text: orUndefined(fields.cityName),
        form_id: opts.formId,
        botcheck: opts.honeypot,
        turnstile_token: opts.turnstileToken,
        attribution: buildAttribution(),
        sms_opt_in: false,
      }),
      signal: controller.signal,
      keepalive: true,
    });
    return res.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}
