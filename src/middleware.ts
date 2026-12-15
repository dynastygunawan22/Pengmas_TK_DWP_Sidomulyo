import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/auth";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = token ? await verifySessionToken(token) : null;

  // Redirect logged-in user away from /login
  if (pathname === "/login" && session) {
    const dest = session.role === "ADMIN" ? "/admin" : "/guru";
    return NextResponse.redirect(new URL(dest, request.url));
  }

  // Protect Admin pages & APIs
  if (pathname.startsWith("/admin") || pathname.startsWith("/api/admin")) {
    if (!session) {
      if (pathname.startsWith("/api/")) {
        return NextResponse.json({ error: "Autentikasi diperlukan." }, { status: 401 });
      }
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }
    if (session.role !== "ADMIN") {
      if (pathname.startsWith("/api/")) {
        return NextResponse.json({ error: "Akses khusus Admin sekolah." }, { status: 403 });
      }
      return NextResponse.redirect(new URL("/guru", request.url));
    }
  }

  // Protect Guru pages & APIs (Admin & Guru allowed on /guru so Kepala Sekolah can also review reports)
  if (pathname.startsWith("/guru") || pathname.startsWith("/api/guru")) {
    if (!session) {
      if (pathname.startsWith("/api/")) {
        return NextResponse.json({ error: "Autentikasi diperlukan." }, { status: 401 });
      }
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/login", "/admin/:path*", "/guru/:path*", "/api/admin/:path*", "/api/guru/:path*"],
};
