import { NextResponse } from "next/server";
import { getLoggedInUser } from "@/actions";

export const dynamic = "force-dynamic";

/**
 * Reports whether the session cookie belongs to a real, current session
 */
export async function GET() {
  return NextResponse.json({ isLoggedIn: (await getLoggedInUser()) !== null });
}
