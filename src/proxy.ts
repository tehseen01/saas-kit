import { NextRequest, NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

const isSuspiciousRequest = (request: NextRequest): boolean => {
  const userAgent = request.headers.get("user-agent") || "";

  // Example checks for suspicious behavior
  return /sqlmap|nikto|nmap|masscan|zgrab|fuzz|dirbuster|dirb|gobuster|hydra|medusa|wpscan|acunetix|nessus|openvas/i.test(
    userAgent,
  );
};

const AUTH_ROUTES = ["/login", "/register", "/forgot-password", "/reset-password"];
const PROTECTED_ROUTES = ["/dashboard", "/profile", "/settings"];

export async function proxy(request: NextRequest) {
  if (isSuspiciousRequest(request)) {
    return new NextResponse(null, { status: 403 });
  }

  const { pathname } = request.nextUrl;
  const sessionCookie = getSessionCookie(request);

  const isAuthRoute = AUTH_ROUTES.includes(pathname);
  const isProtectedRoute = PROTECTED_ROUTES.includes(pathname);

  if (sessionCookie && isAuthRoute) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  if (!sessionCookie && isProtectedRoute) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard",
    "/login",
    "/register",
    "/forgot-password",
    "/reset-password",
    "/settings",
  ],
};
