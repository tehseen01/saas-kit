import { NextRequest, NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

const isSuspiciousRequest = (request: NextRequest): boolean => {
  const userAgent = request.headers.get("user-agent") || "";

  // Example checks for suspicious behavior

  return /sqlmap|nikto|nmap|masscan|zgrab|fuzz|dirbuster|dirb|gobuster|hydra|medusa|wpscan|acunetix|nessus|openvas/i.test(
    userAgent,
  );
};

export async function proxy(request: NextRequest) {
  if (isSuspiciousRequest(request)) {
    return new NextResponse(null, { status: 403 });
  }

  const sessionCookie = getSessionCookie(request);

  if (!sessionCookie) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|.*\\.png$).*)"],
};
