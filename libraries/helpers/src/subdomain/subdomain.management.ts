import { parse } from 'tldts';

// COOKIE_DOMAIN keeps the cookies on one host (e.g. postiz.example.com) when
// other sites under the same registrable domain must not receive them
export function getCookieUrlFromDomain(
  domain: string,
  cookieDomain = process.env.COOKIE_DOMAIN
) {
  if (cookieDomain) {
    return cookieDomain;
  }
  const url = parse(domain);
  return url.domain! ? '.' + url.domain! : url.hostname!;
}
