/**
 * Closes every page and API route that needs Appwrite when this deployment has no Appwrite backend.
 */

import { NextRequest, NextResponse } from "next/server";
import { isAppwriteConfigured } from "@/lib/appwrite-env";

export function middleware(request: NextRequest) {
    if (isAppwriteConfigured()) {
        return NextResponse.next();
    }

    if (request.nextUrl.pathname.startsWith("/api/")) {
        return NextResponse.json({ error: "Demo closed" }, { status: 503 });
    }

    return NextResponse.rewrite(new URL("/demo-closed", request.url));
}

export const config = {
    matcher: ["/login", "/register", "/user/:path*", "/activities/:path*", "/archive/:path*", "/api/:path*"],
};
