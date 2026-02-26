import { NextRequest, NextResponse } from "next/server";
import { getSession } from "./lib/session";

export async function middleware(req: NextRequest) {
    const path = req.nextUrl.pathname;

    // Public routes
    if (path === "/login" || path.startsWith("/api/")) {
        return NextResponse.next();
    }

    const session = await getSession();

    if (!session) {
        return NextResponse.redirect(new URL("/login", req.nextUrl));
    }

    // Force password change sequence
    if (session.mustChangePassword && !path.startsWith("/setup")) {
        return NextResponse.redirect(new URL("/setup/password", req.nextUrl));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
