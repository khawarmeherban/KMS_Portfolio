/**
 * URL validation & sanitization helpers for credentials and env-configured endpoints.
 * Prevents javascript:, data:, protocol-relative, path-traversal, and plaintext http:// URLs.
 */

const ALLOWED_CREDENTIAL_EXT = /\.(pdf|jpe?g|png|webp|avif)$/i;

export function sanitizeCredentialUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.includes('\\') || trimmed.includes('..') || /%2e%2e/i.test(trimmed)) {
    return null;
  }
  try {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://localhost';
    const parsed = new URL(trimmed, origin);
    if (parsed.origin !== origin) return null;
    const base = import.meta.env.BASE_URL || '/';
    if (!parsed.pathname.startsWith(base) && !parsed.pathname.startsWith('/')) return null;
    if (!ALLOWED_CREDENTIAL_EXT.test(parsed.pathname)) return null;
    return parsed.pathname;
  } catch {
    return null;
  }
}

export function isPdfUrl(url: string): boolean {
  return /\.pdf$/i.test(url);
}

export function sanitizeHttpsUrl(raw: string | undefined): string {
  if (!raw) return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' ? parsed.toString() : '';
  } catch {
    return '';
  }
}
