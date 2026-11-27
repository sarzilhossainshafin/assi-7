
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export async function proxy(request: NextRequest) {
  const session = await auth.api.getSession({
    headers: request.headers,
  });

  if (!session) {
    const signInUrl = new URL("/signin", request.url);

    signInUrl.searchParams.set(
      "callbackURL",
      request.nextUrl.pathname
    );

    signInUrl.searchParams.set(
      "reason",
      "login-required"
    );

    return NextResponse.redirect(signInUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/product/:path*"],
};
