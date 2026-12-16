import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";
import { loranziRedirect } from "./lib/loranzi-redirects";

const intlMiddleware = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  // Le site n'a plus de Server Action (formulaires via /api/lead/...). Un POST
  // portant l'en-tête Next-Action vient d'un robot ou d'un vieil onglet : on
  // répond 410 au lieu de laisser Next lever « Failed to find Server Action ».
  if (request.method === "POST" && request.headers.has("next-action")) {
    return new NextResponse(null, { status: 410 });
  }
  // The former cabinet shop moved to Loranzi (lib/loranzi-redirects.ts):
  // one 301 straight to the final URL, trailing slash or not.
  const moved = loranziRedirect(request.nextUrl.pathname);
  if (moved) return NextResponse.redirect(moved, 301);
  // skipTrailingSlashRedirect est actif pour le proxy PostHog (next.config.ts) :
  // on refait ici la redirection 308 /page/ -> /page de Next.
  // `new URL` et non `nextUrl.clone()` : NextURL rajoute la barre finale.
  const url = new URL(request.url);
  if (url.pathname.length > 1 && url.pathname.endsWith("/")) {
    url.pathname = url.pathname.replace(/\/+$/, "");
    return NextResponse.redirect(url, 308);
  }
  return intlMiddleware(request);
}

export const config = {
  // On exclut les API, les internes Next, le proxy PostHog (/ingest) et tout
  // chemin contenant un "." (fichiers statiques). /landing est sous [locale]
  // et reste noindex.
  matcher: ["/((?!api|_next|_vercel|ingest|.*\\..*).*)"],
};
