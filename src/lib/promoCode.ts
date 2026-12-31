/** Checkout Worker promo-code contract.
 * The Worker owner will send the final field names and error codes later.
 * Keep every request field name and error parse in this module so a follow-up
 * can change them in one place.
 */

/** JSON field sent to the checkout Worker. */
export const PROMO_CODE_REQUEST_FIELD = "promo_code";

/** JSON key on a non-OK Worker response. Assumed shape: {"error": "..."}. */
export const WORKER_ERROR_JSON_KEY = "error";

export function normalizePromoCode(raw: string): string {
  return raw.trim().toUpperCase();
}

/** User-facing Worker error, or null when the body is not {"error": "..."}. */
export function readWorkerErrorMessage(body: unknown): string | null {
  if (!body || typeof body !== "object") return null;
  const value = (body as Record<string, unknown>)[WORKER_ERROR_JSON_KEY];
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed ? trimmed : null;
}

export async function readWorkerErrorFromResponse(response: Response): Promise<string | null> {
  try {
    const body: unknown = await response.json();
    return readWorkerErrorMessage(body);
  } catch {
    return null;
  }
}
