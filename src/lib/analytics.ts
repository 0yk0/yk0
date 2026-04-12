import Clarity from '@microsoft/clarity'

/**
 * Thin wrapper around Microsoft Clarity's custom event API.
 * Fires `Clarity.event(name)` and sets a tag for each key/value pair.
 * Safe to call before Clarity has fully loaded — the SDK queues calls internally.
 */
export function track(event: string, tags?: Record<string, string>) {
  try {
    Clarity.event(event)
    if (tags) {
      for (const [key, value] of Object.entries(tags)) {
        Clarity.setTag(key, value)
      }
    }
  } catch {
    // never throw in analytics code
  }
}
