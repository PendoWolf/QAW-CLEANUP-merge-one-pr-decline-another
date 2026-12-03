// Pendo Track Events. The Pendo agent attaches the visitor and account to each event,
// so the properties here only describe the event itself.

type TrackPropertyValue = string | number | boolean | string[];
export type TrackProperties = Record<string, TrackPropertyValue | undefined>;

declare global {
  interface Window {
    pendo?: {
      track?: (event: string, properties?: Record<string, TrackPropertyValue>) => void;
    };
  }
}

/** Longest string value sent with an event, so the properties stay within Pendo's size limit. */
const MAX_STRING_LENGTH = 100;

/** Shortens a string property value so the event's properties stay small. */
export function truncate(value: string, maxLength = MAX_STRING_LENGTH): string {
  return value.length > maxLength ? value.slice(0, maxLength) : value;
}

/** Days a trip covers, counting both the start and the end date. */
export function tripLengthDays(startDate: string, endDate: string): number {
  const start = Date.parse(startDate);
  const end = Date.parse(endDate);
  if (Number.isNaN(start) || Number.isNaN(end)) return 0;
  return Math.round((end - start) / 86_400_000) + 1;
}

/**
 * Sends a Pendo Track Event. Does nothing when the Pendo agent isn't loaded, and never
 * throws, so tracking can't break the flow it measures.
 */
export function trackEvent(event: string, properties: TrackProperties = {}): void {
  try {
    const track = window.pendo?.track;
    if (typeof track !== "function") return;
    const defined: Record<string, TrackPropertyValue> = {};
    for (const [key, value] of Object.entries(properties)) {
      if (value !== undefined) defined[key] = value;
    }
    track(event, defined);
  } catch (e) {
    console.warn("Pendo track event failed", e);
  }
}
