import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

const SASTRA_EMAIL_REGEX = /^[0-9]{9}@sastra\.ac\.in$/;

export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // Refresh session — do NOT add logic between createServerClient and getUser
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname, origin } = request.nextUrl;

  // ── Protected route: /dashboard ──────────────────────────────────────────
  if (pathname.startsWith("/dashboard")) {
    // Not logged in → redirect to home
    if (!user) {
      return NextResponse.redirect(new URL("/", origin));
    }

    // Logged in but email fails regex → destroy session + redirect with error
    if (!SASTRA_EMAIL_REGEX.test(user.email ?? "")) {
      const response = NextResponse.redirect(
        new URL("/?error=unauthorized_email", origin)
      );

      // Clear all Supabase auth cookies to destroy the session
      request.cookies.getAll().forEach((cookie) => {
        if (
          cookie.name.startsWith("sb-") ||
          cookie.name.includes("supabase")
        ) {
          response.cookies.set(cookie.name, "", {
            maxAge: 0,
            path: "/",
          });
        }
      });

      return response;
    }
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static, _next/image, favicon.ico, public assets
     * - auth callback route
     */
    "/((?!_next/static|_next/image|favicon.ico|auth/callback|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
