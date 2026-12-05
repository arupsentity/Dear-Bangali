import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

// Refreshes Supabase auth cookies and gates private areas. Public editorial pages are not
// matched, so crawlers and readers never pass through auth logic.
export async function proxy(req: NextRequest) {
  const res = NextResponse.next({ request: req });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return res;
  const sb = createServerClient(url, key, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list) => list.forEach(({ name, value, options }) => res.cookies.set(name, value, options)),
    },
  });
  const { data: { user } } = await sb.auth.getUser();
  const p = req.nextUrl.pathname;
  if (!user && (p.startsWith("/admin") || p.startsWith("/family-archives/my") || p.startsWith("/account/profile"))) {
    const to = req.nextUrl.clone(); to.pathname = "/account/login/"; to.search = `?next=${encodeURIComponent(p)}`;
    return NextResponse.redirect(to);
  }
  return res;
}

export const config = { matcher: ["/admin/:path*", "/family-archives/my/:path*", "/account/:path*"] };
